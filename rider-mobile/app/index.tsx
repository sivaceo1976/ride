import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import OsmMapView, { OsmCoordinate, OsmMapMarker } from '../components/OsmMapView';
import { useAuth } from '../src/context/AuthContext';
import { ApiError, riderApi } from '../src/lib/api';
import { CORRIDOR_PRESETS, MARANDAHALLI_CENTER } from '../src/lib/config';
import { formatInrFare, NV_COLORS } from '../src/lib/theme';
import { Coordinate, NearbyDriver, PricingEstimate, Ride, VehicleClass } from '../src/lib/types';
import { RiderWebSocketClient, WsStatus } from '../src/lib/ws';

const VEHICLES: Array<{
  type: VehicleClass;
  label: string;
  eta: string;
  glyph: string;
  mult: number;
}> = [
  { type: 'BIKE', label: 'Bike', eta: '2 min', glyph: '🏍', mult: 0.6 },
  { type: 'SEDAN', label: 'Sedan', eta: '3 min', glyph: '🚕', mult: 1.0 },
  { type: 'SUV', label: 'SUV', eta: '6 min', glyph: '🚙', mult: 1.45 },
];

function getStatusBannerText(status: Ride['status']): string {
  switch (status) {
    case 'REQUESTED':
    case 'SEARCHING_DRIVER':
      return 'Finding nearest driver...';
    case 'ASSIGNED':
    case 'ACCEPTED':
      return 'Driver En Route';
    case 'ARRIVED_AT_PICKUP':
      return 'Driver Arrived at Pickup';
    case 'IN_TRANSIT':
      return 'Trip In Progress';
    case 'COMPLETED':
      return 'Trip Completed';
    case 'CANCELLED':
      return 'Trip Cancelled';
  }
}

export default function RiderHomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { token, user, isHydrated, logout } = useAuth();

  const [wsStatus, setWsStatus] = useState<WsStatus>('DISCONNECTED');
  const [pickup, setPickup] = useState(CORRIDOR_PRESETS[0]);
  const [dropoff, setDropoff] = useState(CORRIDOR_PRESETS[2]);
  const [searchCenter, setSearchCenter] = useState<Coordinate>(CORRIDOR_PRESETS[0].location);
  const [userGpsCoord, setUserGpsCoord] = useState<Coordinate | null>(null);
  const [vehicleClass, setVehicleClass] = useState<VehicleClass>('SEDAN');
  const [drivers, setDrivers] = useState<Record<string, NearbyDriver>>({});
  const [estimate, setEstimate] = useState<PricingEstimate | null>(null);
  const [activeRide, setActiveRide] = useState<Ride | null>(null);
  const [assignedDriverCoord, setAssignedDriverCoord] = useState<Coordinate | null>(null);
  const [routeCoordinates, setRouteCoordinates] = useState<OsmCoordinate[]>([]);
  const [recenterNonce, setRecenterNonce] = useState(0);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const wsRef = useRef<RiderWebSocketClient | null>(null);

  useEffect(() => {
    if (isHydrated && (!token || !user)) {
      router.replace('/login');
    }
  }, [isHydrated, token, user, router]);

  // Request device GPS on mount and center pickup/search on user's actual location
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          console.warn('[RiderLocation] Foreground location permission not granted');
          return;
        }
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const gpsCoord = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserGpsCoord(gpsCoord);
        setSearchCenter(gpsCoord);
        setPickup({
          name: 'Current GPS',
          address: `GPS (${gpsCoord.lat.toFixed(4)}, ${gpsCoord.lng.toFixed(4)})`,
          location: gpsCoord,
        });
      } catch (err) {
        console.warn('[RiderLocation] GPS lookup failed, keeping default center:', err);
      }
    })();
  }, [user]);

  // Connect WebSocket
  useEffect(() => {
    if (!isHydrated || !token || !user) return;

    const client = new RiderWebSocketClient(
      user.id,
      token,
      (status) => setWsStatus(status),
      (msg) => {
        if (msg.type === 'NEARBY_DRIVERS') {
          const map: Record<string, NearbyDriver> = {};
          for (const d of msg.drivers) {
            if (d.status !== 'OFFLINE') {
              map[d.driverId] = d;
            }
          }
          setDrivers(map);
        } else if (msg.type === 'AREA_TELEMETRY') {
          setDrivers((prev) => {
            if (msg.status === 'OFFLINE' || msg.status === 'BUSY') {
              if (!(msg.driverId in prev)) return prev;
              const next = { ...prev };
              delete next[msg.driverId];
              return next;
            }
            return {
              ...prev,
              [msg.driverId]: {
                driverId: msg.driverId,
                lat: msg.lat,
                lng: msg.lng,
                bearing: msg.bearing,
                speed: msg.speed,
                status: msg.status || 'ONLINE',
                vehicleClass: msg.vehicleClass,
                lastSeen: msg.timestamp,
              },
            };
          });
        } else if (msg.type === 'TRIP_TELEMETRY') {
          setAssignedDriverCoord({ lat: msg.lat, lng: msg.lng });
        } else if (msg.type === 'RIDE_ACCEPTED') {
          setActiveRide((prev) =>
            prev && prev.id === msg.rideId
              ? {
                  ...prev,
                  status: 'ACCEPTED',
                  driverId: msg.driverId,
                  ...(msg.driverInfo ? { driverInfo: msg.driverInfo } : {}),
                }
              : prev
          );
          if (!msg.driverInfo) {
            riderApi
              .getRide(msg.rideId)
              .then((fullRide) => {
                setActiveRide((prev) =>
                  prev && prev.id === fullRide.id ? { ...prev, ...fullRide } : prev
                );
              })
              .catch(() => {});
          }
        } else if (msg.type === 'RIDE_STATUS_UPDATE') {
          setActiveRide((prev) =>
            prev && prev.id === msg.rideId
              ? {
                  ...prev,
                  status: msg.status,
                  driverId: msg.driverId ?? prev.driverId,
                  ...(msg.driverInfo ? { driverInfo: msg.driverInfo } : {}),
                }
              : prev
          );
        } else if (msg.type === 'ERROR') {
          console.warn('[RiderWS] Error message:', msg.message);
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

  // Keep searchCenter synced when user picks a new pickup preset or taps map
  useEffect(() => {
    setSearchCenter(pickup.location);
  }, [pickup.location.lat, pickup.location.lng]);

  // Subscribe to nearby drivers via WS and poll REST fallback whenever search center updates
  useEffect(() => {
    if (!user) return;

    wsRef.current?.subscribeNearby(searchCenter.lat, searchCenter.lng, 25);

    let cancelled = false;
    const fetchNearby = () => {
      riderApi
        .getNearbyDrivers({
          lat: searchCenter.lat,
          lng: searchCenter.lng,
          radiusKm: 25,
        })
        .then((res) => {
          if (cancelled) return;
          const map: Record<string, NearbyDriver> = {};
          for (const d of res.drivers) {
            if (d.status !== 'OFFLINE') {
              map[d.driverId] = d;
            }
          }
          setDrivers(map);
        })
        .catch((err) => {
          console.warn('[RiderNearby] Failed to fetch nearby drivers:', err);
        });
    };

    fetchNearby();
    const timer = setInterval(fetchNearby, 5000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [user, wsStatus, searchCenter.lat, searchCenter.lng]);

  // Fetch pricing estimate whenever pickup, dropoff, or vehicleClass changes
  useEffect(() => {
    if (!user) return;
    riderApi
      .estimatePricing({
        pickupLocation: pickup.location,
        dropoffLocation: dropoff.location,
        vehicleClass,
      })
      .then(setEstimate)
      .catch(() => {});
  }, [user, pickup.location.lat, pickup.location.lng, dropoff.location.lat, dropoff.location.lng, vehicleClass]);

  // Fetch OSRM driving route between pickup and dropoff
  useEffect(() => {
    if (!user) return;
    const start = activeRide ? activeRide.pickupLocation : pickup.location;
    const end = activeRide ? activeRide.dropoffLocation : dropoff.location;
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
  }, [
    user,
    activeRide?.id,
    pickup.location.lat,
    pickup.location.lng,
    dropoff.location.lat,
    dropoff.location.lng,
  ]);

  const mapMarkers = useMemo<OsmMapMarker[]>(() => {
    const list: OsmMapMarker[] = [
      {
        id: 'pickup',
        latitude: pickup.location.lat,
        longitude: pickup.location.lng,
        title: 'Pickup',
        description: pickup.address,
        type: 'pickup',
        color: NV_COLORS.info,
      },
      {
        id: 'dropoff',
        latitude: dropoff.location.lat,
        longitude: dropoff.location.lng,
        title: 'Dropoff',
        description: dropoff.address,
        type: 'dropoff',
        color: NV_COLORS.tangerine,
      },
      ...Object.values(drivers).map((d) => ({
        id: `driver-${d.driverId}`,
        latitude: d.lat,
        longitude: d.lng,
        title: `${d.name || d.vehicleClass} Driver`,
        description: d.vehicleNumber || undefined,
        type: 'driver' as const,
        color: NV_COLORS.tangerine,
      })),
    ];

    if (userGpsCoord) {
      list.push({
        id: 'rider-gps',
        latitude: userGpsCoord.lat,
        longitude: userGpsCoord.lng,
        title: 'Your Location',
        type: 'user',
        color: NV_COLORS.info,
      });
    }

    if (assignedDriverCoord) {
      list.push({
        id: 'assigned-driver',
        latitude: assignedDriverCoord.lat,
        longitude: assignedDriverCoord.lng,
        title: activeRide?.driverInfo?.name || 'Your Driver',
        description: activeRide?.driverInfo?.vehicleNumber || undefined,
        type: 'driver',
        color: NV_COLORS.tangerine,
      });
    }

    return list;
  }, [pickup, dropoff, drivers, userGpsCoord, assignedDriverCoord, activeRide?.driverInfo]);

  const handleRequestRide = async () => {
    setError(null);
    setBusy(true);
    try {
      const ride = await riderApi.requestRide({
        pickupAddress: pickup.address,
        pickupLocation: pickup.location,
        dropoffAddress: dropoff.address,
        dropoffLocation: dropoff.location,
        vehicleClass,
      });
      setActiveRide(ride);
      wsRef.current?.trackTrip(ride.id, ride.driverId || undefined);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to request ride');
    } finally {
      setBusy(false);
    }
  };

  const handleCancelRide = async () => {
    if (!activeRide) return;
    setBusy(true);
    try {
      await riderApi.cancelRide(activeRide.id);
      wsRef.current?.untrackTrip(activeRide.id);
      setActiveRide(null);
      setAssignedDriverCoord(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to cancel ride');
    } finally {
      setBusy(false);
    }
  };

  const handleRecenter = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const gpsCoord = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserGpsCoord(gpsCoord);
        setSearchCenter(gpsCoord);
        if (!activeRide) {
          setPickup({
            name: 'Current GPS',
            address: `GPS (${gpsCoord.lat.toFixed(4)}, ${gpsCoord.lng.toFixed(4)})`,
            location: gpsCoord,
          });
        }
      }
    } catch {
      // Keep current coordinates if GPS fails
    } finally {
      setRecenterNonce((n) => n + 1);
    }
  };

  if (!isHydrated || !token || !user) {
    return (
      <View style={[styles.loadingScreen, { paddingTop: Math.max(insets.top, 16) + 8 }]}>
        <ActivityIndicator size="large" color={NV_COLORS.tangerine} />
        <Text style={styles.loadingText}>Checking rider session...</Text>
      </View>
    );
  }

  const nearbyCount = Object.keys(drivers).length;
  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const selectedVehicleBaseFare = estimate ? estimate.finalFare : 7.5;

  return (
    <View style={styles.container}>
      {/* Full-Screen CARTO Dark Matter Map */}
      <OsmMapView
        style={StyleSheet.absoluteFill}
        initialRegion={MARANDAHALLI_CENTER}
        center={{
          latitude: pickup.location.lat,
          longitude: pickup.location.lng,
          zoom: 13,
        }}
        recenterNonce={recenterNonce}
        markers={mapMarkers}
        routeCoordinates={routeCoordinates}
        onMapPress={
          !activeRide
            ? ({ latitude, longitude }) => {
                setPickup({
                  name: 'Pinned Location',
                  address: `Pinned (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`,
                  location: { lat: latitude, lng: longitude },
                });
              }
            : undefined
        }
        onRegionChangeComplete={({ latitude, longitude }) => {
          setSearchCenter({ lat: latitude, lng: longitude });
        }}
      />

      {/* Floating Top Bar safely below Android Status Bar */}
      <View style={[styles.topOverlay, { top: Math.max(insets.top, 16) + 8 }]}>
        {activeRide ? (
          <View style={styles.topBarRow}>
            <Pressable
              style={styles.circleBtn}
              onPress={() => {
                if (activeRide.status === 'COMPLETED' || activeRide.status === 'CANCELLED') {
                  setActiveRide(null);
                  setAssignedDriverCoord(null);
                } else {
                  setShowProfileMenu((prev) => !prev);
                }
              }}
            >
              <Text style={styles.circleBtnText}>
                {activeRide.status === 'COMPLETED' || activeRide.status === 'CANCELLED'
                  ? '←'
                  : initials}
              </Text>
            </Pressable>
            <View style={styles.sosPill}>
              <View style={styles.operaDot} />
              <Text style={styles.sosPillText}>SOS &amp; Live Tracking · {wsStatus}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.topBarRow}>
            <Pressable
              style={styles.avatarBtn}
              onPress={() => setShowProfileMenu((prev) => !prev)}
            >
              <Text style={styles.avatarText}>{initials || 'R'}</Text>
            </Pressable>

            <View style={styles.gpsPill}>
              <View style={styles.operaDot} />
              <Text style={styles.gpsPillText} numberOfLines={1}>
                {pickup.address}
              </Text>
              <View style={styles.driverCountChip}>
                <Text style={styles.driverCountText}>{nearbyCount} live</Text>
              </View>
            </View>
          </View>
        )}

        {showProfileMenu && (
          <View style={styles.profilePopover}>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user.name}</Text>
              <Text style={styles.profileSub}>
                {user.phone} · WS: {wsStatus}
              </Text>
            </View>
            <Pressable
              style={styles.signOutBtn}
              onPress={async () => {
                wsRef.current?.disconnect();
                await logout();
                router.replace('/login');
              }}
            >
              <Text style={styles.signOutText}>Sign Out</Text>
            </Pressable>
          </View>
        )}
      </View>

      {/* Bottom Stack: Floating Recenter + Bottom Sheet Card */}
      <View style={styles.bottomWrapper}>
        {!activeRide && (
          <View style={styles.recenterRow}>
            <Pressable style={styles.recenterBtn} onPress={handleRecenter}>
              <Text style={styles.recenterIcon}>⌖</Text>
            </Pressable>
          </View>
        )}

        <View
          style={[
            styles.bottomSheet,
            { paddingBottom: Math.max(insets.bottom, 16) + 8 },
          ]}
        >
          <View style={styles.sheetHandle} />
          <ScrollView
            style={styles.sheetScroll}
            contentContainerStyle={styles.sheetContent}
            showsVerticalScrollIndicator={false}
          >
            {error ? <Text style={styles.errorBanner}>{error}</Text> : null}

            {activeRide ? (
              <View style={styles.tripCard}>
                {/* Status Pill & PIN */}
                <View style={styles.tripTopRow}>
                  <View style={styles.statusPill}>
                    <View style={styles.statusPillDot} />
                    <Text style={styles.statusPillText}>
                      {getStatusBannerText(activeRide.status)}
                    </Text>
                  </View>
                  {activeRide.otp ? (
                    <View style={styles.pinBox}>
                      <Text style={styles.pinLabel}>PIN</Text>
                      <Text style={styles.pinValue}>{activeRide.otp}</Text>
                    </View>
                  ) : null}
                </View>

                {/* Matched Driver & Vehicle Card */}
                {activeRide.driverId ? (
                  <View style={styles.driverRowCard}>
                    <View style={styles.driverRowLeft}>
                      <View style={styles.driverAvatar}>
                        <Text style={styles.driverAvatarText}>
                          {(activeRide.driverInfo?.name || 'DR').slice(0, 2).toUpperCase()}
                        </Text>
                      </View>
                      <View style={styles.driverDetails}>
                        <Text style={styles.driverName} numberOfLines={1}>
                          {activeRide.driverInfo?.name ||
                            `Driver #${activeRide.driverId.slice(-6)}`}
                        </Text>
                        <Text style={styles.driverClassSub}>
                          {activeRide.driverInfo?.vehicleClass || activeRide.vehicleClass || 'SEDAN'} ·{' '}
                          {formatInrFare(activeRide.fareBreakdown.totalFare)}
                        </Text>
                        {activeRide.driverInfo?.vehicleNumber ? (
                          <View style={styles.plateBadge}>
                            <Text style={styles.plateBadgeText}>
                              {activeRide.driverInfo.vehicleNumber}
                            </Text>
                          </View>
                        ) : null}
                      </View>
                    </View>

                    {activeRide.driverInfo?.vehiclePhoto ? (
                      <Image
                        source={{ uri: activeRide.driverInfo.vehiclePhoto }}
                        style={styles.vehiclePhotoThumb}
                        resizeMode="cover"
                      />
                    ) : null}
                  </View>
                ) : (
                  <View style={styles.searchingBox}>
                    <ActivityIndicator color={NV_COLORS.tangerine} size="small" />
                    <Text style={styles.searchingText}>
                      Matching nearby {activeRide.vehicleClass || vehicleClass} drivers...
                    </Text>
                  </View>
                )}

                <View style={styles.routeSummaryBox}>
                  <Text style={styles.routeAddr} numberOfLines={1}>
                    Pickup: {activeRide.pickupAddress}
                  </Text>
                  <Text style={styles.routeAddr} numberOfLines={1}>
                    Drop-off: {activeRide.dropoffAddress}
                  </Text>
                </View>

                {activeRide.status !== 'COMPLETED' && activeRide.status !== 'CANCELLED' ? (
                  <View style={styles.tripActionsRow}>
                    {activeRide.driverInfo?.phone ? (
                      <Pressable
                        style={styles.callDriverBtn}
                        onPress={() =>
                          Linking.openURL(`tel:${activeRide.driverInfo!.phone}`).catch(() => {})
                        }
                      >
                        <Text style={styles.callDriverText}>Call Driver</Text>
                      </Pressable>
                    ) : null}
                    <Pressable
                      style={[styles.cancelBtn, activeRide.driverInfo?.phone ? styles.flex1 : null]}
                      disabled={busy}
                      onPress={handleCancelRide}
                    >
                      <Text style={styles.cancelBtnText}>Cancel Ride</Text>
                    </Pressable>
                  </View>
                ) : (
                  <Pressable
                    style={styles.primaryCta}
                    onPress={() => {
                      setActiveRide(null);
                      setAssignedDriverCoord(null);
                    }}
                  >
                    <Text style={styles.primaryCtaText}>Book Another Ride</Text>
                  </Pressable>
                )}
              </View>
            ) : (
              <View style={styles.bookingBody}>
                {/* Pickup & Dropoff Inputs */}
                <View style={styles.addressBox}>
                  <View style={styles.blueDot} />
                  <Text style={styles.addressTextMuted} numberOfLines={1}>
                    Pickup • {pickup.name}
                  </Text>
                </View>

                <View style={styles.dropoffBox}>
                  <Text style={styles.searchGlyph}>⌕</Text>
                  <Text style={styles.dropoffText} numberOfLines={1}>
                    {dropoff.name}
                  </Text>
                </View>

                {/* Quick Hub Chips */}
                <View style={styles.hubsRow}>
                  <View style={styles.hubCol}>
                    <Text style={styles.sectionLabel}>Pickup Hub</Text>
                    <View style={styles.chipRow}>
                      {CORRIDOR_PRESETS.map((preset) => (
                        <Pressable
                          key={`p-${preset.name}`}
                          style={[
                            styles.chip,
                            pickup.name === preset.name && styles.chipActive,
                          ]}
                          onPress={() => setPickup(preset)}
                        >
                          <Text style={styles.chipText} numberOfLines={1}>
                            {preset.name.split(' ')[0]}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                </View>

                <View style={styles.hubsRow}>
                  <View style={styles.hubCol}>
                    <Text style={styles.sectionLabel}>Drop-off Hub</Text>
                    <View style={styles.chipRow}>
                      {CORRIDOR_PRESETS.map((preset) => (
                        <Pressable
                          key={`d-${preset.name}`}
                          style={[
                            styles.chip,
                            dropoff.name === preset.name && styles.chipActive,
                          ]}
                          onPress={() => setDropoff(preset)}
                        >
                          <Text style={styles.chipText} numberOfLines={1}>
                            {preset.name.split(' ')[0]}
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                </View>

                {/* Choose a Ride Header */}
                <View style={styles.chooseHeader}>
                  <Text style={styles.chooseTitle}>Choose a ride</Text>
                  <Text style={styles.distanceText}>
                    {estimate ? `${estimate.distanceKm} km` : 'Tap map to pin'}
                  </Text>
                </View>

                {/* Vehicle Class Cards */}
                <View style={styles.vehicleGrid}>
                  {VEHICLES.map((v) => {
                    const selected = vehicleClass === v.type;
                    const cardFare =
                      selected && estimate
                        ? formatInrFare(estimate.finalFare)
                        : formatInrFare(selectedVehicleBaseFare * v.mult);
                    return (
                      <Pressable
                        key={v.type}
                        style={[styles.vehicleCard, selected && styles.vehicleCardSelected]}
                        onPress={() => setVehicleClass(v.type)}
                      >
                        <Text style={styles.vehicleGlyph}>{v.glyph}</Text>
                        <Text style={styles.vehicleLabel}>{v.label}</Text>
                        <Text
                          style={[
                            styles.vehicleEta,
                            selected && styles.vehicleEtaSelected,
                          ]}
                        >
                          {v.eta}
                        </Text>
                        <Text style={styles.vehicleFare}>{cardFare}</Text>
                      </Pressable>
                    );
                  })}
                </View>

                {/* Request Ride CTA */}
                <Pressable
                  style={[styles.primaryCta, busy && styles.btnDisabled]}
                  disabled={busy}
                  onPress={handleRequestRide}
                >
                  {busy ? (
                    <ActivityIndicator color={NV_COLORS.white} />
                  ) : (
                    <Text style={styles.primaryCtaText}>
                      Request {vehicleClass} {estimate ? `· ${formatInrFare(estimate.finalFare)}` : ''}
                    </Text>
                  )}
                </Pressable>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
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
  topOverlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 20,
    gap: 8,
  },
  topBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  avatarBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 2,
    borderColor: NV_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 10,
  },
  avatarText: { color: NV_COLORS.white, fontSize: 14, fontWeight: '800' },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1.5,
    borderColor: NV_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleBtnText: { color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
  gpsPill: {
    flex: 1,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 10,
  },
  operaDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: NV_COLORS.operaRed,
  },
  gpsPillText: { flex: 1, color: NV_COLORS.white, fontSize: 13, fontWeight: '600' },
  driverCountChip: {
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 1,
    borderColor: NV_COLORS.tangerine,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  driverCountText: { color: NV_COLORS.onPrimaryContainer, fontSize: 11, fontWeight: '700' },
  sosPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 42,
    paddingHorizontal: 14,
    borderRadius: 999,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
  },
  sosPillText: { color: NV_COLORS.white, fontSize: 12, fontWeight: '700' },
  profilePopover: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
    borderRadius: 16,
    padding: 12,
    gap: 10,
  },
  profileInfo: { flex: 1, gap: 2 },
  profileName: { color: NV_COLORS.white, fontSize: 14, fontWeight: '700' },
  profileSub: { color: NV_COLORS.textMuted, fontSize: 11 },
  signOutBtn: {
    backgroundColor: NV_COLORS.operaRed,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  signOutText: { color: NV_COLORS.white, fontSize: 12, fontWeight: '700' },
  bottomWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
  },
  recenterRow: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    alignItems: 'flex-end',
  },
  recenterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: NV_COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 10,
  },
  recenterIcon: { color: NV_COLORS.tangerine, fontSize: 20, fontWeight: '700' },
  bottomSheet: {
    maxHeight: 420,
    backgroundColor: NV_COLORS.surfaceCard,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: NV_COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.55,
    shadowRadius: 18,
    elevation: 18,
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
  sheetContent: { paddingHorizontal: 18, paddingTop: 6, paddingBottom: 6 },
  errorBanner: {
    backgroundColor: 'rgba(255, 42, 75, 0.14)',
    borderWidth: 1,
    borderColor: NV_COLORS.operaRed,
    color: '#FFC2CC',
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
    fontSize: 12,
    fontWeight: '600',
  },
  bookingBody: { gap: 10 },
  addressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
  },
  blueDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: NV_COLORS.info },
  addressTextMuted: { flex: 1, color: NV_COLORS.textMuted, fontSize: 13 },
  dropoffBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 46,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1.5,
    borderColor: NV_COLORS.white,
  },
  searchGlyph: { color: NV_COLORS.tangerine, fontSize: 18, fontWeight: '700' },
  dropoffText: { flex: 1, color: NV_COLORS.white, fontSize: 15, fontWeight: '600' },
  hubsRow: { flexDirection: 'row', gap: 8 },
  hubCol: { flex: 1, gap: 4 },
  sectionLabel: {
    color: NV_COLORS.textMuted,
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  chipRow: { flexDirection: 'row', gap: 8 },
  chip: {
    flex: 1,
    minHeight: 36,
    borderRadius: 10,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  chipActive: {
    borderColor: NV_COLORS.tangerine,
    backgroundColor: NV_COLORS.primaryContainer,
  },
  chipText: { color: NV_COLORS.white, fontSize: 12, fontWeight: '600' },
  chooseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  chooseTitle: { color: NV_COLORS.textMuted, fontSize: 13, fontWeight: '600' },
  distanceText: { color: NV_COLORS.tangerine, fontSize: 12, fontWeight: '700' },
  vehicleGrid: { flexDirection: 'row', gap: 8 },
  vehicleCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
    padding: 10,
    gap: 2,
  },
  vehicleCardSelected: {
    backgroundColor: NV_COLORS.primaryContainer,
    borderWidth: 2,
    borderColor: NV_COLORS.tangerine,
  },
  vehicleGlyph: { fontSize: 20 },
  vehicleLabel: { color: NV_COLORS.white, fontSize: 13, fontWeight: '700' },
  vehicleEta: { color: NV_COLORS.textMuted, fontSize: 11 },
  vehicleEtaSelected: { color: NV_COLORS.onPrimaryContainer },
  vehicleFare: { color: NV_COLORS.white, fontSize: 14, fontWeight: '700', marginTop: 2 },
  primaryCta: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: NV_COLORS.tangerine,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    shadowColor: NV_COLORS.tangerine,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 8,
  },
  btnDisabled: { opacity: 0.6 },
  primaryCtaText: { color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
  tripCard: { gap: 12 },
  tripTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: NV_COLORS.operaRed,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
  },
  statusPillDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: NV_COLORS.white },
  statusPillText: { color: NV_COLORS.white, fontSize: 11, fontWeight: '700' },
  pinBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
  },
  pinLabel: { color: NV_COLORS.textMuted, fontSize: 11, fontWeight: '700' },
  pinValue: { color: NV_COLORS.tangerine, fontSize: 15, fontWeight: '800', letterSpacing: 1 },
  driverRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
  },
  driverRowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  driverAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 2,
    borderColor: NV_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  driverAvatarText: { color: NV_COLORS.tangerine, fontSize: 15, fontWeight: '800' },
  driverDetails: { flex: 1, gap: 4 },
  driverName: { color: NV_COLORS.white, fontSize: 16, fontWeight: '700' },
  driverClassSub: { color: NV_COLORS.textMuted, fontSize: 12 },
  plateBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.white,
  },
  plateBadgeText: {
    color: NV_COLORS.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  vehiclePhotoThumb: {
    width: 92,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
  },
  searchingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1,
    borderColor: NV_COLORS.outlineVariant,
  },
  searchingText: { color: NV_COLORS.textMuted, fontSize: 13, fontWeight: '600' },
  routeSummaryBox: { gap: 4 },
  routeAddr: { color: NV_COLORS.textMuted, fontSize: 12 },
  tripActionsRow: { flexDirection: 'row', gap: 10 },
  flex1: { flex: 1 },
  callDriverBtn: {
    flex: 1,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: NV_COLORS.surfaceHigh,
    borderWidth: 1.5,
    borderColor: NV_COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  callDriverText: { color: NV_COLORS.white, fontSize: 14, fontWeight: '700' },
  cancelBtn: {
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 42, 75, 0.16)',
    borderWidth: 1.5,
    borderColor: NV_COLORS.operaRed,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  cancelBtnText: { color: '#FFC2CC', fontSize: 14, fontWeight: '700' },
});
