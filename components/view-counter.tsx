// components/view-counter.tsx
'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { incrementView } from '@/lib/api/views';

const DISABLED_PATHS = [
  '/login',
  '/register',
  '/dashboard',
  '/auth',
  '/callback',
  '/api',
  '/offline',
  '/not-found',
  '/terms',
  '/privacy',
  '/cookie',
  '/disclaimer',
];

export interface ViewCounterProps {
  slug?: string;
}

export function ViewCounter({ slug }: ViewCounterProps = {}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    if (navigator.userAgent.toLowerCase().includes('bot')) return;
    
    if (DISABLED_PATHS.some((p) => pathname.startsWith(p))) return;

    const viewId = slug 
      ? slug
      : pathname === '/' 
        ? 'homepage' 
        : pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-').toLowerCase() || 'default';

    const storageKey = `viewed-${viewId}`;
    const lastViewed = localStorage.getItem(storageKey);
    const now = Date.now();

    if (lastViewed && now - parseInt(lastViewed, 10) < 24 * 60 * 60 * 1000) {
      return;
    }


    incrementView(viewId).catch((err) => {
      console.warn('Failed to record view', err);
    });

    localStorage.setItem(storageKey, String(now));
  }, [pathname, searchParams, slug]);

  return null;
}