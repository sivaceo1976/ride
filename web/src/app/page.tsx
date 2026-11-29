'use client';

import React, { useEffect, useRef, useState } from 'react';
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

export default function RiderBookingPage() {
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
    seedNearbyDrivers,
    updateRideStatus,
    updateAssignedDriverTelemetry,
    addSafetyAlert,
  } = useRiderStore();

  const [backendReachable, setBackendReachable] = useState(false);
  const [pinMode, setPinMode] = useState<'pickup' | 'dropoff'>('pickup');
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const wsClientRef = useRef<RideWebSocketClient | null>(null);
  const reverseGeoAbortRef = useRef<AbortController | null>(null);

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

  const handleMapClick = async (coord: Coordinate) => {
    if (activeRide) return;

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

  // Fetch nearby drivers via REST on pickup/vehicleClass change
  useQuery({
    queryKey: ['nearby-drivers', pickupLocation.lat, pickupLocation.lng, vehicleClass],
    queryFn: async () => {
      try {
        const res = await apiClient.getNearbyDrivers({
          lat: pickupLocation.lat,
          lng: pickupLocation.lng,
          radiusKm: 5,
          vehicleClass,
        });
        if (res.drivers.length > 0) {
          seedNearbyDrivers(res.drivers);
        }
        return res;
      } catch {
        return null;
      }
    },
  });

  // WebSocket lifecycle for /ws/rider
  useEffect(() => {
    const client = new RideWebSocketClient('rider', riderId, {
      onStatusChange: (status) => setWsStatus(status),
      onMessage: (msg: RiderWsIncomingMessage) => {
        if (msg.type === 'AREA_TELEMETRY') {
          upsertNearbyDriver({
            driverId: msg.driverId,
            lat: msg.lat,
            lng: msg.lng,
            bearing: msg.bearing,
            speed: msg.speed,
            status: 'ONLINE',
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
          updateRideStatus(RideStatus.ACCEPTED, msg.driverId);
        } else if (msg.type === 'RIDE_STATUS_UPDATE') {
          updateRideStatus(msg.status as RideStatus, msg.driverId);
        } else if (
          msg.type === 'SAFETY_CORRIDOR_DEVIATION' ||
          msg.type === 'SAFETY_UNSCHEDULED_STOP'
        ) {
          addSafetyAlert(msg as SafetyAlert);
        }
      },
    });

    client.connect();
    wsClientRef.current = client;

    return () => {
      client.disconnect();
      wsClientRef.current = null;
    };
  }, [
    riderId,
    setWsStatus,
    upsertNearbyDriver,
    updateRideStatus,
    updateAssignedDriverTelemetry,
    addSafetyAlert,
  ]);

  // Subscribe to nearby H3 area whenever pickup or vehicleClass changes
  useEffect(() => {
    wsClientRef.current?.subscribeNearby(
      pickupLocation.lat,
      pickupLocation.lng,
      5,
      vehicleClass
    );
  }, [pickupLocation.lat, pickupLocation.lng, vehicleClass]);

  const handleRideCreated = (ride: Ride) => {
    wsClientRef.current?.trackTrip(ride.id, ride.driverId || undefined);
  };

  const handleUntrack = (rideId: string) => {
    wsClientRef.current?.untrackTrip(rideId);
  };

  const driverList = Object.values(nearbyDrivers);

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#0a0d14]">
      <Navbar wsStatus={wsStatus} backendReachable={backendReachable} />

      <main className="flex flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Left Panel: Booking or Active Trip Tracker */}
        <aside className="h-[52vh] w-full shrink-0 border-b border-slate-800 bg-slate-950/90 lg:h-full lg:w-[440px] lg:border-b-0 lg:border-r">
          {activeRide ? (
            <LiveTripTracker onUntrack={handleUntrack} />
          ) : (
            <BookingPanel onRideCreated={handleRideCreated} />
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
            pinMode={pinMode}
            onPinModeChange={setPinMode}
            isReverseGeocoding={isReverseGeocoding}
          />
        </section>
      </main>
    </div>
  );
}
