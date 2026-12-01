'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import {
  Car,
  Compass,
  DollarSign,
  Loader2,
  LogOut,
  MapPin,
  Power,
  Radio,
  Route,
} from 'lucide-react';
import { ActiveTripPanel } from '@/components/ActiveTripPanel';
import { IncomingOfferModal } from '@/components/IncomingOfferModal';
import { ApiError, driverApiClient } from '@/lib/api-client';
import { ActiveRide, Coordinate, RideOffer, VehicleClass } from '@/lib/schemas';
import { DriverWebSocketClient, WsConnectionStatus } from '@/lib/ws-client';
import { useDriverAuthStore } from '@/store/useDriverAuthStore';

const DriverMap = dynamic(() => import('@/components/DriverMap'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[280px] items-center justify-center bg-slate-900 text-xs text-slate-400">
      Loading corridor map...
    </div>
  ),
});

const CORRIDOR_HUBS: Array<{ name: string; coord: Coordinate }> = [
  { name: 'Marandahalli', coord: { lat: 12.3712, lng: 78.0067 } },
  { name: 'Palacode', coord: { lat: 12.2965, lng: 78.0837 } },
  { name: 'Dharmapuri', coord: { lat: 12.1211, lng: 78.1582 } },
];

export default function DriverConsolePage() {
  const router = useRouter();
  const { token, user, isHydrated, hydrate, logout } = useDriverAuthStore();

  const [wsStatus, setWsStatus] = useState<WsConnectionStatus>('DISCONNECTED');
  const [isOnline, setIsOnline] = useState(false);
  const [driverLocation, setDriverLocation] = useState<Coordinate>(CORRIDOR_HUBS[0].coord);
  const [pendingOffer, setPendingOffer] = useState<RideOffer | null>(null);
  const [activeRide, setActiveRide] = useState<ActiveRide | null>(null);
  const [tripError, setTripError] = useState<string | null>(null);
  const [sessionTrips, setSessionTrips] = useState(0);
  const [sessionEarnings, setSessionEarnings] = useState(0);

  const wsRef = useRef<DriverWebSocketClient | null>(null);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (isHydrated && (!token || !user)) {
      router.replace('/login');
    }
  }, [isHydrated, token, user, router]);

  useEffect(() => {
    if (!isHydrated || !token || !user) return;

    const client = new DriverWebSocketClient({
      token,
      onStatusChange: (status) => setWsStatus(status),
      onMessage: (msg) => {
        if (msg.type === 'RIDE_OFFER') {
          setPendingOffer((prev) => (prev?.rideId === msg.rideId ? prev : msg));
        } else if (msg.type === 'DUTY_STATUS_ACK') {
          setIsOnline(msg.status === 'ONLINE');
        }
      },
    });

    client.connect();
    wsRef.current = client;

    return () => {
      client.disconnect();
      wsRef.current = null;
    };
  }, [isHydrated, token, user]);

  // Emit periodic telemetry when ONLINE or on an active trip
  useEffect(() => {
    if (!user || (!isOnline && !activeRide)) return;

    const emitTelemetry = () => {
      wsRef.current?.sendTelemetry({
        driverId: user.id,
        vehicleClass: (user.vehicleClass as VehicleClass) || 'SEDAN',
        lat: driverLocation.lat,
        lng: driverLocation.lng,
        speed: activeRide ? 42 : 0,
        rideId: activeRide?.id,
      });
    };

    emitTelemetry();
    const timer = setInterval(emitTelemetry, 2000);
    return () => clearInterval(timer);
  }, [user, isOnline, activeRide, driverLocation.lat, driverLocation.lng]);

  const handleToggleDuty = () => {
    if (!user) return;
    const nextStatus = isOnline ? 'OFFLINE' : 'ONLINE';
    setIsOnline(nextStatus === 'ONLINE');
    wsRef.current?.sendDutyStatus(
      user.id,
      nextStatus,
      (user.vehicleClass as VehicleClass) || 'SEDAN'
    );
    if (nextStatus === 'ONLINE') {
      wsRef.current?.sendTelemetry({
        driverId: user.id,
        vehicleClass: (user.vehicleClass as VehicleClass) || 'SEDAN',
        lat: driverLocation.lat,
        lng: driverLocation.lng,
      });
    }
  };

  const handleUseDeviceGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDriverLocation({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
      },
      () => {
        // Ignore geolocation errors
      }
    );
  };

  const handleAcceptOffer = async (offer: RideOffer) => {
    if (!user) return;
    setTripError(null);
    try {
      const ride = await driverApiClient.acceptRide(offer.rideId, user.id);
      setPendingOffer(null);
      setActiveRide(ride);
    } catch (err: unknown) {
      setTripError(err instanceof ApiError ? err.message : 'Failed to accept ride');
      setPendingOffer(null);
    }
  };

  const handleRejectOffer = async (offer: RideOffer) => {
    if (!user) return;
    try {
      await driverApiClient.rejectRide(offer.rideId, user.id);
    } finally {
      setPendingOffer(null);
    }
  };

  const handleExpireOffer = useCallback((rideId: string) => {
    setPendingOffer((prev) => (prev?.rideId === rideId ? null : prev));
  }, []);

  const handleArrive = async (rideId: string) => {
    if (!user) return;
    setTripError(null);
    try {
      const updated = await driverApiClient.arriveAtPickup(rideId, user.id);
      setActiveRide(updated);
    } catch (err: unknown) {
      setTripError(err instanceof ApiError ? err.message : 'Failed to mark arrived');
    }
  };

  const handleStart = async (rideId: string, otp: string) => {
    if (!user) return;
    setTripError(null);
    try {
      const updated = await driverApiClient.startTrip(rideId, user.id, otp);
      setActiveRide(updated);
    } catch (err: unknown) {
      setTripError(err instanceof ApiError ? err.message : 'Invalid OTP or failed to start trip');
    }
  };

  const handleComplete = async (rideId: string) => {
    if (!user) return;
    setTripError(null);
    try {
      const completed = await driverApiClient.completeTrip(rideId, user.id);
      setSessionTrips((c) => c + 1);
      setSessionEarnings((e) => e + completed.fareBreakdown.totalFare);
      setActiveRide(null);
      setIsOnline(true);
      wsRef.current?.sendDutyStatus(
        user.id,
        'ONLINE',
        (user.vehicleClass as VehicleClass) || 'SEDAN'
      );
    } catch (err: unknown) {
      setTripError(err instanceof ApiError ? err.message : 'Failed to complete trip');
    }
  };

  if (!isHydrated || !token || !user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0d14] text-slate-300">
        <Loader2 className="mb-3 h-6 w-6 animate-spin text-emerald-400" />
        <p className="text-sm font-medium">Checking driver session...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0d14] text-slate-100">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Car className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">{user.name}</span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
                {user.vehicleClass || 'SEDAN'} · {user.vehicleNumber || 'UNASSIGNED'}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{user.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
              wsStatus === 'CONNECTED'
                ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700 bg-slate-800 text-slate-400'
            }`}
          >
            <Radio className="h-3 w-3" />
            <span>{wsStatus === 'CONNECTED' ? 'WS Live' : wsStatus}</span>
          </div>

          <button
            type="button"
            disabled={Boolean(activeRide)}
            onClick={handleToggleDuty}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors disabled:opacity-60 ${
              isOnline
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Power className="h-3.5 w-3.5" />
            {isOnline ? 'ONLINE (Go Offline)' : 'GO ONLINE'}
          </button>

          <button
            type="button"
            onClick={() => {
              wsRef.current?.disconnect();
              logout();
              router.replace('/login');
            }}
            className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col gap-4 p-4 lg:flex-row">
        {/* Left / Top Controls */}
        <section className="flex w-full flex-col gap-4 lg:w-[400px] lg:shrink-0">
          {/* Session Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Route className="h-3.5 w-3.5 text-indigo-400" />
                Session Trips
              </div>
              <p className="mt-1 text-xl font-bold text-white">{sessionTrips}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                Earnings
              </div>
              <p className="mt-1 text-xl font-bold text-white">${sessionEarnings.toFixed(2)}</p>
            </div>
          </div>

          {/* Active Trip or Status */}
          {activeRide ? (
            <ActiveTripPanel
              ride={activeRide}
              onArrive={handleArrive}
              onStart={handleStart}
              onComplete={handleComplete}
              error={tripError}
            />
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Dispatch Status
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-200">
                {isOnline
                  ? 'You are ONLINE and visible to nearby riders in the corridor.'
                  : 'You are OFFLINE. Tap GO ONLINE to start receiving ride offers.'}
              </p>
              {tripError && (
                <p className="mt-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                  {tripError}
                </p>
              )}
            </div>
          )}

          {/* Corridor Location Controls */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                Corridor Position
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                {driverLocation.lat.toFixed(4)}, {driverLocation.lng.toFixed(4)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {CORRIDOR_HUBS.map((hub) => (
                <button
                  key={hub.name}
                  type="button"
                  onClick={() => setDriverLocation(hub.coord)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/50 hover:bg-slate-800"
                >
                  {hub.name}
                </button>
              ))}
              <button
                type="button"
                onClick={handleUseDeviceGps}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/20"
              >
                <Compass className="h-3.5 w-3.5" />
                Use Device GPS
              </button>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="min-h-[340px] flex-1 overflow-hidden rounded-2xl border border-slate-800">
          <DriverMap
            driverLocation={driverLocation}
            isOnline={isOnline}
            pickupLocation={activeRide?.pickupLocation ?? pendingOffer?.pickupLocation ?? null}
            dropoffLocation={activeRide?.dropoffLocation ?? pendingOffer?.dropoffLocation ?? null}
          />
        </section>
      </main>

      {/* Incoming Ride Offer Modal */}
      {pendingOffer && !activeRide && (
        <IncomingOfferModal
          offer={pendingOffer}
          onAccept={handleAcceptOffer}
          onReject={handleRejectOffer}
          onExpire={handleExpireOffer}
        />
      )}
    </div>
  );
}
