'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  MapPin,
  Navigation,
  PhoneCall,
  Radar,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { RideStatus } from '@/lib/schemas';
import { useRiderStore } from '@/store/useRiderStore';

interface LiveTripTrackerProps {
  onUntrack: (rideId: string) => void;
}

const STATUS_STEPS: Array<{ status: RideStatus; label: string }> = [
  { status: RideStatus.SEARCHING_DRIVER, label: 'Matching Driver' },
  { status: RideStatus.ACCEPTED, label: 'Driver En Route' },
  { status: RideStatus.ARRIVED_AT_PICKUP, label: 'Arrived at Pickup' },
  { status: RideStatus.IN_TRANSIT, label: 'In Transit' },
  { status: RideStatus.COMPLETED, label: 'Completed' },
];

export function LiveTripTracker({ onUntrack }: LiveTripTrackerProps) {
  const {
    activeRide,
    assignedDriverLocation,
    safetyAlerts,
    updateRideStatus,
    resetTrip,
  } = useRiderStore();

  const [cancelling, setCancelling] = useState(false);

  if (!activeRide) return null;

  const isSearching =
    activeRide.status === RideStatus.REQUESTED ||
    activeRide.status === RideStatus.SEARCHING_DRIVER;
  const isCompleted = activeRide.status === RideStatus.COMPLETED;
  const isCancelled = activeRide.status === RideStatus.CANCELLED;

  const currentStepIdx = STATUS_STEPS.findIndex((s) => s.status === activeRide.status);

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await apiClient.cancelRide(activeRide.id);
    } catch {
      // Fallback local state transition if backend offline
    } finally {
      updateRideStatus(RideStatus.CANCELLED);
      onUntrack(activeRide.id);
      setCancelling(false);
    }
  };

  return (
    <div className="flex h-full flex-col justify-between overflow-y-auto p-5">
      <div className="space-y-5">
        {/* Status Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
              {activeRide.status.replace(/_/g, ' ')}
            </span>
            <h2 className="mt-1.5 text-lg font-bold text-white">
              {isSearching
                ? 'Finding your nearest driver...'
                : isCompleted
                ? 'Trip Completed'
                : isCancelled
                ? 'Trip Cancelled'
                : activeRide.status === RideStatus.ARRIVED_AT_PICKUP
                ? 'Driver is at your pickup pin'
                : activeRide.status === RideStatus.IN_TRANSIT
                ? 'Heading to destination'
                : 'Driver is on the way'}
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">
            #{activeRide.id.slice(0, 8)}
          </span>
        </div>

        {/* Real-Time Safety Corridor Alert Banner */}
        {safetyAlerts.length > 0 && (
          <div className="rounded-xl border border-rose-500/50 bg-rose-500/15 p-3.5 text-xs text-rose-200 shadow-lg">
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-400 animate-pulse" />
              <div>
                <div className="font-bold text-rose-300">
                  Safety Corridor Alert · {safetyAlerts[0].type.replace(/_/g, ' ')}
                </div>
                <p className="mt-0.5 text-[11px] text-rose-200/90">
                  {safetyAlerts[0].details.deviationMeters
                    ? `Vehicle deviated ${safetyAlerts[0].details.deviationMeters}m from planned corridor.`
                    : `Unscheduled stationary stop detected (${safetyAlerts[0].details.stoppedDurationSeconds}s).`}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Radar Searching State */}
        {isSearching && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/60 py-10 text-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
              <span className="absolute inset-3 rounded-full border border-indigo-400/40 animate-pulse" />
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-600/30">
                <Radar className="h-7 w-7 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-white">
              Broadcasting to nearby {activeRide.vehicleClass} drivers
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-400">
              Multi-factor Hungarian & Redlock matcher evaluating ETA, rating, and heading alignment.
            </p>
          </div>
        )}

        {/* 4-Digit Pickup Verification OTP Card */}
        {activeRide.otp && !isCompleted && !isCancelled && (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-emerald-300">
                    Pickup Verification OTP
                  </div>
                  <div className="text-[11px] text-emerald-200/70">
                    Share this code with your driver to start trip
                  </div>
                </div>
              </div>
              <div className="flex gap-1.5">
                {activeRide.otp.split('').map((digit, idx) => (
                  <span
                    key={idx}
                    className="flex h-10 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-slate-950 font-mono text-lg font-extrabold text-white shadow-inner"
                  >
                    {digit}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Assigned Driver & Live Telemetry Card */}
        {!isSearching && activeRide.driverId && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {activeRide.driverInfo?.vehiclePhoto ? (
                  <img
                    src={activeRide.driverInfo.vehiclePhoto}
                    alt={activeRide.driverInfo.vehicleNumber || 'Driver vehicle'}
                    className="h-12 w-16 rounded-xl border border-slate-700 object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600/20 text-sm font-bold text-indigo-300 ring-1 ring-indigo-500/40">
                    DR
                  </div>
                )}
                <div>
                  <div className="text-sm font-bold text-white">
                    {activeRide.driverInfo?.name || `Driver #${activeRide.driverId.slice(-6)}`}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                    <span>{activeRide.driverInfo?.vehicleClass || activeRide.vehicleClass}</span>
                    {activeRide.driverInfo?.vehicleNumber && (
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-200 ring-1 ring-slate-700">
                        {activeRide.driverInfo.vehicleNumber}
                      </span>
                    )}
                    <span>· Verified Partner</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                title={activeRide.driverInfo?.phone || 'Emergency / Driver Contact'}
              >
                <PhoneCall className="h-4 w-4" />
              </button>
            </div>

            {assignedDriverLocation && (
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-950/70 px-3 py-2 font-mono text-[11px] text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Navigation
                    className="h-3.5 w-3.5 text-indigo-400"
                    style={{ transform: `rotate(${assignedDriverLocation.bearing}deg)` }}
                  />
                  {assignedDriverLocation.lat.toFixed(4)}, {assignedDriverLocation.lng.toFixed(4)}
                </span>
                <span>{assignedDriverLocation.speed.toFixed(1)} km/h</span>
              </div>
            )}
          </div>
        )}

        {/* Lifecycle Progress Steps */}
        {!isCancelled && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Trip State Machine
            </div>
            <div className="space-y-2.5">
              {STATUS_STEPS.map((step, idx) => {
                const done = currentStepIdx >= idx;
                const active = currentStepIdx === idx;
                return (
                  <div key={step.status} className="flex items-center gap-3 text-xs">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        done
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {done ? '✓' : idx + 1}
                    </span>
                    <span
                      className={
                        active
                          ? 'font-bold text-white'
                          : done
                          ? 'text-slate-300'
                          : 'text-slate-500'
                      }
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Route & Fare Summary */}
        <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="text-slate-300">{activeRide.pickupAddress}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
            <span className="text-slate-300">{activeRide.dropoffAddress}</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-slate-800 pt-2.5 font-semibold">
            <span className="text-slate-400">Locked Fare</span>
            <span className="text-sm text-white">
              ${activeRide.fareBreakdown.totalFare.toFixed(2)} {activeRide.fareBreakdown.currency}
            </span>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 space-y-2 border-t border-slate-800 pt-4">
        {!isCompleted && !isCancelled ? (
          <button
            type="button"
            disabled={cancelling}
            onClick={handleCancel}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 py-3 text-xs font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:opacity-50"
          >
            <XCircle className="h-4 w-4" />
            {cancelling ? 'Cancelling...' : 'Cancel Ride'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onUntrack(activeRide.id);
              resetTrip();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
          >
            {isCompleted ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertTriangle className="h-4 w-4" />
            )}
            Book Another Ride
          </button>
        )}
      </div>
    </div>
  );
}
