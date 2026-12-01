'use client';

import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 10_000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const hydrateAuth = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    void hydrateAuth();
  }, [hydrateAuth]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
