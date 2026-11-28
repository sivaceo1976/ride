'use client';

import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Car, Flame, ShieldAlert, DollarSign, Users } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { FleetMap } from '@/components/map/FleetMap';
import { SurgeAnalyticsChart } from '@/components/admin/SurgeAnalyticsChart';
import { SafetyMonitorPanel } from '@/components/admin/SafetyMonitorPanel';
import { SupportTriageConsole } from '@/components/admin/SupportTriageConsole';
import { apiClient } from '@/lib/api-client';
import { SafetyAlert } from '@/lib/schemas';
import { RideWebSocketClient, RiderWsIncomingMessage } from '@/lib/ws-client';
import { useAdminStore } from '@/store/useAdminStore';

export default function AdminCommandCenterPage() {
  const {
    wsStatus,
    fleetDrivers,
    surgeCells,
    safetyAlerts,
    inspectedAlert,
    supportTickets,
    metricsHistory,
    setWsStatus,
    upsertDriverTelemetry,
    tickSimulation,
    addSafetyAlert,
  } = useAdminStore();

  const [backendReachable, setBackendReachable] = useState(false);

  useQuery({
    queryKey: ['admin-health'],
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

  // Subscribe to live fleet telemetry via WebSocket
  useEffect(() => {
    const client = new RideWebSocketClient('rider', 'admin-ops-console', {
      onStatusChange: (status) => setWsStatus(status),
      onMessage: (msg: RiderWsIncomingMessage) => {
        if (msg.type === 'AREA_TELEMETRY') {
          upsertDriverTelemetry({
            driverId: msg.driverId,
            lat: msg.lat,
            lng: msg.lng,
            bearing: msg.bearing,
            speed: msg.speed,
            status: 'ONLINE',
            vehicleClass: msg.vehicleClass,
            lastSeen: msg.timestamp,
          });
        } else if (
          msg.type === 'SAFETY_CORRIDOR_DEVIATION' ||
          msg.type === 'SAFETY_UNSCHEDULED_STOP'
        ) {
          addSafetyAlert(msg as SafetyAlert);
        }
      },
    });

    client.connect();
    client.subscribeNearby(37.785, -122.405, 12);

    return () => {
      client.disconnect();
    };
  }, [setWsStatus, upsertDriverTelemetry, addSafetyAlert]);

  // Smooth telemetry simulation tick when WebSocket is disconnected
  useEffect(() => {
    if (wsStatus === 'CONNECTED') return;
    const timer = setInterval(() => {
      tickSimulation();
    }, 2000);
    return () => clearInterval(timer);
  }, [wsStatus, tickSimulation]);

  const driversList = Object.values(fleetDrivers);
  const surgeList = Object.values(surgeCells);
  const onlineCount = driversList.filter((d) => d.status === 'ONLINE').length;
  const busyCount = driversList.filter((d) => d.status === 'BUSY').length;
  const avgSurge =
    surgeList.length > 0
      ? surgeList.reduce((acc, c) => acc + c.surgeMultiplier, 0) / surgeList.length
      : 1.0;
  const totalRefunded = supportTickets.reduce((acc, t) => acc + t.refundIssued, 0);

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0d14] text-slate-100">
      <Navbar wsStatus={wsStatus} backendReachable={backendReachable} />

      <main className="flex flex-1 flex-col gap-4 p-4 lg:p-5">
        {/* KPI Strip */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <KpiCard
            icon={<Users className="h-4 w-4 text-emerald-400" />}
            label="Online Available"
            value={String(onlineCount)}
            sub="Ready for dispatch"
          />
          <KpiCard
            icon={<Car className="h-4 w-4 text-indigo-400" />}
            label="Active Trips (BUSY)"
            value={String(busyCount)}
            sub="Locked via Redlock"
          />
          <KpiCard
            icon={<Flame className="h-4 w-4 text-amber-400" />}
            label="Mean H3 Surge"
            value={`${avgSurge.toFixed(2)}x`}
            sub={`${surgeList.length} Res-8 Hex Cells`}
          />
          <KpiCard
            icon={<ShieldAlert className="h-4 w-4 text-rose-400" />}
            label="Safety Anomalies"
            value={String(safetyAlerts.length)}
            sub="Corridor / Stop alerts"
          />
          <KpiCard
            icon={<DollarSign className="h-4 w-4 text-emerald-400" />}
            label="AI Refunds Issued"
            value={`$${totalRefunded.toFixed(2)}`}
            sub="Policy cap $50.00"
          />
        </section>

        {/* Main Command Grid */}
        <section className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left 7 cols: Bird's-Eye Fleet Map + Analytics */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="relative h-[430px] overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-2xl">
              <div className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Fleet Bird&apos;s-Eye Map · H3 Surge Heatmap
              </div>
              <FleetMap
                center={{ lat: 37.785, lng: -122.405 }}
                drivers={driversList}
                h3SurgeCells={surgeList}
                showH3Overlay
                highlightedDriverId={inspectedAlert?.driverId || null}
                mode="admin"
              />
            </div>

            <div className="h-[245px]">
              <SurgeAnalyticsChart data={metricsHistory} />
            </div>
          </div>

          {/* Right 5 cols: Safety Monitor & AI Support Triage */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="h-[340px]">
              <SafetyMonitorPanel />
            </div>
            <div className="h-[335px]">
              <SupportTriageConsole />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {label}
        </span>
        {icon}
      </div>
      <div className="mt-1.5 text-2xl font-extrabold tracking-tight text-white">{value}</div>
      <div className="mt-0.5 text-[11px] text-slate-500">{sub}</div>
    </div>
  );
}
