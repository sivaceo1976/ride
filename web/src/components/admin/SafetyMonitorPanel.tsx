'use client';

import React, { useEffect, useState } from 'react';
import { AlertOctagon, Eye, MapPin, Navigation, ShieldAlert, Timer, X } from 'lucide-react';
import { SafetyAlert } from '@/lib/schemas';
import { useAdminStore } from '@/store/useAdminStore';

export function SafetyMonitorPanel() {
  const { safetyAlerts, inspectedAlert, setInspectedAlert } = useAdminStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-rose-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Safety & Anomaly Monitor
          </h3>
        </div>
        <span className="rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-300">
          {safetyAlerts.length} Active
        </span>
      </div>

      {/* Live Anomaly Feed */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
        {safetyAlerts.map((alert) => {
          const isDeviation = alert.type === 'SAFETY_CORRIDOR_DEVIATION';
          const isSelected = inspectedAlert?.id === alert.id;

          return (
            <div
              key={alert.id}
              className={`rounded-xl border p-3 transition ${
                isSelected
                  ? 'border-rose-500 bg-rose-500/10'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isDeviation ? (
                    <AlertOctagon className="h-4 w-4 shrink-0 text-amber-400" />
                  ) : (
                    <Timer className="h-4 w-4 shrink-0 text-rose-400 animate-pulse" />
                  )}
                  <span className="text-xs font-bold text-white">
                    {isDeviation ? 'Corridor Deviation (>500m)' : 'Unscheduled Stop (>5m)'}
                  </span>
                </div>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    alert.severity === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {alert.severity}
                </span>
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                <span>
                  Ride <code className="text-slate-300">#{alert.rideId.slice(-6)}</code> · Driver{' '}
                  <code className="text-slate-300">#{alert.driverId.slice(-6)}</code>
                </span>
                <span className="font-mono text-slate-300">
                  {isDeviation
                    ? `+${alert.details.deviationMeters ?? 0}m`
                    : `${alert.details.stoppedDurationSeconds ?? 0}s @ ${alert.details.speed} km/h`}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">
                  {isMounted ? new Date(alert.timestamp).toLocaleTimeString() : '--:--:--'}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectedAlert(isSelected ? null : alert)}
                  className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-indigo-300 transition hover:bg-slate-700 hover:text-white"
                >
                  <Eye className="h-3 w-3" />
                  {isSelected ? 'Close Inspection' : 'Inspect Trip'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* One-Click Trip Inspection Drawer */}
      {inspectedAlert && (
        <TripInspectionDetail
          alert={inspectedAlert}
          onClose={() => setInspectedAlert(null)}
        />
      )}
    </div>
  );
}

function TripInspectionDetail({
  alert,
  onClose,
}: {
  alert: SafetyAlert;
  onClose: () => void;
}) {
  return (
    <div className="mt-3 rounded-xl border border-indigo-500/40 bg-slate-900 p-3 text-xs shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
        <span className="font-bold text-indigo-300">
          Trip Inspection · #{alert.rideId.slice(-8)}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="rounded p-0.5 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="mt-2 space-y-1.5 text-[11px] text-slate-300">
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-rose-400" />
          <span className="font-mono">
            {alert.details.currentLocation.lat.toFixed(5)},{' '}
            {alert.details.currentLocation.lng.toFixed(5)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Navigation className="h-3.5 w-3.5 text-indigo-400" />
          <span>Current Speed: {alert.details.speed.toFixed(1)} km/h</span>
        </div>
        <div className="rounded-lg bg-slate-950/70 p-2 text-[11px] text-slate-400">
          {alert.type === 'SAFETY_CORRIDOR_DEVIATION'
            ? `Cross-track distance exceeded 500m threshold (${alert.details.deviationMeters}m). Alert emitted to Redis Pub/Sub channel trip:${alert.rideId.slice(-6)}.`
            : `Vehicle remained <= 2.0 km/h for ${alert.details.stoppedDurationSeconds}s (>300s threshold). Emergency monitoring active.`}
        </div>
      </div>
    </div>
  );
}
