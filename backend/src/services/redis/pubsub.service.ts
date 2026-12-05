import { IRedisClient } from './redis.interface.js';

export interface TripTelemetryBroadcast {
  type: 'TRIP_TELEMETRY';
  rideId: string;
  driverId: string;
  lat: number;
  lng: number;
  bearing: number;
  speed: number;
  timestamp: number;
}

export interface AreaTelemetryBroadcast {
  type: 'AREA_TELEMETRY';
  h3Cell: string;
  driverId: string;
  vehicleClass: string;
  status?: 'ONLINE' | 'BUSY';
  rideId?: string;
  lat: number;
  lng: number;
  bearing: number;
  speed: number;
  timestamp: number;
}

export interface RideStatusBroadcast {
  type: 'RIDE_ACCEPTED' | 'RIDE_STATUS_UPDATE';
  rideId: string;
  driverId?: string;
  driverInfo?: {
    id: string;
    name: string;
    phone: string;
    vehicleClass?: string;
    vehicleNumber?: string;
    vehiclePhoto?: string;
  } | null;
  status: string;
  timestamp: number;
}

export interface SurgeUpdateBroadcast {
  type: 'SURGE_UPDATE';
  h3Index: string;
  surgeMultiplier: number;
  demand: number;
  supply: number;
  weather: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM';
  timestamp: number;
}

export class RedisPubSubService {
  private subClient: any;
  private listeners = new Map<string, Set<(message: string) => void>>();
  private pendingSubscribes = new Map<string, Promise<void>>();

  constructor(private redis: IRedisClient) {
    // Use a dedicated subscriber client if supported so publish/get/set never collide with subscribe
    this.subClient = typeof (redis as any).duplicate === 'function' ? (redis as any).duplicate() : redis;

    if (typeof this.subClient.on === 'function') {
      this.subClient.on('message', (channel: string, message: string) => {
        const handlers = this.listeners.get(channel);
        if (!handlers) return;
        for (const fn of handlers) {
          fn(message);
        }
      });
    }
  }

  private async addChannelListener(
    channel: string,
    fn: (message: string) => void
  ): Promise<() => Promise<void>> {
    let set = this.listeners.get(channel);
    const isFirst = !set || set.size === 0;

    if (!set) {
      set = new Set();
      this.listeners.set(channel, set);
    }
    set.add(fn);

    if (isFirst) {
      let pending = this.pendingSubscribes.get(channel);
      if (!pending) {
        pending = Promise.resolve(
          this.subClient.subscribe(channel, (ch: string, msg: string) => {
            if (ch === channel) {
              const current = this.listeners.get(channel);
              if (current) {
                for (const h of current) h(msg);
              }
            }
          })
        ).finally(() => {
          this.pendingSubscribes.delete(channel);
        });
        this.pendingSubscribes.set(channel, pending);
      }
      await pending;
    }

    return async () => {
      const current = this.listeners.get(channel);
      if (!current) return;
      current.delete(fn);
      if (current.size === 0) {
        this.listeners.delete(channel);
        await this.subClient.unsubscribe(channel);
      }
    };
  }

  async publishTripTelemetry(rideId: string, telemetry: TripTelemetryBroadcast): Promise<number> {
    return this.redis.publish(`trip:${rideId}`, JSON.stringify(telemetry));
  }

  async publishRideStatus(rideId: string, update: RideStatusBroadcast): Promise<number> {
    return this.redis.publish(`trip:${rideId}`, JSON.stringify(update));
  }

  async publishAreaTelemetry(h3Cell: string, telemetry: AreaTelemetryBroadcast): Promise<number> {
    return this.redis.publish(`drivers:nearby:${h3Cell}`, JSON.stringify(telemetry));
  }

  async publishFleetTelemetry(telemetry: AreaTelemetryBroadcast): Promise<number> {
    return this.redis.publish('drivers:fleet:all', JSON.stringify(telemetry));
  }

  async publishSurgeUpdate(update: SurgeUpdateBroadcast): Promise<number> {
    return this.redis.publish('surge:updates', JSON.stringify(update));
  }

  async subscribeToTrip(
    rideId: string,
    handler: (telemetry: TripTelemetryBroadcast | RideStatusBroadcast) => void
  ): Promise<() => Promise<void>> {
    return this.addChannelListener(`trip:${rideId}`, (message) => {
      try {
        handler(JSON.parse(message));
      } catch (err) {
        console.error(`Failed to parse trip telemetry JSON: ${message}`, err);
      }
    });
  }

  async subscribeToArea(
    h3Cell: string,
    handler: (telemetry: AreaTelemetryBroadcast) => void
  ): Promise<() => Promise<void>> {
    return this.addChannelListener(`drivers:nearby:${h3Cell}`, (message) => {
      try {
        handler(JSON.parse(message));
      } catch (err) {
        console.error(`Failed to parse area telemetry JSON: ${message}`, err);
      }
    });
  }

  async subscribeToFleet(
    handler: (telemetry: AreaTelemetryBroadcast) => void
  ): Promise<() => Promise<void>> {
    return this.addChannelListener('drivers:fleet:all', (message) => {
      try {
        handler(JSON.parse(message));
      } catch (err) {
        console.error(`Failed to parse fleet telemetry JSON: ${message}`, err);
      }
    });
  }

  async subscribeToSurgeUpdates(
    handler: (update: SurgeUpdateBroadcast) => void
  ): Promise<() => Promise<void>> {
    return this.addChannelListener('surge:updates', (message) => {
      try {
        handler(JSON.parse(message));
      } catch (err) {
        console.error(`Failed to parse surge update JSON: ${message}`, err);
      }
    });
  }

  async subscribeToDriverOffers(
    driverId: string,
    handler: (offer: any) => void
  ): Promise<() => Promise<void>> {
    return this.addChannelListener(`driver:offer:${driverId}`, (message) => {
      try {
        handler(JSON.parse(message));
      } catch (err) {
        console.error(`Failed to parse driver offer JSON: ${message}`, err);
      }
    });
  }

  async publishDriverOffline(driverId: string, vehicleClass?: string): Promise<number> {
    return this.redis.publish(
      'drivers:events:offline',
      JSON.stringify({ driverId, vehicleClass, timestamp: Date.now() })
    );
  }
}