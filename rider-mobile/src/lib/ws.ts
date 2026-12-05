import { WS_BASE_URL } from './config';
import { DriverInfo, NearbyDriver, RideStatus, VehicleClass } from './types';

export type WsStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'RECONNECTING';

export type RiderWsMessage =
  | {
      type: 'NEARBY_DRIVERS';
      drivers: NearbyDriver[];
    }
  | {
      type: 'AREA_TELEMETRY';
      driverId: string;
      lat: number;
      lng: number;
      bearing: number;
      speed: number;
      vehicleClass: VehicleClass;
      status?: 'ONLINE' | 'BUSY' | 'OFFLINE';
      timestamp: number;
    }
  | {
      type: 'TRIP_TELEMETRY';
      rideId: string;
      driverId: string;
      lat: number;
      lng: number;
      bearing: number;
      speed: number;
      timestamp: number;
    }
  | {
      type: 'RIDE_ACCEPTED';
      rideId: string;
      driverId: string;
      driverInfo?: DriverInfo | null;
      status: RideStatus;
    }
  | {
      type: 'RIDE_STATUS_UPDATE';
      rideId: string;
      driverId?: string;
      driverInfo?: DriverInfo | null;
      status: RideStatus;
    }
  | { type: 'PONG'; timestamp: number }
  | { type: 'ERROR'; message: string; details?: unknown };

export class RiderWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private pendingPayloads: string[] = [];
  private lastNearbySubscription: {
    lat: number;
    lng: number;
    radiusKm: number;
    vehicleClass?: VehicleClass;
  } | null = null;
  private closedManually = false;
  private attempts = 0;

  constructor(
    private readonly riderId: string,
    private readonly token: string,
    private readonly onStatus: (s: WsStatus) => void,
    private readonly onMessage: (m: RiderWsMessage) => void
  ) {}

  connect(): void {
    this.closedManually = false;
    this.onStatus(this.attempts > 0 ? 'RECONNECTING' : 'CONNECTING');
    const url = `${WS_BASE_URL}/ws/rider?riderId=${encodeURIComponent(
      this.riderId
    )}&token=${encodeURIComponent(this.token)}`;
    const ws = new WebSocket(url);
    this.ws = ws;

    ws.onopen = () => {
      this.attempts = 0;
      this.onStatus('CONNECTED');
      this.startHeartbeat();
      while (this.pendingPayloads.length > 0 && ws.readyState === WebSocket.OPEN) {
        const next = this.pendingPayloads.shift();
        if (next) ws.send(next);
      }
      if (this.lastNearbySubscription) {
        const sub = this.lastNearbySubscription;
        ws.send(
          JSON.stringify({
            type: 'SUBSCRIBE_NEARBY',
            lat: sub.lat,
            lng: sub.lng,
            radiusKm: sub.radiusKm,
            ...(sub.vehicleClass ? { vehicleClass: sub.vehicleClass } : {}),
            includeBusy: false,
          })
        );
      }
    };

    ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(String(e.data)) as RiderWsMessage;
        if (msg.type === 'ERROR') {
          console.warn('[RiderWS] Server error:', msg.message, msg.details ?? '');
        }
        this.onMessage(msg);
      } catch (err) {
        console.warn('[RiderWS] Failed to parse message:', err);
      }
    };

    ws.onclose = (e) => {
      this.stopHeartbeat();
      this.ws = null;
      if (this.closedManually) {
        this.onStatus('DISCONNECTED');
        return;
      }
      console.warn(`[RiderWS] Socket closed (code=${e.code}, reason=${e.reason || 'none'}). Reconnecting...`);
      this.onStatus('RECONNECTING');
      const delay = Math.min(8000, 1000 * Math.pow(1.5, this.attempts));
      this.attempts += 1;
      this.reconnectTimer = setTimeout(() => this.connect(), delay);
    };

    ws.onerror = (e) => {
      console.error('[RiderWS] WebSocket error:', e);
      ws.close();
    };
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    this.heartbeatTimer = setInterval(() => {
      this.send({ type: 'PING' });
    }, 15000);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  subscribeNearby(lat: number, lng: number, radiusKm = 25, vehicleClass?: VehicleClass): void {
    this.lastNearbySubscription = { lat, lng, radiusKm, vehicleClass };
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(
        JSON.stringify({
          type: 'SUBSCRIBE_NEARBY',
          lat,
          lng,
          radiusKm,
          ...(vehicleClass ? { vehicleClass } : {}),
          includeBusy: false,
        })
      );
    }
  }

  subscribeArea(lat: number, lng: number, radiusKm = 25, vehicleClass?: VehicleClass): void {
    this.subscribeNearby(lat, lng, radiusKm, vehicleClass);
  }

  trackTrip(rideId: string, driverId?: string): void {
    this.send({
      type: 'TRACK_TRIP',
      rideId,
      ...(driverId ? { driverId } : {}),
    });
  }

  untrackTrip(rideId: string): void {
    this.send({
      type: 'UNTRACK_TRIP',
      rideId,
    });
  }

  private send(payload: unknown): void {
    const serialized = JSON.stringify(payload);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(serialized);
      return;
    }
    if (this.pendingPayloads.length >= 20) {
      this.pendingPayloads.shift();
    }
    this.pendingPayloads.push(serialized);
  }

  disconnect(): void {
    this.closedManually = true;
    this.stopHeartbeat();
    this.pendingPayloads = [];
    this.lastNearbySubscription = null;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close();
    this.ws = null;
  }
}
