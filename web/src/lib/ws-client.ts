import { SafetyAlert, VehicleClass } from './schemas';

const WS_BASE_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000';

export type WsConnectionStatus = 'CONNECTING' | 'CONNECTED' | 'DISCONNECTED' | 'RECONNECTING';

export type RiderWsIncomingMessage =
  | {
      type: 'AREA_TELEMETRY';
      h3Cell: string;
      driverId: string;
      vehicleClass: VehicleClass;
      status?: 'ONLINE' | 'BUSY';
      rideId?: string;
      lat: number;
      lng: number;
      bearing: number;
      speed: number;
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
      type: 'RIDE_ACCEPTED' | 'RIDE_STATUS_UPDATE';
      rideId: string;
      driverId?: string;
      status: string;
      timestamp?: number;
    }
  | ({
      type: 'SAFETY_CORRIDOR_DEVIATION' | 'SAFETY_UNSCHEDULED_STOP';
    } & Omit<SafetyAlert, 'type'>)
  | {
      type: 'SURGE_UPDATE';
      h3Index: string;
      surgeMultiplier: number;
      demand: number;
      supply: number;
      weather: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM';
      timestamp: number;
    }
  | { type: 'PONG'; timestamp: number }
  | { type: 'SUBSCRIBED_NEARBY_ACK'; h3Cell?: string }
  | { type: 'TRACKING_TRIP_ACK'; rideId: string }
  | { type: 'ERROR'; message: string };

export interface WsClientCallbacks {
  onStatusChange?: (status: WsConnectionStatus) => void;
  onMessage?: (msg: RiderWsIncomingMessage) => void;
}

export class RideWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 8;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private manuallyClosed = false;
  private pendingMessages: string[] = [];

  constructor(
    private channel: 'rider' | 'driver',
    private userId: string,
    private callbacks: WsClientCallbacks
  ) {}

  connect(): void {
    if (typeof window === 'undefined') return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    this.manuallyClosed = false;
    this.callbacks.onStatusChange?.(this.reconnectAttempts > 0 ? 'RECONNECTING' : 'CONNECTING');

    const paramKey = this.channel === 'rider' ? 'riderId' : 'driverId';
    const url = `${WS_BASE_URL}/ws/${this.channel}?${paramKey}=${encodeURIComponent(this.userId)}`;

    try {
      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        this.reconnectAttempts = 0;
        this.callbacks.onStatusChange?.('CONNECTED');
        this.startHeartbeat();
        while (this.pendingMessages.length > 0 && this.ws?.readyState === WebSocket.OPEN) {
          const msg = this.pendingMessages.shift();
          if (msg) this.ws.send(msg);
        }
      };

      this.ws.onmessage = (event) => {
        try {
          const parsed = JSON.parse(String(event.data)) as RiderWsIncomingMessage;
          this.callbacks.onMessage?.(parsed);
        } catch {
          // Ignore malformed JSON frames
        }
      };

      this.ws.onclose = () => {
        this.stopHeartbeat();
        this.callbacks.onStatusChange?.('DISCONNECTED');
        if (!this.manuallyClosed) {
          this.scheduleReconnect();
        }
      };

      this.ws.onerror = () => {
        // Error triggers onclose which handles backoff reconnect
      };
    } catch {
      this.callbacks.onStatusChange?.('DISCONNECTED');
      if (!this.manuallyClosed) {
        this.scheduleReconnect();
      }
    }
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

  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      return;
    }
    const delayMs = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 15000);
    this.reconnectAttempts += 1;
    this.callbacks.onStatusChange?.('RECONNECTING');
    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delayMs);
  }

  send(payload: Record<string, unknown>): void {
    const serialized = JSON.stringify(payload);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(serialized);
    } else {
      if (this.pendingMessages.length < 20) {
        this.pendingMessages.push(serialized);
      }
    }
  }

  subscribeNearby(lat: number, lng: number, radiusKm = 5, vehicleClass?: VehicleClass): void {
    this.send({
      type: 'SUBSCRIBE_NEARBY',
      lat,
      lng,
      radiusKm,
      ...(vehicleClass ? { vehicleClass } : {}),
    });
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

  disconnect(): void {
    this.manuallyClosed = true;
    this.stopHeartbeat();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.callbacks.onStatusChange?.('DISCONNECTED');
  }
}
