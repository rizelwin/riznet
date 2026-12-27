'use client';

import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { showBannerAd, hideBannerAd, showInterstitialAd } from '@/lib/admob';

/**

 */
export default function AdMobBannerPlacement({
  showInterstitial = false,
  interstitialFrequency = 5,
}: {
  showInterstitial?: boolean;
  interstitialFrequency?: number;
}) {
  const [pageLoadCount, setPageLoadCount] = useState(0);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const showBanner = async () => {
      await showBannerAd();
    };

    const checkInterstitial = async () => {
      if (!showInterstitial) return;
      
      const count = parseInt(localStorage.getItem('admob_page_count') || '0');
      const newCount = count + 1;
      localStorage.setItem('admob_page_count', newCount.toString());
      
      if (newCount % interstitialFrequency === 0) {
        setTimeout(async () => {
          await showInterstitialAd();
        }, 1500);
      }
    };

    showBanner();
    checkInterstitial();

    return () => {
      hideBannerAd();
    };
  }, [showInterstitial, interstitialFrequency]);

  return null;
}