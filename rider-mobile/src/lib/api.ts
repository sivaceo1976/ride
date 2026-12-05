import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from './config';
import {
  AuthResponse,
  AuthUser,
  Coordinate,
  NearbyDriver,
  OtpRequestResponse,
  PricingEstimate,
  Ride,
  VehicleClass,
} from './types';

export const RIDER_TOKEN_KEY = 'veloce_rider_token';
export const RIDER_USER_KEY = 'veloce_rider_user';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const token = await AsyncStorage.getItem(RIDER_TOKEN_KEY).catch(() => null);
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(res.status, data?.error || `HTTP ${res.status}`);
  }
  return data as T;
}

export const riderApi = {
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
    return requestJson<AuthResponse>('/api/v1/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'RIDER',
      }),
    });
  },

  async registerRider(payload: {
    name: string;
    phone: string;
    email?: string;
    password?: string;
  }): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'RIDER',
      }),
    });
  },

  async login(payload: { email: string; password: string }): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getMe(token: string): Promise<{ user: AuthUser }> {
    return requestJson<{ user: AuthUser }>('/api/v1/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getNearbyDrivers(params: {
    lat: number;
    lng: number;
    radiusKm?: number;
    vehicleClass?: VehicleClass;
  }): Promise<{ count: number; drivers: NearbyDriver[] }> {
    const qs = new URLSearchParams({
      lat: String(params.lat),
      lng: String(params.lng),
      radiusKm: String(params.radiusKm ?? 8),
    });
    if (params.vehicleClass) {
      qs.set('vehicleClass', params.vehicleClass);
    }
    return requestJson(`/api/v1/drivers/nearby?${qs.toString()}`);
  },

  async estimatePricing(params: {
    pickupLocation: Coordinate;
    dropoffLocation: Coordinate;
    vehicleClass: VehicleClass;
  }): Promise<PricingEstimate> {
    return requestJson<PricingEstimate>('/api/v1/pricing/estimate', {
      method: 'POST',
      body: JSON.stringify({
        pickupLat: params.pickupLocation.lat,
        pickupLng: params.pickupLocation.lng,
        destLat: params.dropoffLocation.lat,
        destLng: params.dropoffLocation.lng,
        vehicleClass: params.vehicleClass,
      }),
    });
  },

  async requestRide(payload: {
    pickupAddress: string;
    pickupLocation: Coordinate;
    dropoffAddress: string;
    dropoffLocation: Coordinate;
    vehicleClass: VehicleClass;
  }): Promise<Ride> {
    return requestJson<Ride>('/api/v1/rides/request', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getRide(rideId: string): Promise<Ride> {
    return requestJson<Ride>(`/api/v1/rides/${rideId}`);
  },

  async cancelRide(rideId: string): Promise<Ride> {
    return requestJson<Ride>(`/api/v1/rides/${rideId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ cancelledBy: 'RIDER', reason: 'Cancelled from rider mobile app' }),
    });
  },
};
