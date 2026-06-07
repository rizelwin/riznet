'use client';

import { Inter } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/react';
import { useEffect } from 'react';

import BusinessSchema from '@/components/schema/BusinessSchema';
import SubscribeContent from './SubscribeContent';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' });

const BASE_URL = 'https://riznetofficial.com';

export default function SubscribePage() {
  useEffect(() => {
    document.body.classList.add(inter.variable);
    return () => {
      document.body.classList.remove(inter.variable);
    };
  }, []);

  const webpageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${BASE_URL}/subscribe#webpage`,
    name: 'Subscribe | RizelWinhaner – Full-Stack Developer & Cybersecurity',
    description:
      'Join my technical network for insights on secure web development, ethical hacking, and modern software engineering.',
    url: `${BASE_URL}/subscribe`,
    publisher: {
      '@type': 'Organization',
      name: 'Riz.Net Official',
      url: BASE_URL,
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: BASE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Subscribe',
          item: `${BASE_URL}/subscribe`,
        },
      ],
    },
  };

  return (
    <>
      <BusinessSchema/>

      <Script
        id="subscribe-page-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webpageSchema),
        }}
      />

      <div className={inter.variable}>
        <SubscribeContent/>
      </div>

      <Analytics/>
    </>
  );
}