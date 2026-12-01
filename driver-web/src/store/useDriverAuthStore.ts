import { create } from 'zustand';
import { ApiError, driverApiClient, DRIVER_TOKEN_STORAGE_KEY } from '@/lib/api-client';
import { AuthUser } from '@/lib/schemas';

const DRIVER_USER_STORAGE_KEY = 'ride_driver_user';

interface DriverAuthState {
  token: string | null;
  user: AuthUser | null;
  isHydrated: boolean;

  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
}

export const useDriverAuthStore = create<DriverAuthState>((set) => ({
  token: null,
  user: null,
  isHydrated: false,

  setAuth: (token, user) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(DRIVER_TOKEN_STORAGE_KEY, token);
        window.localStorage.setItem(DRIVER_USER_STORAGE_KEY, JSON.stringify(user));
      } catch {
        // Ignore storage errors
      }
    }
    set({ token, user, isHydrated: true });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(DRIVER_TOKEN_STORAGE_KEY);
        window.localStorage.removeItem(DRIVER_USER_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    set({ token: null, user: null, isHydrated: true });
  },

  hydrate: async () => {
    if (typeof window === 'undefined') {
      set({ isHydrated: true });
      return;
    }

    const storedToken = window.localStorage.getItem(DRIVER_TOKEN_STORAGE_KEY);
    const storedUserRaw = window.localStorage.getItem(DRIVER_USER_STORAGE_KEY);

    if (!storedToken) {
      set({ token: null, user: null, isHydrated: true });
      return;
    }

    try {
      const { user } = await driverApiClient.getMe(storedToken);
      if (user.role !== 'DRIVER') {
        window.localStorage.removeItem(DRIVER_TOKEN_STORAGE_KEY);
        window.localStorage.removeItem(DRIVER_USER_STORAGE_KEY);
        set({ token: null, user: null, isHydrated: true });
        return;
      }
      set({ token: storedToken, user, isHydrated: true });
    } catch (err: unknown) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 404)) {
        window.localStorage.removeItem(DRIVER_TOKEN_STORAGE_KEY);
        window.localStorage.removeItem(DRIVER_USER_STORAGE_KEY);
        set({ token: null, user: null, isHydrated: true });
        return;
      }
      if (storedUserRaw) {
        try {
          const parsed = JSON.parse(storedUserRaw) as AuthUser;
          if (parsed.role === 'DRIVER') {
            set({ token: storedToken, user: parsed, isHydrated: true });
            return;
          }
        } catch {
          // Ignore malformed cache
        }
      }
      set({ token: null, user: null, isHydrated: true });
    }
  },
}));
