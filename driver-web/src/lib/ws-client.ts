import { RideOffer, VehicleClass } from './schemas';

export type WsConnectionStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'RECONNECTING';

export type DriverWsIncomingMessage =
  | RideOffer
  | { type: 'DUTY_STATUS_ACK'; status: 'ONLINE' | 'OFFLINE' }
  | { type: 'TELEMETRY_ACK'; timestamp: number }
  | { type: 'PONG'; timestamp: number }
  | { type: 'ERROR'; message: string };

interface DriverWsOptions {
  token: string;
  onStatusChange?: (status: WsConnectionStatus) => void;
  onMessage?: (msg: DriverWsIncomingMessage) => void;
}

export class DriverWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private closedManually = false;
  private reconnectAttempts = 0;

  constructor(private readonly options: DriverWsOptions) {}

  connect(): void {
    if (typeof window === 'undefined') return;
    this.closedManually = false;
    this.options.onStatusChange?.(
      this.reconnectAttempts > 0 ? 'RECONNECTING' : 'CONNECTING'
    );

    const wsBase = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000';
    const url = `${wsBase}/ws/driver?token=${encodeURIComponent(this.options.token)}`;

    const ws = new WebSocket(url);
    this.ws = ws;

    ws.onopen = () => {
      this.reconnectAttempts = 0;
      this.options.onStatusChange?.('CONNECTED');
    };

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data as string) as DriverWsIncomingMessage;
        this.options.onMessage?.(parsed);
      } catch {
        // Ignore malformed packets
      }
    };

    ws.onclose = () => {
      this.ws = null;
      if (this.closedManually) {
        this.options.onStatusChange?.('DISCONNECTED');
        return;
      }
      this.options.onStatusChange?.('RECONNECTING');
      const delayMs = Math.min(8000, 1000 * Math.pow(1.5, this.reconnectAttempts));
      this.reconnectAttempts += 1;
      this.reconnectTimer = setTimeout(() => this.connect(), delayMs);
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
