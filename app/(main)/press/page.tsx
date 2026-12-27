
import type { Metadata } from 'next';
import { PressClient } from './press-client';

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Press & Media — Riz.Net Official Newsroom',
  description:
    'Official press releases, media assets, brand guidelines, and company news for CV Rizelwinhaner Teknologi.',
  keywords: [
    'press release',
    'media kit',
    'brand assets',
    'riz.net news',
    'company updates',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${BASE_URL}/press`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Press & Media • Riz.Net Official',
    description: 'Official press releases and media resources.',
    images: [
      {
        url: `${BASE_URL}/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Press',
      },
    ],
    url: `${BASE_URL}/press`,
  },
};

export default function PressPage() {
  return <PressClient />;
}
