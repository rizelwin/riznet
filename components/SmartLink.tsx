// components/SmartLink.tsx
'use client';

import Link from 'next/link';
import { getSmartlinkUrl } from '@/lib/ads-config';

interface SmartLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export default function SmartLink({
  href,
  children,
  className = '',
  target = '_blank',
  rel = 'noopener noreferrer',
  onClick,
}: SmartLinkProps) {
  const smartlinkUrl = getSmartlinkUrl(href);

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) onClick();
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'smartlink_click', {
        event_category: 'engagement',
        event_label: href,
      });
    }
  };

  return (
    <Link
      href={smartlinkUrl}
      target={target}
      rel={rel}
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}