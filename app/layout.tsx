import './globals.css';
import { ThemeProvider } from 'next-themes';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@next/third-parties/google';

import SchemaGate from '@/components/schema/SchemaGate';
import BusinessSchema from '@/components/schema/BusinessSchema';
import LocalSchema from '@/components/schema/LocalSchema';
import GlobalSchema from '@/components/schema/GlobalSchema';

import { NotificationProvider } from '@/app/providers/NotificationProvider';
import FloatingAIButton from '@/components/FloatingAIButton';

const inter = Inter({ subsets: ['latin', 'latin-ext'] });

const BASE_URL = 'https://riznetofficial.com/';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: BASE_URL,
  },
  title: {
    default: 'Electronics Repair in Jakarta | Riz.Net Official',
    template: '%s | Riz.Net',
  },
  description:
    'Professional smartphone, laptop & PC repair in Jakarta. 2-month warranty, free diagnostics, 24/7 WhatsApp support. ATEI-certified technician.',
  keywords: [
    'phone repair jakarta',
    'laptop repair jakarta',
    'pc repair jakarta',
    'certified technician indonesia',
    '2-month warranty',
    'hardware repair jakarta pusat',
    'data backup service',
    'on-site tech support depok',
    'motherboard repair',
    'ssd upgrade jakarta',
    'wifi troubleshooting',
    'windows network reset',
    'RizelWinhaner',
    'Riz.Net Official',
    'electronics technician jakarta',
  ],
  authors: [{ name: 'RizelWinhaner', url: BASE_URL }],
  creator: 'RizelWinhaner',
  publisher: 'CV Rizelwinhaner Teknologi',
  generator: 'Next.js 16',
  applicationName: 'Riz.Net',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    title: 'Riz.Net — Professional Electronics Repair in Jakarta',
    description:
      'ATEI-certified technician offering phone, laptop & PC repair with 2-month warranty, free diagnostics, and 24/7 WhatsApp support.',
    siteName: 'Riz.Net Official',
    url: BASE_URL,
    images: [
      {
        url: `${BASE_URL}og/homepage-og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official — Electronics Repair Service in Jakarta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Riz.Net Official',
    description: 'Professional Electronics Repair in Jakarta',
    images: [`${BASE_URL}og/homepage-og.jpg`],
  },
  verification: {
    google: 'google08c218f935da0411.html',
    other: {
      'msvalidate.01': 'D26718D4023A318498ED18A41D34A310',
    },
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#1d4ed8',
      },
    ],
  },
  manifest: '/manifest.json',
  other: {
    'fluid-icon': '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id-ID" suppressHydrationWarning>
      <body
        className={`${inter.className} font-sans antialiased min-h-screen flex flex-col`}
      >
        <SchemaGate>
          <BusinessSchema/>
          <LocalSchema/>
          <GlobalSchema/>
        </SchemaGate>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <NotificationProvider>
            {children}
          </NotificationProvider>
          <FloatingAIButton/>
        </ThemeProvider>

        <Analytics/>

        <GoogleAnalytics gaId="G-GBRXF8RFCJ"/>

        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3718715222356798"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <Script id="register-sw" strategy="afterInteractive">
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                  .then((reg) => console.log('SW registered:', reg.scope))
                  .catch((err) => console.warn('SW registration failed:', err));
              });
            }
          `}
        </Script>
      </body>
    </html>
  );
}