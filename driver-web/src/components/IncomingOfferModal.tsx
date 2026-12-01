'use client';

import React, { useEffect, useState } from 'react';
import { Check, Flame, Loader2, MapPin, Navigation, X } from 'lucide-react';
import { RideOffer } from '@/lib/schemas';

interface IncomingOfferModalProps {
  offer: RideOffer;
  onAccept: (offer: RideOffer) => Promise<void>;
  onReject: (offer: RideOffer) => Promise<void>;
  onExpire: (rideId: string) => void;
}

export function IncomingOfferModal({
  offer,
  onAccept,
  onReject,
  onExpire,
}: IncomingOfferModalProps) {
  const totalSec = offer.timeoutSec || 15;
  const [remainingMs, setRemainingMs] = useState(() =>
    Math.max(0, offer.expiresAt - Date.now())
  );
  const [submitting, setSubmitting] = useState<'accept' | 'reject' | null>(null);

  useEffect(() => {
    setRemainingMs(Math.max(0, offer.expiresAt - Date.now()));
    const interval = setInterval(() => {
      const next = Math.max(0, offer.expiresAt - Date.now());
      setRemainingMs(next);
      if (next <= 0) {
        clearInterval(interval);
        onExpire(offer.rideId);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [offer.rideId, offer.expiresAt, onExpire]);

  const progressPct = Math.min(100, Math.max(0, (remainingMs / (totalSec * 1000)) * 100));
  const remainingSec = Math.ceil(remainingMs / 1000);
  const surge = offer.surgeMultiplier ?? 1.0;

  const handleAccept = async () => {
    setSubmitting('accept');
    try {
      await onAccept(offer);
    } finally {
      setSubmitting(null);
    }
  };

  const handleReject = async () => {
    setSubmitting('reject');
    try {
      await onReject(offer);
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-emerald-500/40 bg-slate-900 shadow-2xl">
        {/* 15s Countdown Bar */}
        <div className="h-1.5 w-full bg-slate-800">
          <div
            className="h-full bg-emerald-400 transition-all duration-100"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                New Ride Offer
              </span>
            </div>
            <div className="flex items-center gap-2">
              {surge > 1.0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                  <Flame className="h-3.5 w-3.5" />
                  {surge.toFixed(1)}x Surge
                </span>
              )}
              <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-200">
                {remainingSec}s
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between rounded-xl border border-slate-800 bg-slate-950 p-3.5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Estimated Fare</p>
              <p className="text-2xl font-extrabold text-white">
                ${offer.estimatedFare.toFixed(2)}
              </p>
            </div>
            <div className="text-right text-xs text-slate-400">
              <p>{offer.estimatedDistanceKm.toFixed(1)} km</p>
              <p>~{Math.round(offer.estimatedDurationMin)} min</p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <div>
                <p className="font-semibold text-slate-200">{offer.pickupAddress}</p>
                <p className="font-mono text-[11px] text-slate-500">
                  {offer.pickupLocation.lat.toFixed(4)}, {offer.pickupLocation.lng.toFixed(4)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Navigation className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <div>
                <p className="font-semibold text-slate-200">{offer.dropoffAddress}</p>
                <p className="font-mono text-[11px] text-slate-500">
                  {offer.dropoffLocation.lat.toFixed(4)}, {offer.dropoffLocation.lng.toFixed(4)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={submitting !== null}
              onClick={handleReject}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 py-3 text-sm font-bold text-rose-300 transition-colors hover:bg-rose-500/20 disabled:opacity-50"
            >
              {submitting === 'reject' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <X className="h-4 w-4" />
              )}
              Reject
            </button>

            <button
              type="button"
              disabled={submitting !== null}
              onClick={handleAccept}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-colors hover:bg-emerald-500 disabled:opacity-50"
            >
              {submitting === 'accept' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              Accept Ride
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
