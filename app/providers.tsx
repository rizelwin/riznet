// app/providers.tsx ✅ HARUS PAKAI "use client"
'use client';

import { useEffect } from 'react';
import { enableAutoFetchCache } from '@/lib/client-cache/auto-fetch';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    enableAutoFetchCache();
  }, []);

  return <>{children}</>;
}