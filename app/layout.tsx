import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import localFont from 'next/font/local';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { SpeedInsights } from "@vercel/speed-insights/next";

import SchemaGate from '@/components/schema/SchemaGate';
import BusinessSchema from '@/components/schema/BusinessSchema';
import LocalSchema from '@/components/schema/LocalSchema';
import GlobalSchema from '@/components/schema/GlobalSchema';

import { NotificationProvider } from '@/providers/NotificationProvider';
import { AuthProvider } from '@/providers/AuthProvider';
import { FloatingNotifications } from '@/components/floating-notifications';

import FloatingAIButton from '@/components/FloatingAIButton';
import PageFeedback from '@/components/feedback/PageFeedback';
import AdMobLoader from '@/components/AdMobLoader';
import CapacitorHandler from '@/components/CapacitorHandler';
import { ClientPermissionsWrapper } from './ClientPermissionsWrapper';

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

const BASE_URL = 'https://riznetofficial.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: BASE_URL,
    languages: {
      'id-ID': `${BASE_URL}/id`,
      'en-US': BASE_URL,
    },
  },
  title: {
    default: 'Riz.Net — Professional Electronics Repair & Full-Stack Web Development',
    template: '%s | Riz.Net Official',
  },
  description:
    'Enterprise-grade web development (Next.js, TypeScript, React) and professional electronics repair services. ATEI-certified technician serving 5000+ clients globally. 2-month warranty, free diagnostics, 24/7 support.',
  keywords: [
    'phone repair jakarta',
    'laptop repair jakarta',
    'pc repair jakarta',
    'smartphone repair service',
    'motherboard repair',
    'ssd upgrade jakarta',
    'data recovery service',
    'electronics technician jakarta',
    'certified technician indonesia',
    '2-month warranty repair',
    'hardware repair jakarta pusat',
    'on-site tech support depok',
    'web development indonesia',
    'full-stack developer',
    'next.js developer',
    'react developer indonesia',
    'typescript expert',
    'supabase developer',
    'enterprise web development',
    'custom web application',
    'saas development',
    'api development',
    'cloud infrastructure',
    'devops services',
    'RizelWinhaner',
    'Riz.Net Official',
    'CV Rizelwinhaner Teknologi',
    'cybersecurity services',
    'ai integration',
    'tech consultation',
    'it support jakarta',
  ],
  authors: [{ name: 'Rizelwinhaner', url: BASE_URL }],
  creator: 'RizelWinhaner',
  publisher: 'CV Rizelwinhaner Teknologi',
  generator: 'Next.js 16.1.2',
  applicationName: 'RizNet Official',
  category: 'technology',
  classification: 'Professional Services - Electronics Repair & Web Development',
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
    alternateLocale: ['en_US'],
    siteName: 'Riz.Net Official',
    title: 'Riz.Net — Professional Electronics Repair & Full-Stack Web Development',
    description:
      'Enterprise-grade web development and certified electronics repair services. Trusted by 5000+ clients globally. Next.js, TypeScript, React expert with 2-month hardware warranty.',
    url: BASE_URL,
    images: [
      {
        url: `${BASE_URL}/og.webp`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official — Electronics Repair & Web Development Services',
        type: 'image/webp',
      },
      {
        url: `${BASE_URL}/og/default.webp`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Logo',
        type: 'image/webp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Riz.Net — Professional Repair & Web Development',
    description: 'Enterprise web dev & certified electronics repair. 5000+ clients globally. 2-month warranty.',
    images: [`${BASE_URL}/og.webp`],
  },
  verification: {
    google: 'google08c218f935da0411',
    yandex: '',
    other: {
      'msvalidate.01': 'D26718D4023A318498ED18A41D34A310',
    },
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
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
        url: '/icon-512x512-maskable.webp',
        color: '#1d4ed8',
      },
    ],
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Riz.Net',
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  other: {
    'fluid-icon': '/icon-512x512.webp',
    'google-adsense-account': 'ca-pub-6350201971499074',
    'admob-app-id': 'ca-app-pub-3718715222356798~8135690638',
    'theme-color': '#1d4ed8',
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1d4ed8' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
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
        <link rel="preconnect" href="https://pagead2.googlesyndication.com"/>
        <link rel="preconnect" href="https://googleads.g.doubleclick.net"/>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com"/>
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com"/>
        <link rel="dns-prefetch" href="https://www.google-analytics.com"/>
        
        <link rel="icon" href="/favicon.ico" sizes="any"/>
        <link rel="icon" href="/icon-512x512.webp" type="image/webp"/>
        <meta name="mobile-web-app-capable" content="yes"/>
        <meta name="apple-mobile-web-app-capable" content="yes"/>
        <meta name="apple-mobile-web-app-status-bar-style" content="default"/>
        <meta name="apple-mobile-web-app-title" content="Riz.Net"/>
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
                <FloatingNotifications/>

                <SchemaGate>
                  <BusinessSchema/>
                  <LocalSchema/>
                  <GlobalSchema/>
                </SchemaGate>
                
                <ClientPermissionsWrapper>
                  {children}
                </ClientPermissionsWrapper>
                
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

        <Script
          id="adsense-script"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6350201971499074"
          crossOrigin="anonymous"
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