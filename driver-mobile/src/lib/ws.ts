import { WS_BASE_URL } from './config';
import { RideOffer, VehicleClass } from './types';

export type WsStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'RECONNECTING';

export type DriverWsMessage =
  | RideOffer
  | { type: 'DUTY_STATUS_ACK'; status: 'ONLINE' | 'OFFLINE' }
  | { type: 'TELEMETRY_ACK'; timestamp: number }
  | { type: 'PONG'; timestamp: number }
  | { type: 'ERROR'; message: string; details?: unknown };

export class DriverWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private pendingPayloads: string[] = [];
  private closedManually = false;
  private attempts = 0;

  constructor(
    private readonly token: string,
    private readonly onStatus: (s: WsStatus) => void,
    private readonly onMessage: (m: DriverWsMessage) => void
  ) {}

  connect(): void {
    this.closedManually = false;
    this.onStatus(this.attempts > 0 ? 'RECONNECTING' : 'CONNECTING');

    const url = `${WS_BASE_URL}/ws/driver?token=${encodeURIComponent(this.token)}`;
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
    };

    ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(String(e.data)) as DriverWsMessage;
        if (msg.type === 'ERROR') {
          console.warn('[DriverWS] Server error:', msg.message, msg.details ?? '');
        }
        this.onMessage(msg);
      } catch (err) {
        console.warn('[DriverWS] Failed to parse message:', err);
      }
    };

    ws.onclose = (e) => {
      this.stopHeartbeat();
      this.ws = null;
      if (this.closedManually) {
        this.onStatus('DISCONNECTED');
        return;
      }
      console.warn(`[DriverWS] Socket closed (code=${e.code}, reason=${e.reason || 'none'}). Reconnecting...`);
      this.onStatus('RECONNECTING');
      const delay = Math.min(8000, 1000 * Math.pow(1.5, this.attempts));
      this.attempts += 1;
      this.reconnectTimer = setTimeout(() => this.connect(), delay);
    };

    ws.onerror = (e) => {
      console.error('[DriverWS] WebSocket error:', e);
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

  sendDutyStatus(driverId: string, status: 'ONLINE' | 'OFFLINE', vehicleClass?: VehicleClass): void {
    this.send({
      type: 'DUTY_STATUS',
      driverId,
      status,
      ...(vehicleClass ? { vehicleClass } : {}),
    });
  }

  sendTelemetry(params: {
    driverId: string;
    vehicleClass?: VehicleClass;
    lat: number;
    lng: number;
    bearing?: number;
    speed?: number;
    rideId?: string;
  }): void {
    const safeBearing =
      typeof params.bearing === 'number' && Number.isFinite(params.bearing)
        ? Math.min(360, Math.max(0, params.bearing))
        : 0;
    const safeSpeed =
      typeof params.speed === 'number' && Number.isFinite(params.speed)
        ? Math.max(0, params.speed)
        : 0;

    this.send({
      type: 'TELEMETRY',
      driverId: params.driverId,
      ...(params.vehicleClass ? { vehicleClass: params.vehicleClass } : {}),
      lat: params.lat,
      lng: params.lng,
      bearing: safeBearing,
      speed: safeSpeed,
      timestamp: Date.now(),
      ...(params.rideId ? { rideId: params.rideId } : {}),
    });
  }

  private send(payload: unknown): void {
    const serialized = JSON.stringify(payload);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(serialized);
      } catch (err) {
        console.error('[DriverWS] Failed to send payload:', err);
      }
      return;
    }
    console.warn('[DriverWS] Socket not open; queuing payload:', (payload as { type?: string })?.type);
    if (this.pendingPayloads.length >= 20) {
      this.pendingPayloads.shift();
    }
    this.pendingPayloads.push(serialized);
  }

  disconnect(): void {
    this.closedManually = true;
    this.stopHeartbeat();
    this.pendingPayloads = [];
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close();
    this.ws = null;
  }
}
