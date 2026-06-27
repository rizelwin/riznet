'use client';

import { useEffect, useState } from 'react';

type AdFormat = 
  | "horizontal" 
  | "vertical" 
  | "rectangle" 
  | "auto" 
  | "fluid" 
  | "responsive"
  | "multiplex"
  | "in-feed"
  | "in-article"
  | "display";

interface AdSlotProps {
  adSlot: string;
  format?: AdFormat;
  className?: string;
  style?: React.CSSProperties;
}

interface SubscriptionStatus {
  plan: "free" | "pro" | "enterprise";
  is_ad_free: boolean;
  days_remaining: number | null;
}

export function AdSlot({ adSlot, format = "auto", className = "", style = {} }: AdSlotProps) {
  const [shouldRender, setShouldRender] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSubscription() {
      try {
        const res = await fetch("/api/settings/verify-subscription");
        if (res.ok) {
          const data = await res.json();
          setSubscriptionStatus(data);
        } else {
          setSubscriptionStatus({
            plan: "free",
            is_ad_free: false,
            days_remaining: null,
          });
        }
      } catch (error) {
        console.error("[AdSlot] Failed to check subscription:", error);
        setSubscriptionStatus({
          plan: "free",
          is_ad_free: false,
          days_remaining: null,
        });
      } finally {
        setLoading(false);
      }
    }
    checkSubscription();
  }, []);

  useEffect(() => {
    if (loading || !subscriptionStatus) return;

    if (subscriptionStatus.is_ad_free) {
      console.debug('[AdSlot] User is ad-free (plan:', subscriptionStatus.plan + ')');
      setShouldRender(false);
      return;
    }

    if (typeof window === 'undefined') return;

    const isLocalhost = 
      window.location.hostname === 'localhost' || 
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.startsWith('192.168.') ||
      window.location.hostname.startsWith('10.') ||
      window.location.hostname.startsWith('172.');

    const isProduction = process.env.NODE_ENV === 'production';

    if (!isProduction || isLocalhost) {
      console.debug('[AdSlot] Disabled on localhost or dev environment');
      return;
    }

    try {
      const consentStr = localStorage.getItem('riznet_cookie_consent');
      if (consentStr) {
        const consent = JSON.parse(consentStr);
        if (consent?.advertising !== true) {
          console.debug('[AdSlot] Advertising cookies not accepted');
          return;
        }
      } else {
        return;
      }
    } catch (e) {
      console.warn('[AdSlot] Failed to parse consent:', e);
      return;
    }

    setShouldRender(true);
  }, [loading, subscriptionStatus]);

  useEffect(() => {
    if (!shouldRender) return;

    try {
      const timeout = setTimeout(() => {
        if (window.adsbygoogle) {
          window.adsbygoogle.push({});
        } else {
          console.warn('[AdSlot] adsbygoogle not available yet');
        }
      }, 100);

      return () => clearTimeout(timeout);
    } catch (e) {
      console.warn('[AdSlot] Failed to push ad:', e);
    }
  }, [shouldRender]);

  if (loading) {
    return (
      <div 
        className={`bg-zinc-100 dark:bg-zinc-900/30 animate-pulse rounded-lg border border-zinc-200 dark:border-zinc-800 ${getPlaceholderSize(format)} ${className}`}
        style={style}
        aria-hidden="true"
      />
    );
  }

  if (subscriptionStatus?.is_ad_free) {
    return null;
  }

  if (!shouldRender) {
    return (
      <div 
        className={`${getPlaceholderSize(format)} ${className}`}
        style={style}
        aria-hidden="true"
      />
    );
  }

  const getAdAttributes = () => {
    switch (format) {
      case "multiplex":
        return {
          "data-ad-format": "autorelaxed",
          "data-ad-layout-key": undefined,
          "data-ad-layout": undefined,
          "data-full-width-responsive": undefined,
        };
      case "in-feed":
        return {
          "data-ad-format": "fluid",
          "data-ad-layout-key": "-4j+cv+1j-g6+mf",
          "data-ad-layout": undefined,
          "data-full-width-responsive": undefined,
        };
      case "in-article":
        return {
          "data-ad-format": "fluid",
          "data-ad-layout": "in-article",
          "data-ad-layout-key": undefined,
          "data-full-width-responsive": undefined,
        };
      case "display":
        return {
          "data-ad-format": "auto",
          "data-ad-layout-key": undefined,
          "data-ad-layout": undefined,
          "data-full-width-responsive": "true",
        };
      default:
        return {
          "data-ad-format": format === "responsive" ? "auto" : format,
          "data-ad-layout-key": undefined,
          "data-ad-layout": undefined,
          "data-full-width-responsive": format === "responsive" ? "true" : undefined,
        };
    }
  };

  const attrs = getAdAttributes();

  return (
    <div className={`adsbygoogle-wrapper ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={{
          display: "block",
          textAlign: format === "in-article" ? "center" : "left",
          ...style,
        }}
        data-ad-client="ca-pub-3718715222356798"
        data-ad-slot={adSlot}
        {...attrs}
      />
    </div>
  );
}

function getPlaceholderSize(format: AdFormat): string {
  switch (format) {
    case "horizontal":
      return "w-full h-24";
    case "vertical":
      return "w-full h-64 max-w-[160px]";
    case "rectangle":
      return "w-full h-64 max-w-[336px]";
    case "fluid":
    case "in-feed":
    case "in-article":
      return "w-full min-h-[120px]";
    case "multiplex":
      return "w-full min-h-[200px]";
    case "responsive":
    case "auto":
    case "display":
    default:
      return "w-full min-h-[100px]";
  }
}