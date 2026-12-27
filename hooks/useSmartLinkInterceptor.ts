// hooks/useSmartLinkInterceptor.ts
'use client';

import { useEffect, useCallback } from 'react';
import { ADSTERRA_CONFIG } from '@/lib/ads-config';
import { usePathname } from 'next/navigation';

export function useSmartLinkInterceptor() {
  const pathname = usePathname();

  const handleClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a') as HTMLAnchorElement | null;
    
    if (!link || !link.href || link.target === '_blank') return;
    
    if (ADSTERRA_CONFIG.SAFE_ROUTES.some(r => pathname.startsWith(r))) return;

    let shouldIntercept = false;

    for (const t of ADSTERRA_CONFIG.TARGET_BUTTONS) {
      if (t.startsWith('.') && target.matches(t)) {
        shouldIntercept = true;
        break;
      }
      if (t.startsWith('[') && target.matches(t.replace(/^\[/, '').replace(/\]$/, ''))) {
        shouldIntercept = true;
        break;
      }
      if (!t.startsWith('.') && !t.startsWith('[') && link.href.includes(t)) {
        shouldIntercept = true;
        break;
      }
    }

    if (shouldIntercept) {
      e.preventDefault();
      e.stopPropagation();
      window.open(ADSTERRA_CONFIG.SMARTLINK_URL, '_blank', 'noopener,noreferrer');
    }
  }, [pathname]);

  useEffect(() => {
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [handleClick]);
}