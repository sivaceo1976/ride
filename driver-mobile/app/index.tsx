import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import OsmMapView, { OsmCoordinate, OsmMapMarker } from '../components/OsmMapView';
import { useAuth } from '../src/context/AuthContext';
import { ApiError, driverApi } from '../src/lib/api';
import { CORRIDOR_HUBS } from '../src/lib/config';
import { formatInrFare, NV_COLORS } from '../src/lib/theme';
import { ActiveRide, Coordinate, RideOffer, VehicleClass } from '../src/lib/types';
import { DriverWebSocketClient, WsStatus } from '../src/lib/ws';

export default function DriverConsoleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { token, user, isHydrated, logout } = useAuth();

  const [wsStatus, setWsStatus] = useState<WsStatus>('DISCONNECTED');
  const [isOnline, setIsOnline] = useState(false);
  const [driverCoord, setDriverCoord] = useState<Coordinate>({
    lat: CORRIDOR_HUBS[0].lat,
    lng: CORRIDOR_HUBS[0].lng,
  });
  const [pendingOffer, setPendingOffer] = useState<RideOffer | null>(null);
  const [remainingSec, setRemainingSec] = useState(15);
  const [activeRide, setActiveRide] = useState<ActiveRide | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sessionTrips, setSessionTrips] = useState(0);
  const [sessionEarnings, setSessionEarnings] = useState(0);
  const [routeCoordinates, setRouteCoordinates] = useState<OsmCoordinate[]>([]);
  const [recenterNonce, setRecenterNonce] = useState(0);

  const wsRef = useRef<DriverWebSocketClient | null>(null);
  const driverCoordRef = useRef(driverCoord);
  driverCoordRef.current = driverCoord;

  useEffect(() => {
    if (isHydrated && (!token || !user)) {
      router.replace('/login');
    }
  }, [isHydrated, token, user, router]);

  useEffect(() => {
    if (!isHydrated || !token || !user) return;

    const client = new DriverWebSocketClient(
      token,
      (status) => setWsStatus(status),
      (msg) => {
        if (msg.type === 'RIDE_OFFER') {
          setPendingOffer(msg);
          setRemainingSec(Math.max(1, Math.ceil((msg.expiresAt - Date.now()) / 1000)));
        } else if (msg.type === 'DUTY_STATUS_ACK') {
          setIsOnline(msg.status === 'ONLINE');
        } else if (msg.type === 'ERROR') {
          setError(msg.message);
        }
      }
    );

    client.connect();
    wsRef.current = client;

    return () => {
      client.disconnect();
      wsRef.current = null;
    };
  }, [isHydrated, token, user]);

  // Acquire initial GPS position on mount so driver location reflects device position immediately
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.warn('[DriverLocation] Foreground location permission not granted');
          return;
        }
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        setDriverCoord({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      } catch (err) {
        console.warn('[DriverLocation] Initial GPS lookup failed:', err);
      }
    })();
  }, [user]);

  // Watch device GPS when ONLINE or on active trip
  useEffect(() => {
    if (!user || (!isOnline && !activeRide)) return;

    let sub: Location.LocationSubscription | null = null;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setError('Location permission is required to share live driver GPS');
          return;
        }
        sub = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.Balanced, timeInterval: 3000, distanceInterval: 5 },
          (pos) => {
            setDriverCoord({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          }
        );
      } catch (err) {
        console.warn('[DriverLocation] GPS watch failed, using current coordinate:', err);
      }
    })();

    return () => {
      sub?.remove();
    };
  }, [user, isOnline, activeRide]);

  // Re-sync duty status & emit periodic telemetry whenever connected and ONLINE/active
  useEffect(() => {
    if (!user || (!isOnline && !activeRide)) return;

    const vehicleClass = (user.vehicleClass as VehicleClass) || 'SEDAN';
    if (wsStatus === 'CONNECTED' && isOnline && !activeRide) {
      wsRef.current?.sendDutyStatus(user.id, 'ONLINE', vehicleClass);
    }

    const sendLoc = () => {
      wsRef.current?.sendTelemetry({
        driverId: user.id,
        vehicleClass,
        lat: driverCoord.lat,
        lng: driverCoord.lng,
        speed: activeRide ? 40 : 0,
        rideId: activeRide?.id,
      });
    };

    sendLoc();
    const timer = setInterval(sendLoc, 2500);
    return () => clearInterval(timer);
  }, [user, isOnline, activeRide, wsStatus, driverCoord.lat, driverCoord.lng]);

  // Countdown for pending offer
  useEffect(() => {
    if (!pendingOffer) return;
    const timer = setInterval(() => {
      const next = Math.max(0, Math.ceil((pendingOffer.expiresAt - Date.now()) / 1000));
      setRemainingSec(next);
      if (next <= 0) {
        setPendingOffer(null);
      }
    }, 250);
    return () => clearInterval(timer);
  }, [pendingOffer]);

  // Fetch OSRM route polyline for active ride legs
  useEffect(() => {
    if (!activeRide) {
      setRouteCoordinates([]);
      return;
    }

    const start =
      activeRide.status === 'ACCEPTED'
        ? driverCoordRef.current
        : activeRide.pickupLocation;
    const end =
      activeRide.status === 'ACCEPTED'
        ? activeRide.pickupLocation
        : activeRide.dropoffLocation;

    const fallback: OsmCoordinate[] = [
      { latitude: start.lat, longitude: start.lng },
      { latitude: end.lat, longitude: end.lng },
    ];

    const controller = new AbortController();
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`;

    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`OSRM ${res.status}`))))
      .then((data: { routes?: Array<{ geometry?: { coordinates?: Array<[number, number]> } }> }) => {
        const coords = data.routes?.[0]?.geometry?.coordinates;
        if (coords && coords.length >= 2) {
          setRouteCoordinates(coords.map(([lng, lat]) => ({ latitude: lat, longitude: lng })));
        } else {
          setRouteCoordinates(fallback);
        }
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setRouteCoordinates(fallback);
        }
      });

    return () => controller.abort();
  }, [activeRide?.id, activeRide?.status]);

  const mapMarkers = useMemo<OsmMapMarker[]>(() => {
    const list: OsmMapMarker[] = [
      {
        id: 'driver-self',
        latitude: driverCoord.lat,
        longitude: driverCoord.lng,
        title: 'You',
        type: 'user',
        color: isOnline ? NV_COLORS.tangerine : NV_COLORS.operaRed,
      },
    ];
    if (activeRide) {
      list.push(
        {
          id: 'pickup',
          latitude: activeRide.pickupLocation.lat,
          longitude: activeRide.pickupLocation.lng,
          title: 'Pickup',
          description: activeRide.pickupAddress,
          type: 'pickup',
          color: NV_COLORS.info,
        },
        {
          id: 'dropoff',
          latitude: activeRide.dropoffLocation.lat,
          longitude: activeRide.dropoffLocation.lng,
          title: 'Dropoff',
          description: activeRide.dropoffAddress,
          type: 'dropoff',
          color: NV_COLORS.tangerine,
        }
      );
    }
    return list;
  }, [driverCoord.lat, driverCoord.lng, isOnline, activeRide]);

  const toggleDuty = async () => {
    if (!user) return;
    setError(null);
    const next = isOnline ? 'OFFLINE' : 'ONLINE';
    const vehicleClass = (user.vehicleClass as VehicleClass) || 'SEDAN';
    let coord = driverCoordRef.current;

    if (next === 'ONLINE') {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
          coord = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setDriverCoord(coord);
        }
      } catch (err) {
        console.warn('[DriverDuty] GPS lookup on GO ONLINE failed, using current coord:', err);
      }
    }

    setIsOnline(next === 'ONLINE');

    try {
      await driverApi.setDutyStatus({
        driverId: user.id,
        status: next,
        vehicleClass,
        ...(next === 'ONLINE' ? { lat: coord.lat, lng: coord.lng, speed: 0, bearing: 0 } : {}),
      });
    } catch (err) {
      console.error('[DriverDuty] REST duty status update failed:', err);
      setError(err instanceof ApiError ? err.message : 'Failed to update duty status');
    }

    wsRef.current?.sendDutyStatus(user.id, next, vehicleClass);
    if (next === 'ONLINE') {
      wsRef.current?.sendTelemetry({
        driverId: user.id,
        vehicleClass,
        lat: coord.lat,
        lng: coord.lng,
        speed: 0,
        bearing: 0,
      });
    }
  };

  const handleAccept = async () => {
    if (!user || !pendingOffer) return;
    setError(null);
    setBusy(true);
    try {
      const ride = await driverApi.acceptRide(pendingOffer.rideId, user.id);
      setPendingOffer(null);
      setActiveRide(ride);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to accept offer');
      setPendingOffer(null);
    } finally {
      setBusy(false);
    }
  };

  const handleReject = async () => {
    if (!user || !pendingOffer) return;
    setBusy(true);
    try {
      await driverApi.rejectRide(pendingOffer.rideId, user.id);
    } finally {
      setPendingOffer(null);
      setBusy(false);
    }
  };

  const handleArrive = async () => {
    if (!user || !activeRide) return;
    setError(null);
    setBusy(true);
    try {
      const updated = await driverApi.arriveAtPickup(activeRide.id, user.id);
      setActiveRide(updated);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to mark arrived');
    } finally {
      setBusy(false);
    }
  };

  const handleStart = async () => {
    if (!user || !activeRide) return;
    setError(null);
    setBusy(true);
    try {
      const updated = await driverApi.startTrip(activeRide.id, user.id, otpInput.trim());
      setActiveRide(updated);
      setOtpInput('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Invalid OTP or failed to start');
    } finally {
      setBusy(false);
    }
  };

  const handleComplete = async () => {
    if (!user || !activeRide) return;
    setError(null);
    setBusy(true);
    try {
      const completed = await driverApi.completeTrip(activeRide.id, user.id);
      setSessionTrips((n) => n + 1);
      setSessionEarnings((e) => e + completed.fareBreakdown.totalFare);
      setActiveRide(null);
      setIsOnline(true);
      wsRef.current?.sendDutyStatus(
        user.id,
        'ONLINE',
        (user.vehicleClass as VehicleClass) || 'SEDAN'
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to complete trip');
    } finally {
      setBusy(false);
    }
  };

  const handleRecenter = async () => {
    setRecenterNonce((n) => n + 1);
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      if (status === 'granted') {
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setDriverCoord({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      }
    } catch {
      // Keep current coordinate if GPS refresh fails
    }
  };

  if (!isHydrated || !token || !user) {
    return (
      <View style={[styles.loadingScreen, { paddingTop: Math.max(insets.top, 16) + 8 }]}>
        <ActivityIndicator size="large" color={NV_COLORS.tangerine} />
        <Text style={styles.loadingText}>Checking driver session...</Text>
      </View>
    );
  }

  const wsBadgeTone =
    wsStatus === 'CONNECTED'
      ? styles.wsPillConnected
      : wsStatus === 'RECONNECTING' || wsStatus === 'CONNECTING'
      ? styles.wsPillWarn
      : styles.wsPillOffline;

  const tripStepIndex =
    activeRide?.status === 'IN_TRANSIT'
      ? 2
      : activeRide?.status === 'ARRIVED_AT_PICKUP'
      ? 1
      : 0;

  return (
    <View style={styles.container}>
      {/* Full-Screen Dark Matter Map */}
      <OsmMapView
        style={StyleSheet.absoluteFill}
        center={{
          latitude: driverCoord.lat,
          longitude: driverCoord.lng,
          zoom: 14,
        }}
        markers={mapMarkers}
        routeCoordinates={routeCoordinates}
        recenterNonce={recenterNonce}
      />

      {/* Floating Top Bar */}
      <View style={[styles.floatingTopBar, { top: Math.max(insets.top, 16) + 8 }]}>
        <View style={styles.topInfo}>
          <Text style={styles.userName} numberOfLines={1}>
            {user.name} · {user.vehicleClass || 'SEDAN'}
          </Text>
          <View style={styles.badgeRow}>
            <View style={styles.platePill}>
              <Text style={styles.plateText}>{user.vehicleNumber || 'UNASSIGNED'}</Text>
            </View>
            <View style={[styles.wsPill, wsBadgeTone]}>
              <Text style={styles.wsPillText}>{wsStatus}</Text>
            </View>
          </View>
        </View>
        <View style={styles.topActions}>
          <Pressable
            style={[styles.dutyBtn, isOnline ? styles.dutyOnline : styles.dutyOffline]}
            disabled={Boolean(activeRide)}
            onPress={toggleDuty}
          >
            <Text style={[styles.dutyText, isOnline && styles.dutyTextOnline]}>
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </Text>
          </Pressable>
          <Pressable
            style={styles.signOutBtn}
            onPress={async () => {
              wsRef.current?.disconnect();
              await logout();
              router.replace('/login');
            }}
          >
            <Text style={styles.signOutText}>Exit</Text>
          </Pressable>
        </View>
      </View>

      {/* Recenter Map FAB */}
      <Pressable
        style={[styles.recenterBtn, { top: Math.max(insets.top, 16) + 92 }]}
        onPress={handleRecenter}
        accessibilityLabel="Recenter map"
      >
        <Text style={styles.recenterIcon}>◎</Text>
      </Pressable>

      {/* Floating Bottom Sheet Card */}
      <View style={[styles.bottomSheet, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        <View style={styles.sheetHandle} />
        <ScrollView
          style={styles.sheetScroll}
          contentContainerStyle={styles.sheetContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>TRIPS</Text>
              <Text style={styles.statValue}>{sessionTrips}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>EARNINGS</Text>
              <Text style={[styles.statValue, styles.earningsValue]}>
                {sessionEarnings > 0 ? formatInrFare(sessionEarnings) : '₹0'}
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>DUTY</Text>
              <Text
                style={[
                  styles.statDutyValue,
                  { color: isOnline ? NV_COLORS.tangerine : NV_COLORS.operaRed },
                ]}
              >
                {isOnline ? 'ACTIVE' : 'OFFLINE'}
              </Text>
            </View>
          </View>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          {activeRide ? (
            <View style={styles.tripCard}>
              <View style={styles.tripHeaderRow}>
                <View style={styles.tripStatusPill}>
                  <Text style={styles.tripStatusText}>
                    {activeRide.status.replace(/_/g, ' ')}
                  </Text>
                </View>
                <Text style={styles.tripFareText}>
                  {formatInrFare(activeRide.fareBreakdown.totalFare)}
                </Text>
              </View>

              {/* 3-Step Trip Progression */}
              <View style={styles.stepProgressRow}>
                {['1. Arrive', '2. Verify OTP', '3. Complete'].map((label, idx) => {
                  const active = idx <= tripStepIndex;
                  return (
                    <View key={label} style={styles.stepItem}>
                      <View
                        style={[
                          styles.stepBar,
                          active ? styles.stepBarActive : styles.stepBarIdle,
                        ]}
                      />
                      <Text style={[styles.stepLabel, active && styles.stepLabelActive]}>
                        {label}
                      </Text>
                    </View>
                  );
                })}
              </View>

              <View style={styles.routeCard}>
                <View style={styles.routeLine}>
                  <View style={[styles.routeDot, { backgroundColor: NV_COLORS.tangerine }]} />
                  <Text style={styles.tripAddr} numberOfLines={2}>
                    {activeRide.pickupAddress}
                  </Text>
                </View>
                <View style={styles.routeDivider} />
                <View style={styles.routeLine}>
                  <View style={[styles.routeDot, { backgroundColor: NV_COLORS.operaRed }]} />
                  <Text style={styles.tripAddr} numberOfLines={2}>
                    {activeRide.dropoffAddress}
                  </Text>
                </View>
              </View>

              {activeRide.status === 'ACCEPTED' && (
                <Pressable style={styles.primaryBtn} disabled={busy} onPress={handleArrive}>
                  <Text style={styles.primaryBtnText}>
                    {busy ? 'UPDATING...' : 'ARRIVED AT PICKUP'}
                  </Text>
                </Pressable>
              )}

              {activeRide.status === 'ARRIVED_AT_PICKUP' && (
                <View style={styles.otpRow}>
                  <TextInput
                    style={styles.otpInput}
                    keyboardType="number-pad"
                    maxLength={4}
                    placeholder="4-digit OTP"
                    placeholderTextColor={NV_COLORS.textDim}
                    value={otpInput}
                    onChangeText={(t) => setOtpInput(t.replace(/\D/g, '').slice(0, 4))}
                  />
                  <Pressable
                    style={[
                      styles.primaryBtn,
                      styles.flexBtn,
                      (busy || otpInput.length !== 4) && styles.disabledBtn,
                    ]}
                    disabled={busy || otpInput.length !== 4}
                    onPress={handleStart}
                  >
                    <Text style={styles.primaryBtnText}>
                      {busy ? 'STARTING...' : 'START TRIP'}
                    </Text>
                  </Pressable>
                </View>
              )}

              {activeRide.status === 'IN_TRANSIT' && (
                <Pressable style={styles.primaryBtn} disabled={busy} onPress={handleComplete}>
                  <Text style={styles.primaryBtnText}>
                    {busy ? 'COMPLETING...' : 'COMPLETE TRIP'}
                  </Text>
                </Pressable>
              )}
            </View>
          ) : (
            <View style={styles.idleControls}>
              <Text style={styles.sectionLabel}>Corridor Position</Text>
              <View style={styles.chipRow}>
                {CORRIDOR_HUBS.map((hub) => {
                  const selected =
                    Math.abs(driverCoord.lat - hub.lat) < 0.004 &&
                    Math.abs(driverCoord.lng - hub.lng) < 0.004;
                  return (
                    <Pressable
                      key={hub.name}
                      style={[styles.chip, selected && styles.chipActive]}
                      onPress={() => {
                        setDriverCoord({ lat: hub.lat, lng: hub.lng });
                        setRecenterNonce((n) => n + 1);
                      }}
                    >
                      <Text style={[styles.chipText, selected && styles.chipTextActive]}>
                        {hub.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Pressable
                style={[
                  styles.primaryBtn,
                  isOnline ? styles.offlineActionBtn : styles.onlineActionBtn,
                ]}
                onPress={toggleDuty}
              >
                <Text
                  style={[
                    styles.primaryBtnText,
                    isOnline && styles.offlineActionText,
                  ]}
                >
                  {isOnline ? 'GO OFFLINE' : 'GO ONLINE'}
                </Text>
              </Pressable>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Incoming Offer Modal */}
      <Modal visible={Boolean(pendingOffer && !activeRide)} transparent animationType="slide">
        <View
          style={[
            styles.modalBackdrop,
            { paddingBottom: Math.max(insets.bottom, 16) + 8 },
          ]}
        >
          <View style={styles.modalCard}>
            {pendingOffer && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.modalTagPill}>
                    <Text style={styles.modalTag}>NEW RIDE OFFER</Text>
                  </View>
                  <View
                    style={[
                      styles.modalTimerPill,
                      remainingSec <= 5 && styles.modalTimerUrgent,
                    ]}
                  >
                    <Text style={styles.modalTimer}>{remainingSec}s</Text>
                  </View>
                </View>

                <View style={styles.modalFareRow}>
                  <Text style={styles.modalFare}>
                    {formatInrFare(pendingOffer.estimatedFare)}
                  </Text>
                  {(pendingOffer.surgeMultiplier ?? 1) > 1 ? (
                    <View style={styles.surgePill}>
                      <Text style={styles.surgeText}>
                        {pendingOffer.surgeMultiplier?.toFixed(1)}x SURGE
                      </Text>
                    </View>
                  ) : null}
                </View>
                <Text style={styles.modalMeta}>
                  {pendingOffer.estimatedDistanceKm.toFixed(1)} km · ~
                  {Math.round(pendingOffer.estimatedDurationMin)} min
                </Text>

                <View style={styles.routeCard}>
                  <View style={styles.routeLine}>
                    <View style={[styles.routeDot, { backgroundColor: NV_COLORS.tangerine }]} />
                    <Text style={styles.modalAddr} numberOfLines={2}>
                      {pendingOffer.pickupAddress}
                    </Text>
                  </View>
                  <View style={styles.routeDivider} />
                  <View style={styles.routeLine}>
                    <View style={[styles.routeDot, { backgroundColor: NV_COLORS.operaRed }]} />
                    <Text style={styles.modalAddr} numberOfLines={2}>
                      {pendingOffer.dropoffAddress}
                    </Text>
                  </View>
                </View>

                <View style={styles.modalActions}>
                  <Pressable
                    style={styles.rejectBtn}
                    disabled={busy}
                    onPress={handleReject}
                  >
                    <Text style={styles.rejectText}>DECLINE</Text>
                  </Pressable>
                  <Pressable
                    style={styles.acceptBtn}
                    disabled={busy}
                    onPress={handleAccept}
                  >
                    <Text style={styles.acceptText}>ACCEPT RIDE</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: NV_COLORS.surface },
  loadingScreen: {
    flex: 1,
    backgroundColor: NV_COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: { color: NV_COLORS.textMuted, marginTop: 12, fontSize: 14 },
  floatingTopBar: {
    position: 'absolute',
    left: 14,
    right: 14,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 20,
    backgroundColor: 'rgba(13, 16, 23, 0.94)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 12,
  },
  topInfo: { flex: 1, gap: 5 },
  userName: { color: NV_COLORS.white, fontSize: 14, fontWeight: '800' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  platePill: {
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  plateText: {
    color: NV_COLORS.white,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  wsPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: 1,
  },
  wsPillConnected: {
    backgroundColor: 'rgba(255, 107, 0, 0.16)',
    borderColor: 'rgba(255, 107, 0, 0.5)',
  },
  wsPillWarn: {
    backgroundColor: 'rgba(245, 158, 11, 0.16)',
    borderColor: 'rgba(245, 158, 11, 0.45)',
  },
  wsPillOffline: {
    backgroundColor: 'rgba(255, 42, 75, 0.16)',
    borderColor: 'rgba(255, 42, 75, 0.45)',
  },
  wsPillText: { color: NV_COLORS.white, fontSize: 10, fontWeight: '700' },
  topActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  dutyBtn: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  dutyOnline: {
    backgroundColor: NV_COLORS.tangerine,
    borderColor: NV_COLORS.tangerine,
  },
  dutyOffline: {
    backgroundColor: 'rgba(255, 42, 75, 0.16)',
    borderColor: NV_COLORS.operaRed,
  },
  dutyText: { color: NV_COLORS.operaRed, fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  dutyTextOnline: { color: NV_COLORS.onPrimary },
  signOutBtn: {
    minHeight: 40,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signOutText: { color: NV_COLORS.white, fontSize: 12, fontWeight: '700' },
  recenterBtn: {
    position: 'absolute',
    right: 16,
    zIndex: 18,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(13, 16, 23, 0.94)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  recenterIcon: { color: NV_COLORS.white, fontSize: 20, fontWeight: '700' },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
    maxHeight: '50%',
    backgroundColor: NV_COLORS.surfaceCard,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 16,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: NV_COLORS.surfaceHighest,
    marginTop: 10,
    marginBottom: 4,
  },
  sheetScroll: { flexGrow: 0 },
  sheetContent: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 8, gap: 12 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statLabel: { color: NV_COLORS.textDim, fontSize: 10, fontWeight: '700', letterSpacing: 0.7 },
  statValue: { color: NV_COLORS.white, fontSize: 18, fontWeight: '800', marginTop: 3 },
  earningsValue: { color: NV_COLORS.tangerine },
  statDutyValue: { fontSize: 14, fontWeight: '900', marginTop: 6, letterSpacing: 0.6 },
  idleControls: { gap: 10 },
  sectionLabel: {
    color: NV_COLORS.textDim,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    minHeight: 40,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: 12,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipActive: {
    borderColor: NV_COLORS.tangerine,
    backgroundColor: 'rgba(255, 107, 0, 0.14)',
  },
  chipText: { color: NV_COLORS.textMuted, fontSize: 12, fontWeight: '600' },
  chipTextActive: { color: NV_COLORS.white, fontWeight: '800' },
  error: {
    backgroundColor: 'rgba(255, 42, 75, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 42, 75, 0.45)',
    color: '#FECDD3',
    padding: 10,
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '600',
  },
  tripCard: { gap: 10 },
  tripHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tripStatusPill: {
    backgroundColor: 'rgba(255, 107, 0, 0.16)',
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tripStatusText: {
    color: NV_COLORS.tangerine,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  tripFareText: { color: NV_COLORS.white, fontSize: 20, fontWeight: '900' },
  stepProgressRow: { flexDirection: 'row', gap: 8 },
  stepItem: { flex: 1, gap: 4 },
  stepBar: { height: 4, borderRadius: 2 },
  stepBarActive: { backgroundColor: NV_COLORS.tangerine },
  stepBarIdle: { backgroundColor: NV_COLORS.surfaceHighest },
  stepLabel: { color: NV_COLORS.textDim, fontSize: 10, fontWeight: '700' },
  stepLabelActive: { color: NV_COLORS.white },
  routeCard: {
    backgroundColor: NV_COLORS.surfaceHigh,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 8,
  },
  routeLine: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  routeDot: { width: 10, height: 10, borderRadius: 5 },
  routeDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginLeft: 20,
  },
  tripAddr: { flex: 1, color: NV_COLORS.white, fontSize: 13, fontWeight: '600' },
  otpRow: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  otpInput: {
    width: 124,
    minHeight: 48,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    borderRadius: 14,
    paddingHorizontal: 12,
    color: NV_COLORS.white,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 3,
  },
  flexBtn: { flex: 1 },
  primaryBtn: {
    minHeight: 50,
    backgroundColor: NV_COLORS.tangerine,
    borderRadius: 14,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledBtn: { opacity: 0.45 },
  onlineActionBtn: { backgroundColor: NV_COLORS.tangerine },
  offlineActionBtn: {
    backgroundColor: 'rgba(255, 42, 75, 0.14)',
    borderWidth: 1.5,
    borderColor: NV_COLORS.operaRed,
  },
  primaryBtnText: {
    color: NV_COLORS.onPrimary,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  offlineActionText: { color: NV_COLORS.operaRed },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(7, 9, 13, 0.82)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  modalCard: {
    backgroundColor: NV_COLORS.surfaceCard,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1.5,
    borderColor: NV_COLORS.tangerine,
    gap: 10,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTagPill: {
    backgroundColor: NV_COLORS.primaryContainer,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
  },
  modalTag: { color: NV_COLORS.tangerine, fontSize: 11, fontWeight: '900', letterSpacing: 0.7 },
  modalTimerPill: {
    backgroundColor: NV_COLORS.surfaceHigh,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  modalTimerUrgent: {
    backgroundColor: 'rgba(255, 42, 75, 0.2)',
    borderColor: NV_COLORS.operaRed,
  },
  modalTimer: { color: NV_COLORS.white, fontSize: 14, fontWeight: '900' },
  modalFareRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  modalFare: { color: NV_COLORS.white, fontSize: 30, fontWeight: '900' },
  surgePill: {
    backgroundColor: 'rgba(255, 42, 75, 0.18)',
    borderWidth: 1,
    borderColor: NV_COLORS.operaRed,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  surgeText: { color: NV_COLORS.operaRed, fontSize: 11, fontWeight: '800' },
  modalMeta: { color: NV_COLORS.textMuted, fontSize: 13, fontWeight: '600' },
  modalAddr: { flex: 1, color: NV_COLORS.white, fontSize: 13, fontWeight: '600' },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  rejectBtn: {
    flex: 1,
    minHeight: 50,
    backgroundColor: 'rgba(255, 42, 75, 0.14)',
    borderWidth: 1.5,
    borderColor: NV_COLORS.operaRed,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rejectText: { color: NV_COLORS.operaRed, fontSize: 15, fontWeight: '900', letterSpacing: 0.5 },
  acceptBtn: {
    flex: 1,
    minHeight: 50,
    backgroundColor: NV_COLORS.tangerine,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptText: { color: NV_COLORS.onPrimary, fontSize: 15, fontWeight: '900', letterSpacing: 0.5 },
});
