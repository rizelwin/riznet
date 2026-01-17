// app/terms/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznet-official.vercel.app';

export const metadata = {
  title: 'Terms of Service — Riz.Net Official',
  description: 'Terms of use for Riz.Net Official — transparency, security, and Google AdSense compliance.',
  keywords: 'riz.net terms of service, google adsense compliance, tech repair site terms, technician Jakarta',
  authors: [{ name: 'Rizel Winhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/terms`,
    languages: {
      'en-US': `${BASE_URL}/terms`,
      'x-default': `${BASE_URL}/terms`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Terms of Service • Riz.Net Official',
    description: 'Site terms: advertising policy, cookies, intellectual property, and liability limitations.',
    images: [
      {
        url: `${BASE_URL}/assets/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Terms of Service',
      },
    ],
    url: `${BASE_URL}/terms`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Terms of Service • Riz.Net',
    description: 'Full transparency: ad usage, cookies, and Riz.Net Official’s liability limitations.',
    images: [`${BASE_URL}/assets/og.jpg`],
  },
};

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Terms of Service',
            description: 'Terms of Service for Riz.Net Official',
            url: `${BASE_URL}/terms`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.svg` },
            },
            dateModified: '2025-12-30',
          }),
        }}
      />

      <main className="container py-8">
        <header className="hero text-center mb-8">
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="update-date text-muted-foreground italic mt-2">
            Last updated: December 2025
          </p>
        </header>

        <div className="ads-wrapper mb-10">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-10">
          <p className="text-lg text-center max-w-3xl mx-auto">
            By accessing and using <strong>Riz.Net Official</strong>, you agree to comply with all terms and conditions outlined on this page.<br/>
            If you do not agree, please refrain from using this website.
          </p>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">1.</span> Your Agreement
            </h2>
            <p>
              Your use of this site constitutes acceptance of these Terms of Service, applicable laws, and regulations.<br/>
              If you disagree, you are not permitted to use this website.
            </p>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">2.</span> Acceptable Use
            </h2>
            <p className="mb-3">You may only use this site for lawful, non-abusive purposes.</p>
            <p className="font-semibold mb-2">Prohibited activities include:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Fraud, spam, or service abuse.</li>
              <li>Automated data collection (scraping/bots) without written permission.</li>
              <li>Distributing harmful, hateful, or illegal content.</li>
            </ul>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">3.</span> Intellectual Property
            </h2>
            <p>
              All content on this site — including text, images, logos, designs, and articles — is the property of <strong>Riz.Net Official</strong> or its licensed third parties.<br/>
              <strong>You may not copy, modify, or redistribute any content without prior written consent.</strong>
            </p>
          </Card>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">4.</span> Advertising & Google AdSense
            </h2>
            <p className="mb-4">
              This site displays third-party ads, including <strong>Google AdSense</strong>.<br/>
              Google may use cookies to serve relevant ads in compliance with its 2025 policies.
            </p>

            <Card className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-600 p-5 mt-4">
              <h3 className="font-bold mb-3">Google Policy Transparency</h3>
              <ul className="list-disc pl-6 space-y-1">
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
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Google Advertising & Cookie Policy
                  </a>
                </li>
              </ul>
            </Card>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">5.</span> Cookies
            </h2>
            <p>
              By using this site, you consent to the use of cookies (including third-party cookies from Google) for:<br/>
              <strong>analytics, advertising, and personalization.</strong><br/>
              You may disable cookies via your browser settings.
            </p>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">6.</span> External Links
            </h2>
            <p>
              This site may contain links to third-party websites.<br/>
              We are not responsible for their content or policies.<br/>
              Your use of external sites is entirely at your own risk.
            </p>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">7.</span> Limitation of Liability
            </h2>
            <p>
              Riz.Net Official is not liable for any damages, losses, or harm arising from your use of this site, including:<br/>
              inaccurate information, technical disruptions, or unauthorized access.
            </p>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">8.</span> Changes to These Terms
            </h2>
            <p>
              We reserve the right to update these Terms of Service at any time without prior notice.<br/>
              Changes are effective immediately upon publication on this page.
            </p>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Contact Us</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="mailto:rizelwinhaner@gmail.com"
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              rizelwinhaner@gmail.com
            </Link>
            <Link
              href="https://wa.me/6282257660240?text=I%20have%20a%20question%20about%20your%20Terms%20of%20Service."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp: +62 822-5766-0240
            </Link>
          </div>
        </section>

        <div className="ads-wrapper mt-10">
          <AdSlot adSlot="5780382954" format="responsive"/>
        </div>
      </main>
    </>
  );
}