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
  AuthResponse,
  AuthResponseSchema,
  AuthUser,
  AuthUserSchema,
  LoginDto,
  OtpRequestResponse,
  RegisterRiderDto,
} from './schemas';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export const AUTH_TOKEN_STORAGE_KEY = 'veloce_auth_token';

function getStoredAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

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
      ...(getStoredAuthToken() ? { Authorization: `Bearer ${getStoredAuthToken()}` } : {}),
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
    distanceKm?: number;
    durationMinutes?: number;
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
        ...(params.distanceKm !== undefined ? { distanceKm: params.distanceKm } : {}),
        ...(params.durationMinutes !== undefined
          ? { durationMinutes: params.durationMinutes }
          : {}),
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

  async getRides(limit = 50): Promise<{
    count: number;
    rides: Array<
      Ride & {
        surgeMultiplier?: number;
        driverLocation?: Coordinate | null;
      }
    >;
  }> {
    return requestJson(`/api/v1/rides?limit=${limit}`);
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
    includeBusy?: boolean;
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
    if (params.includeBusy) {
      qs.set('includeBusy', 'true');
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

  async requestOtp(phone: string): Promise<OtpRequestResponse> {
    return requestJson<OtpRequestResponse>('/api/v1/auth/otp/request', {
      method: 'POST',
      body: JSON.stringify({ phone, role: 'RIDER' }),
    });
  },

  async verifyOtp(payload: {
    phone: string;
    otp: string;
    name?: string;
  }): Promise<AuthResponse> {
    const raw = await requestJson<unknown>('/api/v1/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'RIDER',
      }),
    });
    return AuthResponseSchema.parse(raw);
  },

  async registerRider(payload: RegisterRiderDto): Promise<AuthResponse> {
    const raw = await requestJson<unknown>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'RIDER',
      }),
    });
    return AuthResponseSchema.parse(raw);
  },

  async login(payload: LoginDto): Promise<AuthResponse> {
    const raw = await requestJson<unknown>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return AuthResponseSchema.parse(raw);
  },

  async getMe(token?: string): Promise<{ user: AuthUser }> {
    const raw = await requestJson<{ user: unknown }>('/api/v1/auth/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    return { user: AuthUserSchema.parse(raw.user) };
  },
};
