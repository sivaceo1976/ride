import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from './config';
import { ActiveRide, AuthResponse, AuthUser, OtpRequestResponse, VehicleClass } from './types';

export const DRIVER_TOKEN_KEY = 'veloce_driver_token';
export const DRIVER_USER_KEY = 'veloce_driver_user';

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
  const token = await AsyncStorage.getItem(DRIVER_TOKEN_KEY).catch(() => null);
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

export const driverApi = {
  async requestOtp(phone: string): Promise<OtpRequestResponse> {
    return requestJson<OtpRequestResponse>('/api/v1/auth/otp/request', {
      method: 'POST',
      body: JSON.stringify({ phone, role: 'DRIVER' }),
    });
  },

  async verifyOtp(payload: {
    phone: string;
    otp: string;
    name?: string;
    vehicleClass?: VehicleClass;
    vehicleNumber?: string;
    vehiclePhoto?: string;
  }): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/api/v1/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'DRIVER',
      }),
    });
  },

  async registerDriver(payload: {
    name: string;
    phone: string;
    email?: string;
    password?: string;
    vehicleClass: VehicleClass;
    vehicleNumber: string;
    vehiclePhoto?: string;
  }): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'DRIVER',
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

  async setDutyStatus(payload: {
    driverId: string;
    status: 'ONLINE' | 'OFFLINE';
    vehicleClass?: VehicleClass;
    lat?: number;
    lng?: number;
    bearing?: number;
    speed?: number;
  }): Promise<{ driverId: string; status: 'ONLINE' | 'OFFLINE' }> {
    return requestJson<{ driverId: string; status: 'ONLINE' | 'OFFLINE' }>('/api/v1/driver/duty', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async acceptRide(rideId: string, driverId: string): Promise<ActiveRide> {
    return requestJson<ActiveRide>(`/api/v1/rides/${rideId}/accept`, {
      method: 'POST',
      body: JSON.stringify({ driverId }),
    });
  },

  async rejectRide(rideId: string, driverId: string): Promise<{ success: boolean }> {
    return requestJson<{ success: boolean }>(`/api/v1/rides/${rideId}/reject`, {
      method: 'POST',
      body: JSON.stringify({ driverId }),
    });
  },

  async arriveAtPickup(rideId: string, driverId: string): Promise<ActiveRide> {
    return requestJson<ActiveRide>(`/api/v1/rides/${rideId}/arrived`, {
      method: 'POST',
      body: JSON.stringify({ driverId }),
    });
  },

  async startTrip(rideId: string, driverId: string, otp: string): Promise<ActiveRide> {
    return requestJson<ActiveRide>(`/api/v1/rides/${rideId}/start`, {
      method: 'POST',
      body: JSON.stringify({ driverId, otp }),
    });
  },

  async completeTrip(rideId: string, driverId: string): Promise<ActiveRide> {
    return requestJson<ActiveRide>(`/api/v1/rides/${rideId}/complete`, {
      method: 'POST',
      body: JSON.stringify({ driverId }),
    });
  },
};
