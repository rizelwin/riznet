'use client';

import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { initializeAdMob, showBannerAd, removeBannerAd } from '@/lib/admob';

export default function AdMobLoader() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkPlatform = () => {
      if (typeof window !== 'undefined' && Capacitor.isNativePlatform()) {
        setIsMobile(true);
        return true;
      }
      return false;
    };

    const init = async () => {
      if (checkPlatform() && !isInitialized) {
        await initializeAdMob();
        setIsInitialized(true);
        
        setTimeout(async () => {
          await showBannerAd();
        }, 2000);
      }
    };

    init();

    return () => {
      if (isMobile && isInitialized) {
        removeBannerAd();
      }
    };
  }, [isInitialized, isMobile]);

  return null;
}