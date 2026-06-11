import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata = {
  title: 'Terms of Service — Riz.Net Official',
  description: 'Terms of use for Riz.Net Official — transparency, security, and Google AdSense compliance.',
  keywords: 'riz.net terms of service, google adsense compliance, tech repair site terms, technician Jakarta',
  authors: [{ name: 'Rizelwinhaner' }],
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
    site: 'https://riznetofficial.com',
    creator: '@rizelwinhaner',
    title: 'Terms of Service • Riz.Net',
    description: 'Full transparency: ad usage, cookies, and Riz.Net Official\'s liability limitations.',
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
            dateModified: '2026-06-11',
          }),
        }}
      />

      <main className="container py-8">
        <header className="hero text-center mb-8">
          <h1 className="text-4xl font-bold">Terms of Service</h1>
          <p className="update-date text-muted-foreground italic mt-2">
            Last updated: June 11, 2026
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

        <section className="mb-10">
          <Card className="p-6 bg-emerald-50/40 dark:bg-emerald-900/10 border-l-4 border-emerald-500">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">9.</span> Service Terms & Warranty
            </h2>
            <p className="mb-4">
              For customers utilizing our <strong>electronic repair services</strong> (smartphones, laptops, desktop PCs), the following terms apply:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                  Hardware Warranty
                </h3>
                <ul className="text-sm space-y-1">
                  <li>✓ <strong>2-month warranty</strong> on all hardware repairs</li>
                  <li>✓ Original/grade-A replacement parts</li>
                  <li>✓ Free re-service if issue recurs within warranty period</li>
                </ul>
              </div>

              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Service Commitment
                </h3>
                <ul className="text-sm space-y-1">
                  <li>✓ <strong>1–2 hours</strong> service completion (except severe damage)</li>
                  <li>✓ Free initial diagnostics & consultation</li>
                  <li>✓ Free basic data backup before repair</li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-50/60 dark:bg-amber-900/10 border-l-4 border-amber-500 p-4 rounded-r">
              <p className="text-sm">
                <strong>Important:</strong> Warranty is void if the device suffers new physical damage, liquid exposure, or unauthorized modifications after service. For full warranty details, please contact us directly via WhatsApp.
              </p>
            </div>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">10.</span> Legal Compliance & Governing Law
            </h2>
            <p className="mb-4">
              These Terms of Service are governed by the laws of the <strong>Republic of Indonesia</strong>. Our operations comply with:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-50/60 dark:bg-slate-900/20 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <span>🇮🇩</span> Indonesian Regulations
                </h3>
                <ul className="text-sm space-y-1">
                  <li>• <strong>UU PDP</strong> (No. 27/2022) — Personal Data Protection</li>
                  <li>• <strong>UU ITE</strong> (No. 11/2008) — Electronic Information & Transactions</li>
                  <li>• <strong>PP PSTE</strong> (No. 71/2019) — Electronic System Operations</li>
                </ul>
              </div>

              <div className="bg-slate-50/60 dark:bg-slate-900/20 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <span>🇪🇺</span> International Standards
                </h3>
                <ul className="text-sm space-y-1">
                  <li>• <strong>GDPR</strong> — For EU user data protection</li>
                  <li>• <strong>OWASP Top 10 2021</strong> — Web security compliance</li>
                  <li>• <strong>ISO 27001:2022</strong> — Information security management</li>
                </ul>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Any disputes arising from these terms shall be resolved amicably first. If unresolved, disputes will be settled under the jurisdiction of the Jakarta Central Courts.
            </p>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">11.</span> Data Protection & User Rights
            </h2>
            <p className="mb-4">
              We are committed to protecting your personal data in accordance with our <Link href="/privacy" className="text-blue-600 hover:underline dark:text-blue-400 font-medium">Privacy Policy</Link>. As a user, you have the right to:
            </p>

            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Access</strong> — Request information about data we hold about you</li>
              <li><strong>Correction</strong> — Request correction of inaccurate personal data</li>
              <li><strong>Deletion</strong> — Request deletion of your data ("right to be forgotten")</li>
              <li><strong>Portability</strong> — Request your data in a machine-readable format</li>
              <li><strong>Objection</strong> — Object to specific data processing activities</li>
            </ul>

            <div className="bg-blue-50/60 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 rounded-r">
              <p className="text-sm">
                <strong>Data Breach Notification:</strong> In compliance with UU PDP Article 23, we will notify affected users and authorities within <strong>3×24 hours</strong> of any confirmed data breach.
              </p>
            </div>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-blue-600">12.</span> Documentation & Resources
            </h2>
            <p className="mb-4">
              For additional information about our services, policies, and technical documentation, please visit:
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Policies
                </h3>
                <ul className="text-sm space-y-1">
                  <li><Link href="/privacy" className="text-blue-600 hover:underline dark:text-blue-400">Privacy Policy</Link></li>
                  <li><Link href="/disclaimer" className="text-blue-600 hover:underline dark:text-blue-400">Disclaimer</Link></li>
                  <li><Link href="/terms" className="text-blue-600 hover:underline dark:text-blue-400">Terms of Service</Link></li>
                </ul>
              </div>

              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                  Technical
                </h3>
                <ul className="text-sm space-y-1">
                  <li><Link href="/api-docs" className="text-blue-600 hover:underline dark:text-blue-400">API Documentation</Link></li>
                  <li><Link href="/sitemap.xml" className="text-blue-600 hover:underline dark:text-blue-400">Sitemap</Link></li>
                  <li><a href="/rss.xml" className="text-blue-600 hover:underline dark:text-blue-400">RSS Feed</a></li>
                </ul>
              </div>

              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                  Legal References
                </h3>
                <ul className="text-sm space-y-1">
                  <li><a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">UU PDP (JDIH)</a></li>
                  <li><a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">UU ITE (JDIH)</a></li>
                  <li><a href="https://gdpr-info.eu/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">GDPR Info</a></li>
                </ul>
              </div>
            </div>
          </Card>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Contact Us</h2>
          <Card className="p-6 max-w-4xl mx-auto">
            <p className="text-center mb-6 text-muted-foreground">
              Have questions about these terms or need support? Reach out through any of these channels:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  Direct Contact
                </h3>
                <ul className="text-sm space-y-2">
                  <li><strong>Email:</strong> <a href="mailto:rizelwinhaner@gmail.com" className="text-blue-600 hover:underline dark:text-blue-400 break-all">rizelwinhaner@gmail.com</a></li>
                  <li><strong>WhatsApp:</strong> <a href="https://wa.me/6282257660240" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">+62 822-5766-0240</a></li>
                  <li><strong>Website:</strong> <a href="https://riznetofficial.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">riznetofficial.com</a></li>
                </ul>
              </div>

              <div className="bg-background/60 dark:bg-background/40 p-4 rounded-lg border border-border">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  Workshop Address
                </h3>
                <ul className="text-sm space-y-2">
                  <li><strong>Location:</strong> Jl. Melati No.10, Jakarta Pusat</li>
                  <li><strong>Region:</strong> DKI Jakarta, 10110, Indonesia</li>
                  <li><strong>Service Area:</strong> Jakarta & Depok (15 km radius)</li>
                  <li><strong>Hours:</strong> 24/7 (00:00 – 23:59)</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="mailto:rizelwinhaner@gmail.com"
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 dark:bg-white/10 dark:hover:bg-white/20 px-4 py-2 rounded-lg transition-colors border border-border"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                Email Us
              </Link>
              <Link
                href="https://wa.me/6282257660240?text=I%20have%20a%20question%20about%20your%20Terms%20of%20Service."
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp: +62 822-5766-0240
              </Link>
            </div>
          </Card>
        </section>

        <div className="ads-wrapper mt-10">
          <AdSlot adSlot="5780382954" format="responsive"/>
        </div>
      </main>
    </>
  );
}