
import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import localFont from 'next/font/local';
import Script from 'next/script';

import GlobalPageViewTracker from '@/components/analytics/GlobalPageViewTracker';

import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { SpeedInsights } from '@vercel/speed-insights/next';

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


const BASE_URL = 'https://riznetofficial.com';
const WWW_BASE_URL = 'https://www.riznetofficial.com';

const SITE_NAME = 'Riz.Net Official';

const DEFAULT_TITLE =
  'Riz.Net — Professional Electronics Repair & Full-Stack Web Development';

const DEFAULT_DESCRIPTION =
  'Professional electronics repair and full-stack web development services. Next.js, TypeScript, React, hardware repair and technical support by Riz.Net.';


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
  fallback: [
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'sans-serif',
  ],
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
  preload: false,
  variable: '--font-geist-mono',
  fallback: [
    'ui-monospace',
    'SFMono-Regular',
    'Menlo',
    'Monaco',
    'Consolas',
    'monospace',
  ],
});


export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: DEFAULT_TITLE,
    template: '%s | Riz.Net Official',
  },

  description: DEFAULT_DESCRIPTION,

  applicationName: SITE_NAME,

  authors: [
    {
      name: 'Rizelwinhaner',
      url: BASE_URL,
    },
  ],

  creator: 'Rizelwinhaner',

  publisher: 'CV Rizelwinhaner Teknologi',

  generator: 'Next.js',

  category: 'technology',

  classification:
    'Professional Services - Electronics Repair & Web Development',

  keywords: [
    'Riz.Net',
    'RizNet Official',
    'Rizelwinhaner',
    'CV Rizelwinhaner Teknologi',
    'electronics repair',
    'professional electronics repair',
    'smartphone repair service',
    'laptop repair',
    'PC repair',
    'motherboard repair',
    'SSD upgrade',
    'data recovery',
    'certified electronics technician',
    'web development Indonesia',
    'full-stack development',
    'Next.js developer',
    'React developer',
    'TypeScript developer',
    'Supabase development',
    'enterprise web development',
    'custom web application',
    'SaaS development',
    'API development',
    'cloud infrastructure',
    'DevOps services',
    'AI integration',
    'IT support',
    'technical consultation',
  ],


  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: SITE_NAME,

    title: DEFAULT_TITLE,

    description: DEFAULT_DESCRIPTION,

    url: BASE_URL,

    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official — Electronics Repair & Web Development Services',
        type: 'image/jpeg',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',

    title: DEFAULT_TITLE,

    description: DEFAULT_DESCRIPTION,

    images: ['/og.jpg'],
  },

  verification: {
    google: 'google08c218f935da0411',

    other: {
      'msvalidate.01': 'D26718D4023A318498ED18A41D34A310',
    },
  },

  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: '/favicon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],

    apple: [
      {
        url: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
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
    'mobile-web-app-capable': 'yes',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,

  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: '#1d4ed8',
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: '#0f172a',
    },
  ],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia(
                    '(prefers-color-scheme: dark)'
                  ).matches;

                  var isDark =
                    theme === 'dark' ||
                    (!theme && prefersDark);

                  document.documentElement.classList.toggle(
                    'dark',
                    isDark
                  );

                  document.documentElement.style.colorScheme =
                    isDark ? 'dark' : 'light';
                } catch (e) {}
              })();
            `,
          }}
        />

        <link
          rel="icon"
          href="/favicon.ico"
          sizes="any"
        />

        <meta
          name="google-adsense-account"
          content="ca-pub-6350201971499074"
        />

      </head>

      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          font-sans
          antialiased
          min-h-screen
          flex
          flex-col
        `}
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

              <FloatingNotifications />
              
              <GlobalPageViewTracker />

              <SchemaGate>
                <BusinessSchema />
                <LocalSchema />
                <GlobalSchema />
              </SchemaGate>

              <ClientPermissionsWrapper>
                {children}
              </ClientPermissionsWrapper>
              
              <PageFeedback />

              <AdMobLoader />

              <FloatingAIButton />

              <CapacitorHandler />

            </NotificationProvider>

          </AuthProvider>

        </ThemeProvider>

        <Analytics />

        <GoogleAnalytics gaId="G-GBRXF8RFCJ" />

        <SpeedInsights />

        <Script
          id="adsense-script"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6350201971499074"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        <Script
          id="register-sw"
          strategy="afterInteractive"
        >
          {`
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', () => {
                navigator.serviceWorker
                  .register('/sw.js')
                  .then((registration) => {
                    console.log(
                      'RizNet Service Worker registered:',
                      registration.scope
                    );
                  })
                  .catch((error) => {
                    console.warn(
                      'RizNet Service Worker registration failed:',
                      error
                    );
                  });
              });
            }
          `}
        </Script>

      </body>
    </html>
  );
}
