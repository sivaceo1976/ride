import { WS_BASE_URL } from './config';
import { RideStatus, VehicleClass } from './types';

export type WsStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'RECONNECTING';

export type RiderWsMessage =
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
      status: RideStatus;
    }
  | {
      type: 'RIDE_STATUS_UPDATE';
      rideId: string;
      driverId?: string;
      status: RideStatus;
    };

export class RiderWebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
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
    };

    ws.onmessage = (e) => {
      try {
        const msg = JSON.parse(String(e.data)) as RiderWsMessage;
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

  subscribeArea(lat: number, lng: number, radiusKm = 8, vehicleClass?: VehicleClass): void {
    this.send({
      type: 'SUBSCRIBE_AREA',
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
