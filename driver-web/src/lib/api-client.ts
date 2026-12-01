import {
  ActiveRide,
  AuthResponse,
  AuthResponseSchema,
  AuthUser,
  AuthUserSchema,
  LoginDto,
  RegisterDriverDto,
} from './schemas';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export const DRIVER_TOKEN_STORAGE_KEY = 'ride_driver_token';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(DRIVER_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getStoredToken();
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

export const driverApiClient = {
  async registerDriver(payload: RegisterDriverDto): Promise<AuthResponse> {
    const raw = await requestJson<unknown>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...payload,
        role: 'DRIVER',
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
