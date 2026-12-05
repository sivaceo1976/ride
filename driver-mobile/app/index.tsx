import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import OsmMapView, { OsmCoordinate, OsmMapMarker } from '../components/OsmMapView';
import { useAuth } from '../src/context/AuthContext';
import { ApiError, driverApi } from '../src/lib/api';
import { CORRIDOR_HUBS } from '../src/lib/config';
import { ActiveRide, Coordinate, RideOffer, VehicleClass } from '../src/lib/types';
import { DriverWebSocketClient, WsStatus } from '../src/lib/ws';

export default function DriverConsoleScreen() {
  const router = useRouter();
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
        color: isOnline ? '#10b981' : '#64748b',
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
          color: '#4f46e5',
        },
        {
          id: 'dropoff',
          latitude: activeRide.dropoffLocation.lat,
          longitude: activeRide.dropoffLocation.lng,
          title: 'Dropoff',
          description: activeRide.dropoffAddress,
          type: 'dropoff',
          color: '#e11d48',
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

  if (!isHydrated || !token || !user) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <ActivityIndicator size="large" color="#34d399" />
        <Text style={styles.loadingText}>Checking driver session...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.userName}>
            {user.name} · {user.vehicleClass || 'SEDAN'}
          </Text>
          <Text style={styles.wsBadge}>
            {user.vehicleNumber || 'UNASSIGNED'} · WS: {wsStatus}
          </Text>
        </View>
        <View style={styles.topActions}>
          <Pressable
            style={[styles.dutyBtn, isOnline ? styles.dutyOnline : styles.dutyOffline]}
            disabled={Boolean(activeRide)}
            onPress={toggleDuty}
          >
            <Text style={styles.dutyText}>{isOnline ? 'ONLINE' : 'GO ONLINE'}</Text>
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

      {/* Map */}
      <View style={styles.mapContainer}>
        <OsmMapView
          style={styles.map}
          center={{
            latitude: driverCoord.lat,
            longitude: driverCoord.lng,
            zoom: 14,
          }}
          markers={mapMarkers}
          routeCoordinates={routeCoordinates}
        />
      </View>

      {/* Bottom Controls */}
      <ScrollView style={styles.sheet} contentContainerStyle={styles.sheetContent}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>TRIPS</Text>
            <Text style={styles.statValue}>{sessionTrips}</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>EARNINGS</Text>
            <Text style={styles.statValue}>${sessionEarnings.toFixed(2)}</Text>
          </View>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {activeRide ? (
          <View style={styles.tripCard}>
            <Text style={styles.tripStatus}>
              {activeRide.status.replace(/_/g, ' ')} · ${activeRide.fareBreakdown.totalFare.toFixed(2)}
            </Text>
            <Text style={styles.tripAddr}>Pickup: {activeRide.pickupAddress}</Text>
            <Text style={styles.tripAddr}>Dropoff: {activeRide.dropoffAddress}</Text>

            {activeRide.status === 'ACCEPTED' && (
              <Pressable style={styles.primaryBtn} disabled={busy} onPress={handleArrive}>
                <Text style={styles.primaryBtnText}>Arrived at Pickup</Text>
              </Pressable>
            )}

            {activeRide.status === 'ARRIVED_AT_PICKUP' && (
              <View style={styles.otpRow}>
                <TextInput
                  style={styles.otpInput}
                  keyboardType="number-pad"
                  maxLength={4}
                  placeholder="4-digit OTP"
                  placeholderTextColor="#64748b"
                  value={otpInput}
                  onChangeText={(t) => setOtpInput(t.replace(/\D/g, '').slice(0, 4))}
                />
                <Pressable
                  style={[styles.primaryBtn, styles.flexBtn]}
                  disabled={busy || otpInput.length !== 4}
                  onPress={handleStart}
                >
                  <Text style={styles.primaryBtnText}>Start Trip</Text>
                </Pressable>
              </View>
            )}

            {activeRide.status === 'IN_TRANSIT' && (
              <Pressable style={styles.primaryBtn} disabled={busy} onPress={handleComplete}>
                <Text style={styles.primaryBtnText}>Complete Trip</Text>
              </Pressable>
            )}
          </View>
        ) : (
          <View>
            <Text style={styles.sectionLabel}>Corridor Position</Text>
            <View style={styles.chipRow}>
              {CORRIDOR_HUBS.map((hub) => (
                <Pressable
                  key={hub.name}
                  style={styles.chip}
                  onPress={() => setDriverCoord({ lat: hub.lat, lng: hub.lng })}
                >
                  <Text style={styles.chipText}>{hub.name}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Incoming Offer Modal */}
      <Modal visible={Boolean(pendingOffer && !activeRide)} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {pendingOffer && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTag}>NEW RIDE OFFER</Text>
                  <Text style={styles.modalTimer}>{remainingSec}s</Text>
                </View>

                <Text style={styles.modalFare}>
                  ${pendingOffer.estimatedFare.toFixed(2)}
                  {(pendingOffer.surgeMultiplier ?? 1) > 1
                    ? ` · ${pendingOffer.surgeMultiplier?.toFixed(1)}x Surge`
                    : ''}
                </Text>
                <Text style={styles.modalMeta}>
                  {pendingOffer.estimatedDistanceKm.toFixed(1)} km · ~
                  {Math.round(pendingOffer.estimatedDurationMin)} min
                </Text>

                <Text style={styles.modalAddr}>Pickup: {pendingOffer.pickupAddress}</Text>
                <Text style={styles.modalAddr}>Dropoff: {pendingOffer.dropoffAddress}</Text>

                <View style={styles.modalActions}>
                  <Pressable
                    style={styles.rejectBtn}
                    disabled={busy}
                    onPress={handleReject}
                  >
                    <Text style={styles.rejectText}>Reject</Text>
                  </Pressable>
                  <Pressable
                    style={styles.acceptBtn}
                    disabled={busy}
                    onPress={handleAccept}
                  >
                    <Text style={styles.acceptText}>Accept</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0a0d14' },
  loadingScreen: { flex: 1, backgroundColor: '#0a0d14', justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#94a3b8', marginTop: 12, fontSize: 14 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  userName: { color: '#f8fafc', fontSize: 14, fontWeight: '700' },
  wsBadge: { color: '#34d399', fontSize: 11, fontWeight: '600' },
  topActions: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  dutyBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  dutyOnline: { backgroundColor: '#059669' },
  dutyOffline: { backgroundColor: '#334155' },
  dutyText: { color: '#ffffff', fontSize: 12, fontWeight: '800' },
  signOutBtn: { backgroundColor: '#1e293b', paddingHorizontal: 10, paddingVertical: 8, borderRadius: 10 },
  signOutText: { color: '#e2e8f0', fontSize: 12, fontWeight: '600' },
  mapContainer: { flex: 1, minHeight: 240 },
  map: { flex: 1 },
  sheet: {
    maxHeight: 270,
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  sheetContent: { padding: 14, gap: 10 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1,
    backgroundColor: '#0a0d14',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  statLabel: { color: '#94a3b8', fontSize: 10, fontWeight: '700' },
  statValue: { color: '#f8fafc', fontSize: 18, fontWeight: '800', marginTop: 2 },
  sectionLabel: { color: '#94a3b8', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', marginBottom: 6 },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    backgroundColor: '#0a0d14',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  chipText: { color: '#f8fafc', fontSize: 12, fontWeight: '600' },
  error: { backgroundColor: 'rgba(244,63,94,0.12)', color: '#fda4af', padding: 10, borderRadius: 10, fontSize: 12 },
  tripCard: { gap: 8 },
  tripStatus: { color: '#34d399', fontSize: 14, fontWeight: '800' },
  tripAddr: { color: '#cbd5e1', fontSize: 12 },
  otpRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  otpInput: {
    width: 120,
    backgroundColor: '#0a0d14',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  flexBtn: { flex: 1 },
  primaryBtn: {
    backgroundColor: '#059669',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.72)',
    justifyContent: 'flex-end',
    padding: 16,
  },
  modalCard: {
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#10b981',
    gap: 8,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTag: { color: '#34d399', fontSize: 12, fontWeight: '800' },
  modalTimer: { color: '#f8fafc', fontSize: 14, fontWeight: '800' },
  modalFare: { color: '#ffffff', fontSize: 26, fontWeight: '800' },
  modalMeta: { color: '#94a3b8', fontSize: 13 },
  modalAddr: { color: '#e2e8f0', fontSize: 13 },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 10 },
  rejectBtn: {
    flex: 1,
    backgroundColor: 'rgba(244,63,94,0.16)',
    borderWidth: 1,
    borderColor: '#f43f5e',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  rejectText: { color: '#fda4af', fontSize: 15, fontWeight: '700' },
  acceptBtn: {
    flex: 1,
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  acceptText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
});
