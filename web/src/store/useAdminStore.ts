import { create } from 'zustand';
import {
  H3SurgeCell,
  LiveDriverMarker,
  SafetyAlert,
  SupportTicket,
  VehicleClass,
} from '@/lib/schemas';
import { getH3Cell, getH3KRing } from '@/lib/geo';
import { WsConnectionStatus } from '@/lib/ws-client';

export const MARANDAHALLI_CENTER = {
  lat: 12.3712,
  lng: 78.0067,
} as const;

const STATIC_BASE_TIME_MS = Date.parse('2026-11-28T15:55:00.000Z');

export interface TelemetryMetricPoint {
  time: string;
  activeDrivers: number;
  demandRequests: number;
  avgSurge: number;
}

interface AdminStoreState {
  wsStatus: WsConnectionStatus;
  fleetDrivers: Record<string, LiveDriverMarker>;
  surgeCells: Record<string, H3SurgeCell>;
  safetyAlerts: SafetyAlert[];
  inspectedAlert: SafetyAlert | null;
  supportTickets: SupportTicket[];
  metricsHistory: TelemetryMetricPoint[];

  setWsStatus: (status: WsConnectionStatus) => void;
  upsertDriverTelemetry: (driver: LiveDriverMarker) => void;
  seedFleetDrivers: (drivers: LiveDriverMarker[]) => void;
  upsertSurgeCell: (cell: H3SurgeCell) => void;
  tickSimulation: () => void;
  addSafetyAlert: (alert: SafetyAlert) => void;
  setInspectedAlert: (alert: SafetyAlert | null) => void;
  addSupportTicket: (ticket: SupportTicket) => void;
  resolveEscalatedTicket: (
    ticketId: string,
    action: 'APPROVE_REFUND' | 'DISMISS',
    refundAmount?: number
  ) => void;
}

function buildInitialH3Cells(): Record<string, H3SurgeCell> {
  const centerCell = getH3Cell(MARANDAHALLI_CENTER.lat, MARANDAHALLI_CENTER.lng, 8);
  const ring1 = getH3KRing(centerCell, 2);
  const cells: Record<string, H3SurgeCell> = {};

  ring1.forEach((h3Index, idx) => {
    // Realistic spatial distribution of surge multipliers (1.0x to 3.5x)
    const demand = (idx * 3 + 2) % 14;
    const supply = ((idx + 2) % 6) + 1;
    const raw = demand > supply ? 1.0 + 0.5 * ((demand - supply) / (supply + 1)) : 1.0;
    const surgeMultiplier = Math.min(3.5, Math.max(1.0, Math.round(raw * 100) / 100));

    cells[h3Index] = {
      h3Index,
      surgeMultiplier,
      demand,
      supply,
      weather: idx % 7 === 0 ? 'RAIN' : 'CLEAR',
    };
  });

  return cells;
}

const INITIAL_FLEET: Record<string, LiveDriverMarker> = {
  'b0000000-0000-4000-8000-000000000001': {
    driverId: 'b0000000-0000-4000-8000-000000000001',
    lat: 12.3748,
    lng: 78.0094,
    bearing: 45,
    speed: 32,
    status: 'ONLINE',
    vehicleClass: VehicleClass.SEDAN,
    lastSeen: STATIC_BASE_TIME_MS,
  },
  'b0000000-0000-4000-8000-000000000002': {
    driverId: 'b0000000-0000-4000-8000-000000000002',
    lat: 12.3704,
    lng: 78.0048,
    bearing: 130,
    speed: 24,
    status: 'BUSY',
    vehicleClass: VehicleClass.SUV,
    rideId: 'c0000000-0000-4000-8000-000000000101',
    lastSeen: STATIC_BASE_TIME_MS,
  },
  'b0000000-0000-4000-8000-000000000003': {
    driverId: 'b0000000-0000-4000-8000-000000000003',
    lat: 12.3765,
    lng: 78.0121,
    bearing: 310,
    speed: 21,
    status: 'ONLINE',
    vehicleClass: VehicleClass.BIKE,
    lastSeen: STATIC_BASE_TIME_MS,
  },
  'b0000000-0000-4000-8000-000000000004': {
    driverId: 'b0000000-0000-4000-8000-000000000004',
    lat: 12.3662,
    lng: 77.9992,
    bearing: 85,
    speed: 41,
    status: 'BUSY',
    vehicleClass: VehicleClass.SEDAN,
    rideId: 'c0000000-0000-4000-8000-000000000102',
    lastSeen: STATIC_BASE_TIME_MS,
  },
  'b0000000-0000-4000-8000-000000000005': {
    driverId: 'b0000000-0000-4000-8000-000000000005',
    lat: 12.3638,
    lng: 78.0116,
    bearing: 215,
    speed: 0.8,
    status: 'BUSY',
    vehicleClass: VehicleClass.SUV,
    rideId: 'c0000000-0000-4000-8000-000000000103',
    lastSeen: STATIC_BASE_TIME_MS,
  },
  'b0000000-0000-4000-8000-000000000006': {
    driverId: 'b0000000-0000-4000-8000-000000000006',
    lat: 12.3802,
    lng: 78.0018,
    bearing: 175,
    speed: 29,
    status: 'ONLINE',
    vehicleClass: VehicleClass.SEDAN,
    lastSeen: STATIC_BASE_TIME_MS,
  },
};

const INITIAL_ALERTS: SafetyAlert[] = [
  {
    id: 'alert-dev-101',
    rideId: 'c0000000-0000-4000-8000-000000000102',
    driverId: 'b0000000-0000-4000-8000-000000000004',
    type: 'SAFETY_CORRIDOR_DEVIATION',
    severity: 'HIGH',
    details: {
      deviationMeters: 742,
      currentLocation: { lat: 12.3662, lng: 77.9992 },
      speed: 41,
    },
    timestamp: Date.parse('2026-11-28T15:54:15.000Z'),
  },
  {
    id: 'alert-stop-102',
    rideId: 'c0000000-0000-4000-8000-000000000103',
    driverId: 'b0000000-0000-4000-8000-000000000005',
    type: 'SAFETY_UNSCHEDULED_STOP',
    severity: 'CRITICAL',
    details: {
      stoppedDurationSeconds: 342,
      currentLocation: { lat: 12.3638, lng: 78.0116 },
      speed: 0.8,
    },
    timestamp: Date.parse('2026-11-28T15:54:42.000Z'),
  },
];

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'ticket-auto-01',
    userId: 'a0000000-0000-4000-8000-000000000001',
    rideId: 'c0000000-0000-4000-8000-000000000102',
    complaintText: 'Driver took an unexpected detour off Main Road and overcharged me.',
    status: 'REFUNDED',
    resolutionNotes:
      'Verified 742m route corridor deviation via telemetry audit. Automated 50% fare refund ($14.20) credited to wallet.',
    refundIssued: 14.2,
    auditLog: [
      'Called tool lookupRideDetails(c0000000-...-102)',
      'Called tool lookupTelemetryAudit -> Found SAFETY_CORRIDOR_DEVIATION (742m)',
      'Called tool issueRefund($14.20) [Within $50.00 AI ceiling]',
    ],
    createdAt: Date.parse('2026-11-28T15:53:00.000Z'),
  },
  {
    id: 'ticket-esc-02',
    userId: 'a0000000-0000-4000-8000-000000000009',
    rideId: 'c0000000-0000-4000-8000-000000000103',
    complaintText:
      'Vehicle has been stopped near Palacode Highway for 6 minutes, I feel unsafe and want a full $68.50 refund.',
    status: 'ESCALATED',
    resolutionNotes:
      'Escalated to Tier-2 Human Operations: Requested refund ($68.50) exceeds $50.00 automated ceiling + CRITICAL unscheduled stop detected.',
    refundIssued: 0,
    auditLog: [
      'Called tool lookupRideDetails(c0000000-...-103)',
      'Called tool lookupTelemetryAudit -> Found SAFETY_UNSCHEDULED_STOP (342s)',
      'Policy guardrail triggered: Amount > $50.00 ceiling. Called escalateToHuman().',
    ],
    createdAt: Date.parse('2026-11-28T15:54:45.000Z'),
  },
];

const INITIAL_METRICS: TelemetryMetricPoint[] = [
  { time: '15:35', activeDrivers: 42, demandRequests: 38, avgSurge: 1.12 },
  { time: '15:40', activeDrivers: 44, demandRequests: 51, avgSurge: 1.35 },
  { time: '15:45', activeDrivers: 41, demandRequests: 63, avgSurge: 1.68 },
  { time: '15:50', activeDrivers: 46, demandRequests: 58, avgSurge: 1.44 },
  { time: '15:55', activeDrivers: 49, demandRequests: 72, avgSurge: 1.79 },
];

export const useAdminStore = create<AdminStoreState>((set) => ({
  wsStatus: 'DISCONNECTED',
  fleetDrivers: INITIAL_FLEET,
  surgeCells: buildInitialH3Cells(),
  safetyAlerts: INITIAL_ALERTS,
  inspectedAlert: null,
  supportTickets: INITIAL_TICKETS,
  metricsHistory: INITIAL_METRICS,

  setWsStatus: (wsStatus) => set({ wsStatus }),

  upsertDriverTelemetry: (driver) =>
    set((state) => ({
      fleetDrivers: {
        ...state.fleetDrivers,
        [driver.driverId]: driver,
      },
    })),

  seedFleetDrivers: (drivers) =>
    set(() => {
      const next: Record<string, LiveDriverMarker> = {};
      for (const d of drivers) {
        next[d.driverId] = d;
      }
      return { fleetDrivers: next };
    }),

  upsertSurgeCell: (cell) =>
    set((state) => {
      const nextSurgeCells = {
        ...state.surgeCells,
        [cell.h3Index]: cell,
      };
      const allCells = Object.values(nextSurgeCells);
      const avgSurge =
        allCells.length > 0
          ? Math.round(
              (allCells.reduce((acc, c) => acc + c.surgeMultiplier, 0) / allCells.length) * 100
            ) / 100
          : 1.0;

      const d = new Date();
      const label = `${String(d.getHours()).padStart(2, '0')}:${String(
        d.getMinutes()
      ).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;

      const nextHistory = [
        ...state.metricsHistory.slice(-11),
        {
          time: label,
          activeDrivers: Math.max(cell.supply, Object.keys(state.fleetDrivers).length),
          demandRequests: cell.demand,
          avgSurge,
        },
      ];

      return {
        surgeCells: nextSurgeCells,
        metricsHistory: nextHistory,
      };
    }),

  tickSimulation: () =>
    set((state) => {
      const updatedDrivers: Record<string, LiveDriverMarker> = {};
      const minLat = 12.345;
      const maxLat = 12.398;
      const minLng = 77.98;
      const maxLng = 78.035;

      for (const [id, d] of Object.entries(state.fleetDrivers)) {
        // Skip stationary stopped alert vehicle
        if (id.endsWith('000005')) {
          updatedDrivers[id] = d;
          continue;
        }
        const rad = (d.bearing * Math.PI) / 180;
        const step = 0.00025;
        const newLat = Math.max(minLat, Math.min(maxLat, d.lat + Math.cos(rad) * step));
        const newLng = Math.max(minLng, Math.min(maxLng, d.lng + Math.sin(rad) * step));
        const bounceBearing =
          newLat === minLat || newLat === maxLat || newLng === minLng || newLng === maxLng
            ? (d.bearing + 145) % 360
            : (d.bearing + (Math.random() - 0.5) * 14 + 360) % 360;

        updatedDrivers[id] = {
          ...d,
          lat: newLat,
          lng: newLng,
          bearing: Math.round(bounceBearing),
          lastSeen: Date.now(),
        };
      }
      return { fleetDrivers: updatedDrivers };
    }),

  addSafetyAlert: (alert) =>
    set((state) => ({
      safetyAlerts: [alert, ...state.safetyAlerts.filter((a) => a.id !== alert.id)].slice(0, 25),
    })),

  setInspectedAlert: (inspectedAlert) => set({ inspectedAlert }),

  addSupportTicket: (ticket) =>
    set((state) => ({
      supportTickets: [ticket, ...state.supportTickets],
    })),

  resolveEscalatedTicket: (ticketId, action, refundAmount = 0) =>
    set((state) => ({
      supportTickets: state.supportTickets.map((t) => {
        if (t.id !== ticketId) return t;
        if (action === 'APPROVE_REFUND') {
          return {
            ...t,
            status: 'REFUNDED',
            refundIssued: refundAmount,
            resolutionNotes: `Human Ops Approved Refund ($${refundAmount.toFixed(2)}): Verified critical safety delay.`,
            auditLog: [
              ...t.auditLog,
              `Manual Override by Ops Admin: Credited $${refundAmount.toFixed(2)} refund.`,
            ],
          };
        }
        return {
          ...t,
          status: 'RESOLVED',
          resolutionNotes: 'Human Ops Resolved: Driver contacted & safety check confirmed clear.',
          auditLog: [...t.auditLog, 'Manual Resolution by Ops Admin: Ticket closed without refund.'],
        };
      }),
    })),
}));
