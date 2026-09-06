'use client';

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

type AdFormat = 'display' | 'in-article' | 'in-feed' | 'multiplex';

interface AdUnitProps {
  adSlot: string;
  format: AdFormat;
  className?: string;
}

export default function AdUnit({ adSlot, format, className = '' }: AdUnitProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    try {
      const consentStr = localStorage.getItem('riznet_consent_v1');
      if (consentStr) {
        const consent = JSON.parse(consentStr);
        if (consent?.marketing === true) {
          setHasConsent(true);
        }
      }
    } catch (e) {
      console.warn('[AdUnit] Failed to parse consent:', e);
    }
  }, []);

  useEffect(() => {
    if (!isMounted || !hasConsent || typeof window === 'undefined') return;

    try {
      if (window.adsbygoogle) {
        window.adsbygoogle.push({});
      }
    } catch (error) {
      console.error('AdSense initialization failed:', error);
    }
  }, [isMounted, hasConsent, adSlot]);

  if (!isMounted) {
    return <div className={`w-full bg-transparent animate-pulse rounded ${getPlaceholderHeight(format)} ${className}`} aria-hidden="true" />;
  }

  if (!hasConsent) {
    return null;
  }

  const formatAttributes = {
    display: { 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' },
    'in-article': { 'data-ad-format': 'fluid', 'data-ad-layout': 'in-article' },
    'in-feed': { 'data-ad-format': 'fluid', 'data-ad-layout-key': '-4j+cv+1j-g6+mf' },
    multiplex: { 'data-ad-format': 'autorelaxed' }
  };

  return (
    <div className={`w-full flex justify-center overflow-hidden ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-6350201971499074"
        data-ad-slot={adSlot}
        {...formatAttributes[format]}
      />
    </div>
  );
}

function getPlaceholderHeight(format: AdFormat): string {
  switch (format) {
    case 'in-article':
      return 'h-64';
    case 'in-feed':
      return 'h-48';
    case 'multiplex':
      return 'h-96';
    default:
      return 'h-24';
  }
}