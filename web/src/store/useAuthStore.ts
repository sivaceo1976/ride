import { create } from 'zustand';
import { ApiError, apiClient, AUTH_TOKEN_STORAGE_KEY } from '@/lib/api-client';
import { AuthUser } from '@/lib/schemas';
import { DEFAULT_RIDER_ID, useRiderStore } from './useRiderStore';

const AUTH_USER_STORAGE_KEY = 'veloce_auth_user';

interface AuthStoreState {
  token: string | null;
  user: AuthUser | null;
  isHydrated: boolean;

  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  token: null,
  user: null,
  isHydrated: false,

  setAuth: (token, user) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
        window.localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(user));
      } catch {
        // Ignore storage quota errors
      }
    }
    if (user.role === 'RIDER') {
      useRiderStore.getState().setRiderId(user.id);
    }
    set({ token, user, isHydrated: true });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
        window.localStorage.removeItem(AUTH_USER_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    useRiderStore.getState().setRiderId(DEFAULT_RIDER_ID);
    set({ token: null, user: null, isHydrated: true });
  },

  hydrate: async () => {
    if (typeof window === 'undefined') {
      set({ isHydrated: true });
      return;
    }

    const storedToken = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
    const storedUserRaw = window.localStorage.getItem(AUTH_USER_STORAGE_KEY);

    if (!storedToken) {
      set({ token: null, user: null, isHydrated: true });
      return;
    }

    try {
      const { user } = await apiClient.getMe(storedToken);
      get().setAuth(storedToken, user);
    } catch (err: unknown) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 404)) {
        get().logout();
        return;
      }

      // If backend is temporarily unreachable, fall back to cached user if valid
      if (storedUserRaw) {
        try {
          const parsedUser = JSON.parse(storedUserRaw) as AuthUser;
          if (parsedUser.role === 'RIDER') {
            useRiderStore.getState().setRiderId(parsedUser.id);
          }
          set({ token: storedToken, user: parsedUser, isHydrated: true });
          return;
        } catch {
          // Malformed cache
        }
      }
      get().logout();
    }
  },
}));
