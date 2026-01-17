// app/cookie/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznet-official.vercel.app';

export const metadata: Metadata = {
  title: 'Cookie Policy — Riz.Net Official',
  description: 'Transparent use of cookies by Riz.Net Official for functionality, analytics, and Google AdSense advertising.',
  keywords: 'riz.net cookie policy, google adsense cookies, google analytics, ad personalization, cookie consent',
  authors: [{ name: 'Rizel Winhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/cookie`,
    languages: {
      'en-US': `${BASE_URL}/cookie`,
      'x-default': `${BASE_URL}/cookie`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Cookie Policy • Riz.Net Official',
    description: 'How we use cookies for functionality, analytics, and advertising on Riz.Net.',
    images: [
      {
        url: `${BASE_URL}/og/homepage-og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official — 24/7 Phone & Laptop Repair in Jakarta',
      },
    ],
    url: `${BASE_URL}/cookie`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Cookie Policy • Riz.Net',
    description: 'We use cookies for functionality, analytics, and ads. Manage your preferences anytime.',
    images: [`${BASE_URL}/og/homepage-og.jpg`],
  },
};

export default function CookiePolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Cookie Policy',
            description: 'Cookie usage policy for Riz.Net Official',
            url: `${BASE_URL}/cookie`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/icon.svg`,
              },
            },
            dateModified: '2025-12-30',
            mainEntity: {
              '@type': 'WebSite',
              name: 'Riz.Net Official',
              url: BASE_URL,
              sameAs: [
                'https://wa.me/6282257660240',
                'https://www.instagram.com/rizelwinhaner',
                'https://www.tiktok.com/@rizelwinhaner',
                'https://www.youtube.com/@rizelwinhanerjr',
                'https://www.facebook.com/Mazrizzzzz',
              ],
            },
          }),
        }}
      />

      <main className="container py-8">
        <header className="hero text-center mb-8">
          <h1 className="text-4xl font-bold">Cookie Policy</h1>
          <p className="update-date text-muted-foreground italic mt-2">
            Last updated: December 30, 2025
          </p>
        </header>

        <section className="cookie-section mb-12">
          <p className="text-center max-w-2xl mx-auto text-lg">
            This policy explains how <strong>Riz.Net Official</strong> uses cookies to enhance your user experience.<br/>
            By using this site, you consent to the use of cookies as described below.
          </p>
        </section>

        <div className="ads-wrapper mb-10">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">1. What Are Cookies?</h2>
            <p>
              Cookies are small files stored by your browser to help websites function effectively, remember your preferences, and improve service quality.<br />
              We only use cookies necessary for functionality, analytics, and advertising — in compliance with Google’s 2025 policies and Indonesia’s Personal Data Protection Law (PDP Law No. 27/2022).
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">2. Types of Cookies We Use</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <Card className="p-5">
                <h3 className="font-bold text-lg mb-3">Essential</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Remember light/dark theme preference</li>
                  <li>Maintain secure login sessions</li>
                  <li>Load content safely</li>
                  <li><code>riznet-theme</code>, <code>riznet_cookie_consent</code></li>
                </ul>
              </Card>
              <Card className="p-5">
                <h3 className="font-bold text-lg mb-3">Analytics</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Vercel Analytics (non-personalized)</li>
                  <li><code>_vercel_uids</code>, <code>_vercel_log</code></li>
                  <li>Measure traffic & user engagement</li>
                  <li>Optimize blog content & services</li>
                </ul>
              </Card>
              <Card className="p-5">
                <h3 className="font-bold text-lg mb-3">🎯 Advertising</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Google AdSense (<code>IDE</code>, <code>id</code>, <code>_gads</code>)</li>
                  <li>Show relevant ads</li>
                  <li>Measure campaign performance</li>
                  <li>Only activated after **explicit consent**</li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">3. Google AdSense & Partner Cookies</h2>
            <p className="mb-4">
              We use <strong>Google AdSense</strong> to display relevant ads and support our free technical education services.<br/>
              Google uses cookies in accordance with its official policies:
            </p>

            <div className="bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-600 p-5 rounded-r">
              <h3 className="font-bold mb-3 flex items-center">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google’s Official Policies (2025)
              </h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-blue-600 hover:underline"
                  >
                    How Google uses data from partner sites
                  </a>
                </li>
                <li>
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-blue-600 hover:underline"
                  >
                    Google Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://policies.google.com/technologies/cookies"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-blue-600 hover:underline"
                  >
                    Google Cookie Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-blue-600 hover:underline"
                  >
                    Google Ads Policy
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-sm">
                All links above are <strong>official and verified</strong> by Google.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">4. Cookie Retention Periods</h2>
            <ul className="space-y-2">
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">riznet-theme</code></strong>: persistent — theme preference
              </li>
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">riznet_cookie_consent</code></strong>: 1 year — cookie consent choice
              </li>
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">_vercel_uids</code></strong>: 365 days — Vercel anonymous ID
              </li>
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">IDE</code>/<code className="bg-gray-100 px-1 rounded">id</code></strong>: 13 months (EEA/UK), 24 months (global) — personalized ads
              </li>
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">_gads</code></strong>: 13 months — Google Ads
              </li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              If you decline advertising cookies, <code>IDE</code>, <code>id</code>, and <code>_gads</code> will <strong>never be loaded</strong>.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-gradient-to-r from-blue-600 to-blue-900 text-white p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold mb-4">Your Full Control</h2>
            <p className="mb-4">
              You have the right to manage your preferences anytime — without losing access to educational content.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                </svg>
                Ad Settings
              </a>
              <a
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#616161" d="M12,2A10,10,0,1,0,22,12,10,10,0,0,0,12,2Zm0,18a8,8,0,1,1,8-8A8,8,0,0,1,12,20Z"/>
                  <path fill="#E53935" d="M16.95,6.35,15.5,7.8,12,11.3,8.5,7.8,7.05,6.35,6,7.4l1.45,1.45L4,12.3,7.45,15.75,8.5,16.8,12,13.3,15.5,16.8,16.55,15.75,20,12.3,16.55,8.85Z"/>
                </svg>
                Opt Out of IBA
              </a>
              <a
                href="https://myadcenter.google.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                </svg>
                My Ad Center
              </a>
            </div>
            <p className="text-sm">
              You may also delete all non-essential cookies anytime via your browser settings.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">5. Contact Us</h2>
            <p className="mb-3">
              Questions? We’re transparent and ready to help:
            </p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="text-blue-600 hover:underline">Contact us</Link> for data deletion requests</li>
              <li>Also see: <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>, <Link href="/terms" className="text-blue-600 hover:underline">Terms of Service</Link></li>
            </ul>
          </div>
        </section>

        <div className="ads-wrapper mt-10">
          <AdSlot adSlot="5780382954" format="responsive"/>
        </div>
      </main>
    </>
  );
}