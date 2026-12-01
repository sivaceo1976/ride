'use client';

import React, { useState } from 'react';
import { CheckCircle2, Flag, KeyRound, Loader2, MapPin, Navigation, Play } from 'lucide-react';
import { ActiveRide } from '@/lib/schemas';

interface ActiveTripPanelProps {
  ride: ActiveRide;
  onArrive: (rideId: string) => Promise<void>;
  onStart: (rideId: string, otp: string) => Promise<void>;
  onComplete: (rideId: string) => Promise<void>;
  error: string | null;
}

export function ActiveTripPanel({
  ride,
  onArrive,
  onStart,
  onComplete,
  error,
}: ActiveTripPanelProps) {
  const [otp, setOtp] = useState('');
  const [busy, setBusy] = useState(false);

  const handleAction = async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-slate-900/95 p-4 shadow-xl">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          {ride.status.replace(/_/g, ' ')}
        </span>
        <span className="font-mono text-sm font-bold text-white">
          ${ride.fareBreakdown.totalFare.toFixed(2)}
        </span>
      </div>

      <div className="mt-3 space-y-2 text-xs">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
          <span className="text-slate-200">{ride.pickupAddress}</span>
        </div>
        <div className="flex items-start gap-2">
          <Navigation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
          <span className="text-slate-200">{ride.dropoffAddress}</span>
        </div>
      </div>

      {error && (
        <div className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {error}
        </div>
      )}

      <div className="mt-4">
        {ride.status === 'ACCEPTED' && (
          <button
            type="button"
            disabled={busy}
            onClick={() => handleAction(() => onArrive(ride.id))}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-500 disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
            Arrived at Pickup
          </button>
        )}

        {ride.status === 'ARRIVED_AT_PICKUP' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleAction(() => onStart(ride.id, otp.trim()));
            }}
            className="space-y-3"
          >
            <div>
              <label
                htmlFor="ride-otp"
                className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-300"
              >
                <KeyRound className="h-3.5 w-3.5 text-amber-400" />
                Enter Rider 4-Digit OTP
              </label>
              <input
                id="ride-otp"
                type="text"
                inputMode="numeric"
                maxLength={4}
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="1234"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-center font-mono text-lg font-bold tracking-[0.4em] text-white placeholder-slate-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={busy || otp.length !== 4}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              Verify OTP & Start Trip
            </button>
          </form>
        )}

        {ride.status === 'IN_TRANSIT' && (
          <button
            type="button"
            disabled={busy}
            onClick={() => handleAction(() => onComplete(ride.id))}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500 disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Flag className="h-4 w-4" />}
            Complete Trip
          </button>
        )}
      </div>
    </div>
  );
}
