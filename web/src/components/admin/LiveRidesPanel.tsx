'use client';

import React from 'react';
import { Car, Flame, KeyRound, MapPin, Navigation } from 'lucide-react';
import { Coordinate, Ride, RideStatus } from '@/lib/schemas';

export type AdminRideRecord = Ride & {
  surgeMultiplier?: number;
  driverLocation?: Coordinate | null;
};

interface LiveRidesPanelProps {
  rides: AdminRideRecord[];
  selectedRideId: string | null;
  onSelectRide: (ride: AdminRideRecord | null) => void;
}

function getStatusBadgeClass(status: RideStatus): string {
  switch (status) {
    case RideStatus.IN_TRANSIT:
      return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
    case RideStatus.ACCEPTED:
    case RideStatus.ARRIVED_AT_PICKUP:
      return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
    case RideStatus.COMPLETED:
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    case RideStatus.CANCELLED:
      return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
    default:
      return 'bg-slate-700/60 text-slate-300 border-slate-600/60';
  }
}

export function LiveRidesPanel({
  rides,
  selectedRideId,
  onSelectRide,
}: LiveRidesPanelProps) {
  const activeCount = rides.filter(
    (r) => r.status !== RideStatus.COMPLETED && r.status !== RideStatus.CANCELLED
  ).length;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Car className="h-4 w-4 text-indigo-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Live Dispatch &amp; Active Rides
          </h3>
        </div>
        <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-bold text-indigo-300">
          {activeCount} Active · {rides.length} Total
        </span>
      </div>

      {rides.length === 0 ? (
        <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-900/30 p-4 text-center text-xs text-slate-500">
          No live rides dispatched yet. Book a ride or run{' '}
          <code className="mx-1 rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
            --surge-burst
          </code>{' '}
          to monitor real-time trips.
        </div>
      ) : (
        <div className="flex-1 space-y-2 overflow-y-auto pr-1">
          {rides.map((ride) => {
            const isSelected = selectedRideId === ride.id;
            const surge = ride.surgeMultiplier ?? ride.fareBreakdown.surgeMultiplier ?? 1.0;

            return (
              <button
                key={ride.id}
                type="button"
                onClick={() => onSelectRide(isSelected ? null : ride)}
                className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-white">
                      #{ride.id.slice(0, 8)}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${getStatusBadgeClass(
                        ride.status
                      )}`}
                    >
                      {ride.status.replace(/_/g, ' ')}
                    </span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                      {ride.vehicleClass}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {ride.otp && (
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                        <KeyRound className="h-2.5 w-2.5" />
                        {ride.otp}
                      </span>
                    )}
                    {surge > 1.0 && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                        <Flame className="h-2.5 w-2.5" />
                        {surge.toFixed(2)}x
                      </span>
                    )}
                    <span className="font-bold text-white">
                      ${ride.fareBreakdown.totalFare.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="mt-2 space-y-1 text-[11px] text-slate-300">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span className="truncate">{ride.pickupAddress}</span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-500">
                      ({ride.pickupLocation.lat.toFixed(3)}, {ride.pickupLocation.lng.toFixed(3)})
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="h-3 w-3 shrink-0 text-rose-400" />
                    <span className="truncate">{ride.dropoffAddress}</span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-500">
                      ({ride.dropoffLocation.lat.toFixed(3)}, {ride.dropoffLocation.lng.toFixed(3)})
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px] text-slate-400">
                  <span>
                    {ride.driverId ? `Driver #${ride.driverId.slice(-6)}` : 'Awaiting driver match'}
                  </span>
                  {ride.driverLocation && (
                    <span className="flex items-center gap-1 font-mono text-indigo-300">
                      <Navigation className="h-2.5 w-2.5" />
                      {ride.driverLocation.lat.toFixed(4)}, {ride.driverLocation.lng.toFixed(4)}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
