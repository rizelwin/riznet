import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { SpeedInsights } from "@vercel/speed-insights/next";

import SchemaGate from '@/components/schema/SchemaGate';
import BusinessSchema from '@/components/schema/BusinessSchema';
import LocalSchema from '@/components/schema/LocalSchema';
import GlobalSchema from '@/components/schema/GlobalSchema';

import { NotificationProvider } from '@/app/providers/NotificationProvider';
import { AuthProvider } from '@/app/providers/AuthProvider';
import FloatingAIButton from '@/components/FloatingAIButton';
import PageFeedback from '@/components/feedback/PageFeedback';
import AdMobLoader from '@/components/AdMobLoader';
import CapacitorHandler from '@/components/CapacitorHandler';

const geistSans = localFont({
  src: [
    {
      path: '../public/fonts/Geist/webfonts/Geist-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/Geist/webfonts/Geist-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/Geist/webfonts/Geist-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/Geist/webfonts/Geist-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
  preload: true,
  variable: '--font-geist-sans',
  fallback: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
});

const geistMono = localFont({
  src: [
    {
      path: '../public/fonts/GeistMono/webfonts/GeistMono-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/GeistMono/webfonts/GeistMono-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/GeistMono/webfonts/GeistMono-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
  preload: true,
  variable: '--font-geist-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
});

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
  authors: [{ name: 'Rizelwinhaner', url: BASE_URL }],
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
    site: 'https://riznetofficial.com/',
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
    'google-adsense-account': 'ca-pub-3718715222356798',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id-ID" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var isDark = theme === 'dark' || (!theme && prefersDark);
                  if (isDark) {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        
        <link rel="preconnect" href="https://cmp.gatekeeperconsent.com"/>
        <link rel="preconnect" href="https://the.gatekeeperconsent.com"/>
        <link rel="preconnect" href="https://www.ezojs.com"/>
        <link rel="preconnect" href="https://ezoicanalytics.com"/>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com"/>
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com"/>
      </head>
      
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <NotificationProvider>
              <SchemaGate>
                <BusinessSchema/>
                <LocalSchema/>
                <GlobalSchema/>
              </SchemaGate>

              {children}
              
              <PageFeedback/>
              <AdMobLoader/>
              <FloatingAIButton/>
              
              <CapacitorHandler/>
            </NotificationProvider>
          </AuthProvider>
        </ThemeProvider>

        <Analytics/>
        <GoogleAnalytics gaId="G-GBRXF8RFCJ"/>
        <SpeedInsights/>

        <Script
          id="gatekeeper-cmp-1"
          src="https://cmp.gatekeeperconsent.com/min.js"
          strategy="beforeInteractive"
          data-cfasync="false"
        />
        <Script
          id="gatekeeper-cmp-2"
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          strategy="beforeInteractive"
          data-cfasync="false"
        />

        <Script
          id="ezoic-standalone"
          src="//www.ezojs.com/ezoic/sa.min.js"
          strategy="lazyOnload"
        />
        <Script
          id="ezoic-init"
          strategy="lazyOnload"
        >
          {`
            window.ezstandalone = window.ezstandalone || {};
            ezstandalone.cmd = ezstandalone.cmd || [];
          `}
        </Script>
        <Script
          id="ezoic-analytics"
          src="//ezoicanalytics.com/analytics.js"
          strategy="lazyOnload"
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