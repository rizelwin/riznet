'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

const DISABLED_PATHS = [
  '/login',
  '/register',
  '/dashboard',
  '/auth',
  '/callback',
  '/api',
  '/offline',
  '/not-found',
  '/legal/terms',
  '/legal/privacy',
  '/legal/cookie',
  '/legal/disclaimer',
];

export interface ViewCounterProps {
  slug?: string;
}

export function ViewCounter({ slug }: ViewCounterProps = {}) {
  const pathname = usePathname();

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

    const incrementView = async () => {
      try {
        const supabase = createClient();
        
        if (slug) {
          const { data: article } = await supabase
            .from('articles')
            .select('views')
            .eq('slug', slug)
            .single();

          if (article) {
            await supabase
              .from('articles')
              .update({ views: (article.views || 0) + 1 })
              .eq('slug', slug);
          }
        } else {
       await supabase.rpc('increment_page_view', { page_path: viewId });
        }
      } catch (error) {
        console.warn('Failed to record view:', error);
      }
    };

    incrementView();
    localStorage.setItem(storageKey, String(now));
  }, [pathname, slug]);

  return null;
}