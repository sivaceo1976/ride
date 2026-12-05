'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, ShieldAlert } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '@/components/Navbar';
import { FleetMap } from '@/components/map/FleetMap';
import { BookingPanel } from '@/components/rider/BookingPanel';
import { LiveTripTracker } from '@/components/rider/LiveTripTracker';
import { apiClient } from '@/lib/api-client';
import { fetchOsrmRoute } from '@/lib/geo';
import { reverseGeocodeNominatim } from '@/lib/places';
import { Coordinate, Ride, RideStatus, SafetyAlert } from '@/lib/schemas';
import { RideWebSocketClient, RiderWsIncomingMessage } from '@/lib/ws-client';
import { useRiderStore } from '@/store/useRiderStore';
import { useAuthStore } from '@/store/useAuthStore';

export default function RiderBookingPage() {
  const router = useRouter();
  const { token, user, isHydrated } = useAuthStore();
  const {

    riderId,
    pickupLocation,
    dropoffLocation,
    vehicleClass,
    wsStatus,
    nearbyDrivers,
    activeRide,
    assignedDriverLocation,
    setPickup,
    setDropoff,
    setRouteInfo,

    setWsStatus,
    upsertNearbyDriver,
    removeNearbyDriver,
    seedNearbyDrivers,
    setActiveRide,
    updateRideStatus,
    updateAssignedDriverTelemetry,
    addSafetyAlert,
  } = useRiderStore();

  const [backendReachable, setBackendReachable] = useState(false);
  const [pinMode, setPinMode] = useState<'pickup' | 'dropoff'>('pickup');
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [searchCenter, setSearchCenter] = useState<Coordinate>(pickupLocation);
  const wsClientRef = useRef<RideWebSocketClient | null>(null);
  const reverseGeoAbortRef = useRef<AbortController | null>(null);
  const userMovedPickupRef = useRef(false);

  useEffect(() => {
    if (isHydrated && (!token || !user)) {
      router.replace('/login');
    }
  }, [isHydrated, token, user, router]);

  // Fetch live OSRM road route geometry, distance & duration whenever pickup/dropoff change
  const { data: osrmRoute } = useQuery({
    queryKey: [
      'osrm-route',
      pickupLocation.lat,
      pickupLocation.lng,
      dropoffLocation.lat,
      dropoffLocation.lng,
    ],
    queryFn: async ({ signal }) => {
      try {
        return await fetchOsrmRoute(pickupLocation, dropoffLocation, signal);
      } catch {
        return null;
      }
    },
    staleTime: 60_000,
    retry: 1,
  });

  useEffect(() => {
    setRouteInfo(osrmRoute ?? null);
  }, [osrmRoute, setRouteInfo]);

  useEffect(() => {
    return () => {
      reverseGeoAbortRef.current?.abort();
    };
  }, []);

  // Center Rider web map & pickup on the user's actual browser GPS location on mount
  useEffect(() => {
    if (!isHydrated || !token || !user) return;
    if (typeof navigator === 'undefined' || !navigator.geolocation) return;

    let cancelled = false;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        if (cancelled || userMovedPickupRef.current) return;
        const gpsCoord: Coordinate = {
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        };
        setSearchCenter(gpsCoord);
        setPickup(`GPS (${gpsCoord.lat.toFixed(4)}, ${gpsCoord.lng.toFixed(4)})`, gpsCoord);
        try {
          const address = await reverseGeocodeNominatim(gpsCoord);
          if (!cancelled && !userMovedPickupRef.current) {
            setPickup(address, gpsCoord);
          }
        } catch {
          // Keep coordinate label fallback if reverse geocoding fails
        }
      },
      (err) => {
        console.warn('[RiderWeb] Geolocation unavailable, using current center:', err.message);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );

    return () => {
      cancelled = true;
    };
  }, [isHydrated, token, user, setPickup]);

  // Keep searchCenter synced when pickup changes
  useEffect(() => {
    setSearchCenter(pickupLocation);
  }, [pickupLocation.lat, pickupLocation.lng]);

  const handleMapClick = async (coord: Coordinate) => {
    if (activeRide) return;
    userMovedPickupRef.current = true;

    reverseGeoAbortRef.current?.abort();
    const controller = new AbortController();
    reverseGeoAbortRef.current = controller;

    const targetMode = pinMode;
    const fallbackLabel = `${coord.lat.toFixed(5)}, ${coord.lng.toFixed(5)}`;

    if (targetMode === 'pickup') {
      setPickup(fallbackLabel, coord);
      setPinMode('dropoff');
    } else {
      setDropoff(fallbackLabel, coord);
    }

    setIsReverseGeocoding(true);
    try {
      const address = await reverseGeocodeNominatim(coord, controller.signal);
      if (controller.signal.aborted) return;
      if (targetMode === 'pickup') {
        setPickup(address, coord);
      } else {
        setDropoff(address, coord);
      }
    } catch {
      // Keep coordinate label fallback if reverse geocoding fails or is aborted
    } finally {
      if (!controller.signal.aborted) {
        setIsReverseGeocoding(false);
      }
    }
  };

  // Check backend health
  useQuery({
    queryKey: ['backend-health'],
    queryFn: async () => {
      try {
        const res = await apiClient.checkHealth();
        setBackendReachable(res.status === 'UP');
        return res;
      } catch {
        setBackendReachable(false);
        return null;
      }
    },
    refetchInterval: 15_000,
  });

  // Fetch nearby online drivers via REST on search center change + periodic fallback poll
  useQuery({
    queryKey: ['nearby-drivers', searchCenter.lat, searchCenter.lng],
    enabled: Boolean(isHydrated && token && user),
    queryFn: async () => {
      try {
        const res = await apiClient.getNearbyDrivers({
          lat: searchCenter.lat,
          lng: searchCenter.lng,
          radiusKm: 25,
        });
        seedNearbyDrivers(res.drivers);
        return res;
      } catch (err) {
        console.warn('[RiderWeb] Nearby drivers query failed:', err);
        return null;
      }
    },
    refetchInterval: 5_000,
  });

  // WebSocket lifecycle for /ws/rider
  useEffect(() => {
    if (!isHydrated || !token || !user) return;
    const client = new RideWebSocketClient(
      'rider',
      user.id || riderId,
      {
        onStatusChange: (status) => setWsStatus(status),
        onMessage: (msg: RiderWsIncomingMessage) => {
          if (msg.type === 'NEARBY_DRIVERS') {
            seedNearbyDrivers(msg.drivers);
          } else if (msg.type === 'AREA_TELEMETRY') {
            if (msg.status === 'OFFLINE' || msg.status === 'BUSY') {
              removeNearbyDriver(msg.driverId);
              return;
            }
            upsertNearbyDriver({
              driverId: msg.driverId,
              lat: msg.lat,
              lng: msg.lng,
              bearing: msg.bearing,
              speed: msg.speed,
              status: msg.status ?? 'ONLINE',
              vehicleClass: msg.vehicleClass,
              lastSeen: msg.timestamp,
            });
          } else if (msg.type === 'TRIP_TELEMETRY') {
            updateAssignedDriverTelemetry({
              lat: msg.lat,
              lng: msg.lng,
              bearing: msg.bearing,
              speed: msg.speed,
            });
          } else if (msg.type === 'RIDE_ACCEPTED') {
            updateRideStatus(RideStatus.ACCEPTED, msg.driverId, msg.driverInfo);
            if (!msg.driverInfo) {
              apiClient
                .getRide(msg.rideId)
                .then((fullRide) => setActiveRide(fullRide))
                .catch(() => {});
            }
          } else if (msg.type === 'RIDE_STATUS_UPDATE') {
            updateRideStatus(msg.status as RideStatus, msg.driverId, msg.driverInfo);
          } else if (
            msg.type === 'SAFETY_CORRIDOR_DEVIATION' ||
            msg.type === 'SAFETY_UNSCHEDULED_STOP'
          ) {
            addSafetyAlert(msg as SafetyAlert);
          }
        },
      },
      token
    );

    client.connect();
    wsClientRef.current = client;

    return () => {
      client.disconnect();
      wsClientRef.current = null;
    };
  }, [
    isHydrated,
    token,
    user,
    riderId,
    setWsStatus,
    upsertNearbyDriver,
    removeNearbyDriver,
    seedNearbyDrivers,
    setActiveRide,
    updateRideStatus,
    updateAssignedDriverTelemetry,
    addSafetyAlert,
  ]);

  // Subscribe to nearby drivers whenever search center or connection state changes
  useEffect(() => {
    if (!isHydrated || !token || !user) return;
    wsClientRef.current?.subscribeNearby(searchCenter.lat, searchCenter.lng, 25);
  }, [isHydrated, token, user, wsStatus, searchCenter.lat, searchCenter.lng]);

  const handleRideCreated = (ride: Ride) => {
    wsClientRef.current?.trackTrip(ride.id, ride.driverId || undefined);
  };

  const handleUntrack = (rideId: string) => {
    wsClientRef.current?.untrackTrip(rideId);
  };

  const driverList = Object.values(nearbyDrivers);

  if (!isHydrated || !token || !user) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#0a0d14] text-slate-300">
        <Loader2 className="mb-3 h-6 w-6 animate-spin text-indigo-400" />
        <p className="text-sm font-medium">Checking rider session...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#0a0d14]">
      <Navbar wsStatus={wsStatus} backendReachable={backendReachable} />

      {user.role === 'ADMIN' && (
        <div className="flex items-center justify-between border-b border-amber-500/30 bg-amber-500/10 px-5 py-2.5 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              You are signed in as an <strong>ADMIN</strong>. Ride booking requires a{' '}
              <strong>RIDER</strong> account.
            </span>
          </div>
          <Link
            href="/admin"
            className="rounded-lg bg-amber-500/20 px-3 py-1 font-semibold text-amber-300 transition-colors hover:bg-amber-500/30"
          >
            Go to Fleet Command Center
          </Link>
        </div>
      )}

      <main className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Left Panel: Booking or Active Trip Tracker */}
        <aside className="h-[52vh] w-full shrink-0 border-b border-slate-800 bg-slate-950/90 lg:h-full lg:w-[440px] lg:border-b-0 lg:border-r">
          {activeRide ? (
            <LiveTripTracker onUntrack={handleUntrack} />
          ) : (
            <BookingPanel onRideCreated={handleRideCreated} canBook={user.role === 'RIDER'} />
          )}
        </aside>

        {/* Right Panel: Full-Height Interactive Geospatial Map */}
        <section className="relative flex-1">
          <FleetMap
            center={{
              lat: (pickupLocation.lat + dropoffLocation.lat) / 2,
              lng: (pickupLocation.lng + dropoffLocation.lng) / 2,
            }}
            pickupLocation={pickupLocation}
            dropoffLocation={dropoffLocation}
            routeCoordinates={osrmRoute?.coordinates}
            drivers={driverList}
            assignedDriver={assignedDriverLocation}
            showH3Overlay={false}
            mode="rider"
            onMapClick={!activeRide ? handleMapClick : undefined}
            onRegionChangeComplete={(center) => setSearchCenter(center)}
            pinMode={pinMode}
            onPinModeChange={setPinMode}
            isReverseGeocoding={isReverseGeocoding}
          />
        </section>
      </main>
    </div>
  );
}
