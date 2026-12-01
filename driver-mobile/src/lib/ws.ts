import { WS_BASE_URL } from './config';
import { RideOffer, VehicleClass } from './types';

export type WsStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'RECONNECTING';

export type DriverWsMessage =
  | RideOffer
  | { type: 'DUTY_STATUS_ACK'; status: 'ONLINE' | 'OFFLINE' }
  | { type: 'TELEMETRY_ACK'; timestamp: number }
  | { type: 'ERROR'; message: string };

export class DriverWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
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
    };

    ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(String(e.data)) as DriverWsMessage;
        this.onMessage(msg);
      } catch {
        // Ignore malformed packets
      }
    };

    ws.onclose = () => {
      this.ws = null;
      if (this.closedManually) {
        this.onStatus('DISCONNECTED');
        return;
      }
      this.onStatus('RECONNECTING');
      const delay = Math.min(8000, 1000 * Math.pow(1.5, this.attempts));
      this.attempts += 1;
      this.reconnectTimer = setTimeout(() => this.connect(), delay);
    };

    ws.onerror = () => {
      ws.close();
    };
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
    this.send({
      type: 'TELEMETRY',
      driverId: params.driverId,
      ...(params.vehicleClass ? { vehicleClass: params.vehicleClass } : {}),
      lat: params.lat,
      lng: params.lng,
      bearing: params.bearing ?? 0,
      speed: params.speed ?? 0,
      timestamp: Date.now(),
      ...(params.rideId ? { rideId: params.rideId } : {}),
    });
  }

  private send(payload: unknown): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(payload));
    }
  }

  disconnect(): void {
    this.closedManually = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close();
    this.ws = null;
  }
}
