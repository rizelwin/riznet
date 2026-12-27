import { Metadata } from 'next';
import { StatusClient } from './status-client';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'System Status — Riz.Net Official',
  description: 'Real-time operational status, uptime history, and incident reports for all RizNet services and infrastructure.',
  keywords: 'system status, uptime, server status, api status, incident report, riz.net',
  robots: { index: true, follow: true },
  alternates: { canonical: `${BASE_URL}/status` },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'System Status • Riz.Net Official',
    description: 'Real-time operational status and uptime history.',
    images: [{ url: `${BASE_URL}/og.jpg`, width: 1200, height: 630, alt: 'Riz.Net Status' }],
    url: `${BASE_URL}/status`,
  },
};

export default function StatusPage() {
  return <StatusClient />;
}