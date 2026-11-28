'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Navbar } from '@/components/Navbar';
import { FleetMap } from '@/components/map/FleetMap';
import { BookingPanel } from '@/components/rider/BookingPanel';
import { LiveTripTracker } from '@/components/rider/LiveTripTracker';
import { apiClient } from '@/lib/api-client';
import { Ride, RideStatus, SafetyAlert } from '@/lib/schemas';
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
    setWsStatus,
    upsertNearbyDriver,
    seedNearbyDrivers,
    updateRideStatus,
    updateAssignedDriverTelemetry,
    addSafetyAlert,
  } = useRiderStore();

  const [backendReachable, setBackendReachable] = useState(false);
  const wsClientRef = useRef<RideWebSocketClient | null>(null);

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
            drivers={driverList}
            assignedDriver={assignedDriverLocation}
            showH3Overlay={false}
            mode="rider"
          />
        </section>
      </main>
    </div>
  );
}
