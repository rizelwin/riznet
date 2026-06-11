import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata = {
  title: 'Privacy Policy — Riz.Net Official',
  description: 'Transparency on data usage, cookies, and Google AdSense integration. We do not sell your personal data.',
  keywords: 'riz.net privacy policy, cookie policy, google adsense indonesia, personal data protection, technician jakarta',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/privacy`,
    languages: {
      'en-US': `${BASE_URL}/privacy`,
      'x-default': `${BASE_URL}/privacy`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Privacy Policy • Riz.Net Official',
    description: 'We do not sell your data. Full transparency on cookies, Google AdSense, and your privacy rights.',
    images: [
      {
        url: `${BASE_URL}/assets/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Privacy Policy',
      },
    ],
    url: `${BASE_URL}/privacy`,
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://riznetofficial.com',
    creator: '@rizelwinhaner',
    title: 'Privacy Policy • Riz.Net',
    description: 'Your data is safe. We do not collect personal information without consent. Learn more here.',
    images: [`${BASE_URL}/assets/og.jpg`],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Privacy Policy',
            description: 'Riz.Net Official privacy policy',
            url: `${BASE_URL}/privacy`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.svg` },
            },
            dateModified: '2026-06-11',
          }),
        }}
      />

      <main className="container py-8">
        <header className="hero text-center mb-6">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
          <p className="update-date text-muted-foreground font-medium mt-1">
            Last updated: June 11, 2026
          </p>
        </header>

        <section className="mb-10">
          <p className="text-lg max-w-3xl mx-auto">
            Riz.Net Official (<strong>"we"</strong>) respects your privacy. This page explains how we handle personal data, use <em>cookies</em>, and integrate third-party services — particularly <strong>Google AdSense</strong> — in compliance with Google's latest policies (2025) and Indonesian data protection laws.
          </p>
        </section>

        <div className="ads-wrapper mb-10">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
          <p className="mb-4">
            We <strong>do not directly collect personal data</strong> (such as name, email, or phone number) through this website, unless you voluntarily provide it via WhatsApp or our contact form.
          </p>
          <p className="mb-4">However, third parties integrated with our site may collect anonymous information via:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Server access logs</strong>: anonymized IP address (deleted after 9 months), device/browser type, pages visited, and session duration.
            </li>
            <li>
              <strong>Cookies and similar technologies</strong>: for advertising, analytics, and site functionality (see next section).
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">2. Google AdSense Cookie Usage</h2>
          <p className="mb-4">
            We use <strong>Google AdSense</strong> to display relevant ads. Google uses the following cookies:
          </p>

          <Card className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 p-5 mb-6">
            <h3 className="font-bold text-lg mb-3">Google Advertising Cookies</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">IDE</code>, <code className="bg-gray-100 px-1 rounded">id</code></strong>: personalize ads based on your interests (retention: 13–24 months)
              </li>
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">NID</code></strong>: stores ad & language preferences (retention: 6 months)
              </li>
              <li>
                <strong><code className="bg-gray-100 px-1 rounded">_gads</code>, <code className="bg-gray-100 px-1 rounded">_gac_</code></strong>: ad performance measurement (13 months & 90 days)
              </li>
            </ul>
          </Card>

          <p className="mb-4">These cookies enable Google to:</p>
          <ul className="list-disc pl-6 mb-4">
            <li>Show more relevant ads</li>
            <li>Avoid repetitive ad exposure</li>
            <li>Measure campaign effectiveness</li>
          </ul>

          <p>You can manage ad preferences anytime via:</p>
          <ul className="list-disc pl-6">
            <li>
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Google Ad Settings
              </a>
            </li>
            <li>
              <a
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Digital Advertising Alliance (DAA)
              </a>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">3. Cookie Consent</h2>
          <p className="mb-4">
            On your first visit, you'll see a <strong>cookie consent banner</strong>. By clicking <strong>"Accept"</strong>, you consent to non-essential cookies.
          </p>

          <Card className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-5 mb-6">
            <p className="font-medium">
              <strong>Note:</strong> Rejecting cookies will not affect core site functionality (e.g., reading articles or contacting us via WhatsApp). Only ad personalization will be disabled.
            </p>
          </Card>

          <p>You may withdraw consent anytime via:</p>
          <ul className="list-disc pl-6">
            <li>Browser settings (block/delete cookies)</li>
            <li>Using <em>incognito/private</em> mode</li>
            <li>Clicking <strong>"Decline"</strong> on the banner</li>
          </ul>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">4. Official Google Policies</h2>
          <p className="mb-4">For complete details, please review Google's official policies:</p>
          <ul className="space-y-2">
            <li>
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                How Google uses data from partner sites
              </a>
            </li>
            <li>
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Google Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="https://policies.google.com/technologies/cookies"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Google Cookie Policy
              </a>
            </li>
            <li>
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-blue-600 hover:underline dark:text-blue-400"
              >
                Google Ads Policy
              </a>
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your data. However, no internet transmission is 100% secure. We do not sell, rent, or share your personal data with third parties — unless required by law.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
          <p className="mb-4">As a visitor, you have the right to:</p>
          <ul className="list-disc pl-6">
            <li>Reject non-essential cookies</li>
            <li>Request information about collected data</li>
            <li>Contact us with privacy questions</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>⚖️</span> 7. Legal Compliance & Standards
          </h2>
          <p className="mb-6">
            Our privacy practices are designed in compliance with Indonesian laws, international regulations, and industry security standards:
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <Card className="bg-emerald-50/60 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-5">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <span>🇮🇩</span> Indonesian Laws
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <strong>UU PDP (No. 27/2022)</strong>: Data subject rights, breach notification within 3×24 hours, and administrative sanctions compliance
                </li>
                <li>
                  <strong>UU ITE (No. 11/2008)</strong>: Electronic system provider obligations and right to be forgotten
                </li>
                <li>
                  <strong>PP PSTE (No. 71/2019)</strong>: Data localization and disaster recovery requirements
                </li>
              </ul>
            </Card>

            <Card className="bg-blue-50/60 dark:bg-blue-900/10 border-l-4 border-blue-500 p-5">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <span>🇪🇺</span> GDPR (EU Users)
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <strong>Article 5-6</strong>: Lawful data processing principles
                </li>
                <li>
                  <strong>Article 17</strong>: Right to erasure ('right to be forgotten')
                </li>
                <li>
                  <strong>Article 25</strong>: Data protection by design and by default
                </li>
                <li>
                  <strong>Article 32-33</strong>: Security of processing and breach notification
                </li>
              </ul>
            </Card>
          </div>

          <Card className="bg-purple-50/60 dark:bg-purple-900/10 border-l-4 border-purple-500 p-5">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span>🔒</span> Security Standards
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <strong>✓ OWASP Top 10 2021</strong>
                <p className="text-muted-foreground">Web application security compliance</p>
              </div>
              <div>
                <strong>✓ PCI DSS v4.0</strong>
                <p className="text-muted-foreground">Payment card industry standards</p>
              </div>
              <div>
                <strong>✓ ISO 27001:2022</strong>
                <p className="text-muted-foreground">Information security management</p>
              </div>
              <div>
                <strong>✓ SOC 2 Type II</strong>
                <p className="text-muted-foreground">Service organization controls</p>
              </div>
            </div>
          </Card>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>📅</span> 8. Data Retention Policy
          </h2>
          <p className="mb-6">
            We retain data only as long as necessary for its intended purpose, in accordance with legal requirements:
          </p>

          <Card className="bg-amber-50/60 dark:bg-amber-900/10 border-l-4 border-amber-500 p-5">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-amber-300 dark:border-amber-700">
                    <th className="text-left py-2 pr-4 font-semibold">Data Type</th>
                    <th className="text-left py-2 font-semibold">Retention Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-200 dark:divide-amber-800">
                  <tr>
                    <td className="py-2 pr-4">User account data</td>
                    <td className="py-2">Until deletion + 30 days grace period</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Transaction records</td>
                    <td className="py-2">10 years (Indonesian tax law)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Audit logs</td>
                    <td className="py-2">7 years (financial audit requirement)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Session tokens</td>
                    <td className="py-2">Maximum 1 hour (auto-expire)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">IP hashes</td>
                    <td className="py-2">90 days (then auto-purge)</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Anonymous analytics</td>
                    <td className="py-2">24 months</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>🛡️</span> 9. Privacy by Design
          </h2>
          <p className="mb-6">
            We implement privacy protection at the core of our systems architecture:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="bg-slate-50/60 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                Data Encryption
              </h3>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>✓ All IP addresses hashed using SHA-256 with salt</li>
                <li>✓ Personal data encrypted at rest (pgcrypto)</li>
                <li>✓ Column-level encryption for sensitive fields</li>
              </ul>
            </Card>

            <Card className="bg-slate-50/60 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                Automatic Protection
              </h3>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>✓ Automatic data anonymization after retention period</li>
                <li>✓ User consent tracking for all data processing</li>
                <li>✓ Data portability support (GDPR Article 20)</li>
              </ul>
            </Card>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">10. Contact</h2>
          <Card className="text-center p-6 max-w-2xl mx-auto">
            <p className="mb-2">🔍 Have privacy questions?</p>
            <p className="mb-4">We're ready to help — quickly and transparently.</p>
            <Link
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%20have%20a%20question%20about%20your%20privacy%20policy."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-md hover:shadow-lg"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contact via WhatsApp → +62 822-5766-0240
            </Link>
          </Card>
        </section>

        <div className="ads-wrapper mt-10">
          <AdSlot adSlot="5780382954" format="responsive"/>
        </div>
      </main>
    </>
  );
}