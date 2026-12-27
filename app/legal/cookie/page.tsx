import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Cookie Policy — Riz.Net Official',
  description: 'Transparent use of cookies by Riz.Net Official for functionality, analytics, and Google AdSense advertising.',
  keywords: 'riz.net cookie policy, google adsense cookies, google analytics, ad personalization, cookie consent',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/legal/cookie`,
    languages: {
      'en-US': `${BASE_URL}/legal/cookie`,
      'x-default': `${BASE_URL}llegal/cookie`,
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
    url: `${BASE_URL}/legal/cookie`,
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://riznetofficial.com',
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
            url: `${BASE_URL}/llegal/cookie`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/icon.svg`,
              },
            },
            dateModified: '2026-06-11',
            mainEntity: {
              '@type': 'WebSite',
              name: 'Riz.Net Official',
              url: BASE_URL,
              sameAs: [
                'https://wa.me/6282257660240',
                'https://www.instagram.com/rizelwinhaner',
                'https://www.Riznet.com/@rizelwinhaner',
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
            Last updated: June 11, 2026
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
              Cookies are small files stored by your browser to help websites function effectively, remember your preferences, and improve service quality.<br/>
              We only use cookies necessary for functionality, analytics, and advertising — in compliance with Google's 2026 policies and Indonesia's Personal Data Protection Law (PDP Law No. 27/2022).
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
                  <li>Only activated after <strong>explicit consent</strong></li>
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
                Google's Official Policies (2026)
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
                    href="https://policies.google.com/legal/privacy"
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
          <div className="highlight bg-emerald-50/60 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-lg backdrop-blur-sm">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>⚖️</span> 5. Legal Compliance & Cookie Regulations
            </h2>
            <p className="mb-4">
              Our cookie practices comply with Indonesian and international data protection regulations:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <Card className="bg-background/60 dark:bg-background/40 p-5 border border-border">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <span>🇮🇩</span> Indonesian Regulations
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <strong>UU PDP (No. 27/2022)</strong>
                    <p className="text-muted-foreground">Article 16: Data controller must ensure cookie data security</p>
                  </li>
                  <li>
                    <strong>UU ITE (No. 11/2008)</strong>
                    <p className="text-muted-foreground">Article 15: Electronic system provider obligations for cookie consent</p>
                  </li>
                  <li>
                    <strong>PP PSTE (No. 71/2019)</strong>
                    <p className="text-muted-foreground">Article 22: Data localization for cookie storage</p>
                  </li>
                </ul>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-5 border border-border">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <span>🇪🇺</span> International Standards (EU/UK)
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <strong>ePrivacy Directive (2002/58/EC)</strong>
                    <p className="text-muted-foreground">Cookie consent requirements for EU users</p>
                  </li>
                  <li>
                    <strong>GDPR Article 5-6</strong>
                    <p className="text-muted-foreground">Lawful processing of cookie data</p>
                  </li>
                  <li>
                    <strong>GDPR Article 25</strong>
                    <p className="text-muted-foreground">Privacy by design in cookie implementation</p>
                  </li>
                </ul>
              </Card>
            </div>

            <div className="bg-amber-50/60 dark:bg-amber-900/10 border-l-4 border-amber-500 p-4 rounded-r">
              <p className="text-sm">
                <strong>Important:</strong> For users in the European Economic Area (EEA) and United Kingdom, we implement stricter cookie consent mechanisms in accordance with the ePrivacy Directive and GDPR.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-slate-50/60 dark:bg-slate-900/20 border-l-4 border-slate-500 p-6 rounded-r-lg">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🛡️</span> 6. Cookie Security & Privacy by Design
            </h2>
            <p className="mb-4">
              We implement security measures and privacy-by-design principles in our cookie implementation:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <Card className="bg-background/60 dark:bg-background/40 p-5 border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                  Security Measures
                </h3>
                <ul className="text-sm space-y-1">
                  <li>✓ All cookies use <code className="bg-gray-100 px-1 rounded">Secure</code> flag (HTTPS only)</li>
                  <li>✓ Essential cookies use <code className="bg-gray-100 px-1 rounded">HttpOnly</code> flag</li>
                  <li>✓ <code className="bg-gray-100 px-1 rounded">SameSite=Strict</code> attribute for CSRF protection</li>
                  <li>✓ No sensitive personal data stored in cookies</li>
                </ul>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-5 border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                  Privacy by Design
                </h3>
                <ul className="text-sm space-y-1">
                  <li>✓ Advertising cookies blocked until explicit consent</li>
                  <li>✓ Analytics cookies anonymized (no PII)</li>
                  <li>✓ Automatic cookie expiration after retention period</li>
                  <li>✓ User can withdraw consent anytime</li>
                </ul>
              </Card>
            </div>
          </div>
        </section>


        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🔗</span> 7. Third-Party Cookie Management
            </h2>
            <p className="mb-4">
              Third-party services integrated with our site may set their own cookies. You can manage these preferences through:
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  </svg>
                  Google Services
                </h3>
                <ul className="text-xs space-y-1">
                  <li>• Google AdSense</li>
                  <li>• Google Analytics</li>
                  <li>• YouTube embeds</li>
                </ul>
                <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs mt-2 inline-block">
                  Manage →
                </a>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                  Vercel Analytics
                </h3>
                <ul className="text-xs space-y-1">
                  <li>• Anonymous traffic data</li>
                  <li>• No personal information</li>
                  <li>• Non-intrusive tracking</li>
                </ul>
                <span className="text-xs text-muted-foreground mt-2 inline-block">
                  Essential for site operation
                </span>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                  Browser Controls
                </h3>
                <ul className="text-xs space-y-1">
                  <li>• Block all cookies</li>
                  <li>• Delete cookies on exit</li>
                  <li>• Private/incognito mode</li>
                </ul>
                <span className="text-xs text-muted-foreground mt-2 inline-block">
                  Via browser settings
                </span>
              </Card>
            </div>

            <div className="bg-amber-50/60 dark:bg-amber-900/10 border-l-4 border-amber-500 p-4 rounded-r">
              <p className="text-sm">
                <strong>Note:</strong> Blocking all cookies (including essential cookies) may affect site functionality, such as theme preference and login sessions.
              </p>
            </div>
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
          <div className="highlight bg-slate-50/60 dark:bg-slate-900/20 border-l-4 border-slate-500 p-6 rounded-r-lg">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>📚</span> 8. Documentation & Resources
            </h2>
            <p className="mb-4">
              For additional information about our policies and cookie practices, please visit:
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Policies
                </h3>
                <ul className="text-sm space-y-1">
                  <li><Link href="/legal/privacy" className="text-blue-600 hover:underline dark:text-blue-400">Privacy Policy</Link></li>
                  <li><Link href="/legal/terms" className="text-blue-600 hover:underline dark:text-blue-400">Terms of Service</Link></li>
                  <li><Link href="/legal/disclaimer" className="text-blue-600 hover:underline dark:text-blue-400">Disclaimer</Link></li>
                </ul>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                  Technical
                </h3>
                <ul className="text-sm space-y-1">
                  <li><Link href="/api-docs" className="text-blue-600 hover:underline dark:text-blue-400">API Documentation</Link></li>
                  <li><Link href="/sitemap.xml" className="text-blue-600 hover:underline dark:text-blue-400">Sitemap</Link></li>
                  <li><a href="/rss.xml" className="text-blue-600 hover:underline dark:text-blue-400">RSS Feed</a></li>
                </ul>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                  Legal References
                </h3>
                <ul className="text-sm space-y-1">
                  <li><a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">UU PDP (JDIH)</a></li>
                  <li><a href="https://gdpr-info.eu/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">GDPR Info</a></li>
                  <li><a href="https://ec.europa.eu/info/law/law-topic/data-protection_en" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">ePrivacy Directive</a></li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
            <p className="mb-6">
              Questions about our cookie policy? We're transparent and ready to help:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  Direct Contact
                </h3>
                <ul className="text-sm space-y-2">
                  <li><strong>Email:</strong> <a href="mailto:rizelwinhaner@gmail.com" className="text-blue-600 hover:underline dark:text-blue-400 break-all">rizelwinhaner@gmail.com</a></li>
                  <li><strong>WhatsApp:</strong> <a href="https://wa.me/6282257660240" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">+62 822-5766-0240</a></li>
                  <li><strong>Website:</strong> <a href="https://riznetofficial.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">riznetofficial.com</a></li>
                </ul>
              </Card>

              <Card className="bg-background/60 dark:bg-background/40 p-4 border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Data Requests
                </h3>
                <ul className="text-sm space-y-1">
                  <li>✓ Request cookie data deletion</li>
                  <li>✓ Withdraw consent</li>
                  <li>✓ Access cookie information</li>
                  <li>✓ File privacy complaint</li>
                </ul>
              </Card>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                Contact Form
              </Link>
              <Link
                href="https://wa.me/6282257660240?text=I%20have%20a%20question%20about%20your%20Cookie%20Policy."
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Support
              </Link>
            </div>
          </div>
        </section>

        <div className="ads-wrapper mt-10">
          <AdSlot adSlot="5780382954" format="responsive"/>
        </div>
      </main>
    </>
  );
}