import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ApiError, DRIVER_TOKEN_KEY, DRIVER_USER_KEY, driverApi } from '../lib/api';
import { AuthUser } from '../lib/types';

interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  isHydrated: boolean;
  setAuth: (token: string, user: AuthUser) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  const setAuth = useCallback(async (nextToken: string, nextUser: AuthUser) => {
    await AsyncStorage.setItem(DRIVER_TOKEN_KEY, nextToken);
    await AsyncStorage.setItem(DRIVER_USER_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
    setIsHydrated(true);
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.multiRemove([DRIVER_TOKEN_KEY, DRIVER_USER_KEY]);
    setToken(null);
    setUser(null);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const storedToken = await AsyncStorage.getItem(DRIVER_TOKEN_KEY);
        const storedUserRaw = await AsyncStorage.getItem(DRIVER_USER_KEY);
        if (!storedToken) {
          if (mounted) setIsHydrated(true);
          return;
        }

        try {
          const { user: freshUser } = await driverApi.getMe(storedToken);
          if (freshUser.role !== 'DRIVER') {
            await logout();
            return;
          }
          if (mounted) {
            await setAuth(storedToken, freshUser);
          }
        } catch (err) {
          if (err instanceof ApiError && (err.status === 401 || err.status === 404)) {
            await logout();
            return;
          }
          if (storedUserRaw && mounted) {
            const parsed = JSON.parse(storedUserRaw) as AuthUser;
            if (parsed.role === 'DRIVER') {
              setToken(storedToken);
              setUser(parsed);
            }
          }
        }
      } finally {
        if (mounted) setIsHydrated(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [logout, setAuth]);

  return (
    <AuthContext.Provider value={{ token, user, isHydrated, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
