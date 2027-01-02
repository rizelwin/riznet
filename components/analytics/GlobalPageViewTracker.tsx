
'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { recordPageView } from '@/lib/actions/visitor-actions';

export default function GlobalPageViewTracker() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastPath.current === pathname) {
      return;
    }

    lastPath.current = pathname;

    void recordPageView({
      pagePath: pathname,
    }).then((result) => {
      if (!result.success) {
        console.warn('[RizNet Tracking]', result.message);
      }
    }).catch((error) => {
      console.error('[RizNet Tracking] Request failed:', error);
    });
  }, [pathname]);

  return null;
}
