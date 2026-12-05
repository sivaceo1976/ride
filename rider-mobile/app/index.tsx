import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import OsmMapView, { OsmCoordinate, OsmMapMarker } from '../components/OsmMapView';
import { useAuth } from '../src/context/AuthContext';
import { ApiError, riderApi } from '../src/lib/api';
import { CORRIDOR_PRESETS, MARANDAHALLI_CENTER } from '../src/lib/config';
import { Coordinate, NearbyDriver, PricingEstimate, Ride, VehicleClass } from '../src/lib/types';
import { RiderWebSocketClient, WsStatus } from '../src/lib/ws';

const VEHICLES: Array<{ type: VehicleClass; label: string }> = [
  { type: 'BIKE', label: 'Bike' },
  { type: 'SEDAN', label: 'Sedan' },
  { type: 'SUV', label: 'SUV' },
];

export default function RiderHomeScreen() {
  const router = useRouter();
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
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [routeCoordinates, setRouteCoordinates] = useState<OsmCoordinate[]>([]);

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
              ? { ...prev, status: 'ACCEPTED', driverId: msg.driverId }
              : prev
          );
        } else if (msg.type === 'RIDE_STATUS_UPDATE') {
          setActiveRide((prev) =>
            prev && prev.id === msg.rideId
              ? { ...prev, status: msg.status, driverId: msg.driverId ?? prev.driverId }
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
        color: '#4f46e5',
      },
      {
        id: 'dropoff',
        latitude: dropoff.location.lat,
        longitude: dropoff.location.lng,
        title: 'Dropoff',
        description: dropoff.address,
        type: 'dropoff',
        color: '#e11d48',
      },
      ...Object.values(drivers).map((d) => ({
        id: `driver-${d.driverId}`,
        latitude: d.lat,
        longitude: d.lng,
        title: `${d.vehicleClass} Driver`,
        type: 'driver' as const,
        color: '#10b981',
      })),
    ];

    if (userGpsCoord) {
      list.push({
        id: 'rider-gps',
        latitude: userGpsCoord.lat,
        longitude: userGpsCoord.lng,
        title: 'Your Location',
        type: 'user',
        color: '#38bdf8',
      });
    }

    if (assignedDriverCoord) {
      list.push({
        id: 'assigned-driver',
        latitude: assignedDriverCoord.lat,
        longitude: assignedDriverCoord.lng,
        title: 'Your Driver',
        type: 'driver',
        color: '#f59e0b',
      });
    }

    return list;
  }, [pickup, dropoff, drivers, userGpsCoord, assignedDriverCoord]);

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

  if (!isHydrated || !token || !user) {
    return (
      <SafeAreaView style={styles.loadingScreen}>
        <ActivityIndicator size="large" color="#818cf8" />
        <Text style={styles.loadingText}>Checking rider session...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.wsBadge}>WS: {wsStatus}</Text>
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

      {/* Map */}
      <View style={styles.mapContainer}>
        <OsmMapView
          style={styles.map}
          initialRegion={MARANDAHALLI_CENTER}
          center={{
            latitude: pickup.location.lat,
            longitude: pickup.location.lng,
            zoom: 13,
          }}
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
      </View>

      {/* Bottom Sheet */}
      <ScrollView style={styles.sheet} contentContainerStyle={styles.sheetContent}>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        {activeRide ? (
          <View style={styles.tripCard}>
            <View style={styles.tripHeader}>
              <Text style={styles.tripStatus}>{activeRide.status.replace(/_/g, ' ')}</Text>
              <Text style={styles.tripFare}>
                ${activeRide.fareBreakdown.totalFare.toFixed(2)}
              </Text>
            </View>
            {activeRide.otp && (
              <View style={styles.otpBox}>
                <Text style={styles.otpLabel}>PICKUP OTP</Text>
                <Text style={styles.otpValue}>{activeRide.otp}</Text>
              </View>
            )}
            <Text style={styles.tripAddr}>From: {activeRide.pickupAddress}</Text>
            <Text style={styles.tripAddr}>To: {activeRide.dropoffAddress}</Text>

            {activeRide.status !== 'COMPLETED' && activeRide.status !== 'CANCELLED' ? (
              <Pressable style={styles.cancelBtn} disabled={busy} onPress={handleCancelRide}>
                <Text style={styles.cancelBtnText}>Cancel Ride</Text>
              </Pressable>
            ) : (
              <Pressable
                style={styles.primaryBtn}
                onPress={() => {
                  setActiveRide(null);
                  setAssignedDriverCoord(null);
                }}
              >
                <Text style={styles.primaryBtnText}>Book Another Ride</Text>
              </Pressable>
            )}
          </View>
        ) : (
          <View>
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
                  <Text style={styles.chipText}>{preset.name.split(' ')[0]}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Dropoff Hub</Text>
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
                  <Text style={styles.chipText}>{preset.name.split(' ')[0]}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Vehicle Class</Text>
            <View style={styles.chipRow}>
              {VEHICLES.map((v) => (
                <Pressable
                  key={v.type}
                  style={[styles.chip, vehicleClass === v.type && styles.chipActive]}
                  onPress={() => setVehicleClass(v.type)}
                >
                  <Text style={styles.chipText}>{v.label}</Text>
                </Pressable>
              ))}
            </View>

            {estimate && (
              <View style={styles.estimateRow}>
                <Text style={styles.estimateMeta}>
                  {estimate.distanceKm} km · ~{estimate.estimatedDurationMinutes} min
                  {estimate.isSurgeActive ? ` · ${estimate.surgeMultiplier.toFixed(1)}x Surge` : ''}
                </Text>
                <Text style={styles.estimatePrice}>${estimate.finalFare.toFixed(2)}</Text>
              </View>
            )}

            <Pressable
              style={[styles.primaryBtn, busy && styles.buttonDisabled]}
              disabled={busy}
              onPress={handleRequestRide}
            >
              {busy ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.primaryBtnText}>
                  Request {vehicleClass} {estimate ? `· $${estimate.finalFare.toFixed(2)}` : ''}
                </Text>
              )}
            </Pressable>
          </View>
        )}
      </ScrollView>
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
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  userName: { color: '#f8fafc', fontSize: 15, fontWeight: '700' },
  wsBadge: { color: '#34d399', fontSize: 11, fontWeight: '600' },
  signOutBtn: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
  },
  signOutText: { color: '#e2e8f0', fontSize: 12, fontWeight: '600' },
  mapContainer: { flex: 1, minHeight: 240 },
  map: { flex: 1 },
  sheet: {
    maxHeight: 330,
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  sheetContent: { padding: 16 },
  sectionLabel: { color: '#94a3b8', fontSize: 11, fontWeight: '700', textTransform: 'uppercase', marginBottom: 6, marginTop: 8 },
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 6 },
  chip: {
    flex: 1,
    backgroundColor: '#0a0d14',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  chipActive: { borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.2)' },
  chipText: { color: '#f8fafc', fontSize: 12, fontWeight: '600' },
  estimateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  estimateMeta: { color: '#94a3b8', fontSize: 12 },
  estimatePrice: { color: '#f8fafc', fontSize: 18, fontWeight: '800' },
  primaryBtn: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: { opacity: 0.6 },
  primaryBtnText: { color: '#ffffff', fontSize: 15, fontWeight: '700' },
  error: {
    backgroundColor: 'rgba(244,63,94,0.12)',
    color: '#fda4af',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    fontSize: 12,
  },
  tripCard: { gap: 8 },
  tripHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tripStatus: { color: '#34d399', fontSize: 13, fontWeight: '800' },
  tripFare: { color: '#ffffff', fontSize: 18, fontWeight: '800' },
  otpBox: {
    backgroundColor: '#0a0d14',
    borderRadius: 10,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  otpLabel: { color: '#94a3b8', fontSize: 11, fontWeight: '700' },
  otpValue: { color: '#fbbf24', fontSize: 20, fontWeight: '800', letterSpacing: 4 },
  tripAddr: { color: '#cbd5e1', fontSize: 12 },
  cancelBtn: {
    backgroundColor: 'rgba(244,63,94,0.18)',
    borderWidth: 1,
    borderColor: '#f43f5e',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  cancelBtnText: { color: '#fda4af', fontSize: 13, fontWeight: '700' },
});
