import {
  Coordinate,
  CreateRideRequestDto,
  CreateRideRequestSchema,
  PricingEstimate,
  PricingEstimateSchema,
  Ride,
  RideSchema,
  SupportTicket,
  SupportTicketSchema,
  VehicleClass,
} from './schemas';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(res.status, data?.error || `HTTP ${res.status}`, data?.details);
  }
  return data as T;
}

export const apiClient = {
  getBaseUrl(): string {
    return API_BASE_URL;
  },

  async checkHealth(): Promise<{ status: string; uptimeSeconds: number; redis: string }> {
    return requestJson('/health');
  },

  async estimatePricing(params: {
    pickupLocation: Coordinate;
    dropoffLocation: Coordinate;
    vehicleClass: VehicleClass;
    weather?: 'CLEAR' | 'RAIN' | 'SNOW' | 'STORM';
  }): Promise<PricingEstimate> {
    const raw = await requestJson<unknown>('/api/v1/pricing/estimate', {
      method: 'POST',
      body: JSON.stringify({
        pickupLat: params.pickupLocation.lat,
        pickupLng: params.pickupLocation.lng,
        destLat: params.dropoffLocation.lat,
        destLng: params.dropoffLocation.lng,
        vehicleClass: params.vehicleClass,
        weather: params.weather || 'CLEAR',
      }),
    });
    return PricingEstimateSchema.parse(raw);
  },

  async requestRide(payload: CreateRideRequestDto): Promise<Ride> {
    const validated = CreateRideRequestSchema.parse(payload);
    const raw = await requestJson<unknown>('/rides/request', {
      method: 'POST',
      body: JSON.stringify(validated),
    });
    return RideSchema.parse(raw);
  },

  async getRide(rideId: string): Promise<Ride> {
    const raw = await requestJson<unknown>(`/rides/${rideId}`);
    return RideSchema.parse(raw);
  },

  async cancelRide(rideId: string, reason = 'Cancelled by rider on web'): Promise<Ride> {
    const raw = await requestJson<unknown>(`/rides/${rideId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ cancelledBy: 'RIDER', reason }),
    });
    return RideSchema.parse(raw);
  },

  async getNearbyDrivers(params: {
    lat: number;
    lng: number;
    radiusKm?: number;
    vehicleClass?: VehicleClass;
  }): Promise<{
    count: number;
    drivers: Array<{
      driverId: string;
      distanceKm: number;
      lat: number;
      lng: number;
      bearing: number;
      speed: number;
      status: 'ONLINE' | 'OFFLINE' | 'BUSY';
      vehicleClass: VehicleClass;
      lastSeen: number;
    }>;
  }> {
    const qs = new URLSearchParams({
      lat: String(params.lat),
      lng: String(params.lng),
      radiusKm: String(params.radiusKm ?? 5),
    });
    if (params.vehicleClass) {
      qs.set('vehicleClass', params.vehicleClass);
    }
    return requestJson(`/api/v1/drivers/nearby?${qs.toString()}`);
  },

  async sendSupportMessage(params: {
    userId: string;
    message: string;
    rideId?: string;
  }): Promise<SupportTicket> {
    const raw = await requestJson<unknown>('/api/v1/support/chat', {
      method: 'POST',
      body: JSON.stringify(params),
    });
    return SupportTicketSchema.parse(raw);
  },
};
