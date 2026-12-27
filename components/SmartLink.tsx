// components/SmartLink.tsx
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ADSTERRA_CONFIG, getSmartlinkUrl } from '@/lib/ads-config';

interface SmartLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  disabled?: boolean;
}

export default function SmartLink({
  href,
  children,
  className = '',
  target = '_blank',
  rel = 'noopener noreferrer sponsored',
  onClick,
  disabled = false,
}: SmartLinkProps) {
  const pathname = usePathname();

  const finalHref = useMemo(() => {
    if (disabled) return href;

    const hasThrottle = typeof document !== 'undefined' && 
      document.cookie.includes(`${ADSTERRA_CONFIG.SESSION_THROTTLE_COOKIE}=true`);

    if (hasThrottle) return href;

    const smartUrl = getSmartlinkUrl(href, pathname);
    
    if (smartUrl !== href && typeof document !== 'undefined') {
      const expiry = new Date(Date.now() + ADSTERRA_CONFIG.THROTTLE_EXPIRY_HOURS * 3600000).toUTCString();
      document.cookie = `${ADSTERRA_CONFIG.SESSION_THROTTLE_COOKIE}=true; expires=${expiry}; path=/`;
    }

    return smartUrl;
  }, [href, pathname, disabled]);

  const isSmartLink = finalHref === ADSTERRA_CONFIG.SMARTLINK_URL;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);

    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'smartlink_click', {
        event_category: 'engagement',
        event_label: href,
      });
    }
  };

  return (
    <Link
      href={finalHref}
      target={isSmartLink ? '_blank' : target}
      rel={isSmartLink ? 'noopener noreferrer sponsored' : rel}
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}