'use client';

import { useEffect, useState } from 'react';
import { showBannerAd, hideBannerAd, removeBannerAd } from '@/lib/admob';

export default function AdMobBanner() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Capacitor' in window) {
      showBannerAd();
    }

    return () => {
      if (typeof window !== 'undefined' && 'Capacitor' in window) {
        removeBannerAd();
      }
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-lg border-t border-white/10">
      <div className="h-[50px] flex items-center justify-center">
        <div id="admob-banner-container" className="w-full h-full" />
      </div>
    </div>
  );
}