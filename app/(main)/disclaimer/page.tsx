import { Metadata } from "next";
import { AdSlot } from '@/components/ad-slot';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Disclaimer — Riz.Net Official',
  description: 'Limitation of liability for Riz.Net Official: educational content only, no guarantees, and Google AdSense compliance.',
  keywords: 'riz.net disclaimer, liability limitation, google adsense policy, tech education jakarta',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/disclaimer`,
    languages: {
      'en-US': `${BASE_URL}/disclaimer`,
      'x-default': `${BASE_URL}/disclaimer`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Disclaimer • Riz.Net Official',
    description: 'Riz.Net provides educational content only. No guarantees. Google AdSense compliant.',
    images: [
      {
        url: `${BASE_URL}/assets/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official — 24/7 Phone & Laptop Repair in Jakarta',
      },
    ],
    url: `${BASE_URL}/disclaimer`,
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://riznetofficial.com',
    creator: '@rizelwinhaner',
    title: 'Disclaimer • Riz.Net',
    description: 'All content is for educational purposes only. Use at your own risk.',
    images: [`${BASE_URL}/assets/og.jpg`],
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Disclaimer',
            description: 'Limitation of liability for Riz.Net Official',
            url: `${BASE_URL}/disclaimer`,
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
          <h1 className="text-4xl font-bold">Disclaimer</h1>
          <p className="update-date text-muted-foreground italic mt-2">
            Last updated: June 2026
          </p>
        </header>

        <div className="ads-wrapper mb-10">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-12">
          <div className="highlight glass bg-emerald-50/60 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-lg backdrop-blur-sm">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              1. General Information
            </h2>
            <p>
              All content on <strong>Riz.Net Official</strong> is provided strictly for <strong>educational, informational, and technical guidance purposes</strong>.  
              While we strive for accuracy, we <strong>do not guarantee completeness, correctness, or reliability</strong> of any information.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-primary/10 dark:bg-primary/20 border-l-4 border-primary p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">2. No Warranty</h2>
            <p className="mb-4">
              Your use of any information from this site is <strong>at your own risk</strong>.  
              We are not liable for:
            </p>
            <ul className="list-disc pl-6 space-y-1 mb-4">
              <li>Technical errors during guide implementation</li>
              <li>Device damage caused by human error</li>
              <li>Data loss due to lack of backup</li>
              <li>Results that do not meet expectations</li>
            </ul>
            <div className="bg-emerald-50/60 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-4 rounded-r-lg backdrop-blur-sm shadow-sm">
              <h3 className="font-bold mb-2">Important Note</h3>
              <p>
                Our blog content is <strong>general in nature</strong>. Every device has unique conditions. For complex issues, <strong>consulting a certified technician is strongly recommended</strong>.
              </p>
            </div>
          </div>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-12">
          <div className="highlight bg-primary/10 dark:bg-primary/20 border-l-4 border-primary p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">3. Third-Party Content</h2>
            <p>
              Our site may include links to external websites or content (e.g., YouTube, Shopee).  
              We have no control over their content, policies, or security — <strong>accessing them is entirely at your own risk</strong>.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-primary/10 dark:bg-primary/20 border-l-4 border-primary p-6 rounded-r">
            <h2 className="text-2xl font-bold mb-4">4. Advertising & Google AdSense</h2>
            <p className="mb-4">
              This site displays advertisements, including <strong>Google AdSense</strong>. Ads may appear based on cookies, user activity, or Google’s algorithms.
            </p>

            <div className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-600 p-5 rounded-r">
              <h3 className="font-bold mb-3 flex items-center">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#0553fbff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google’s Official Policies
              </h3>
              <ul className="list-disc pl-6 space-y-1">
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
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Google Ads Policy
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
              </ul>
              <p className="mt-3 text-sm">
                All links above are <strong>official and verified</strong> by Google.
              </p>
            </div>

            <p className="mt-4">
              We have no control over ad placement or content served by Google’s algorithm.  
              We are also not responsible for third-party advertisements, products, or services.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight glass bg-emerald-50/60 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-lg backdrop-blur-sm">
            <h2 className="text-2xl font-bold mb-4">5. Updates</h2>
            <p>
              We may update this disclaimer at any time without notice.  
              Please review this page periodically for changes.
            </p>
          </div>
        </section>

        <section className="mb-12">
          <div className="highlight bg-primary/10 dark:bg-primary/20 border-l-4 border-primary p-6 rounded-r-lg shadow-sm">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>📞</span> 6. Support & Documentation
            </h2>
            <p className="mb-6 text-base">
              For questions, support, or legal inquiries regarding this disclaimer and our services, please reach out to us through the following official channels:
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {/* Contact Support */}
              <div className="bg-background/80 dark:bg-background/40 p-4 rounded-lg shadow-sm border border-border">
                <h3 className="font-semibold mb-3 text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  Contact Support
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><strong>Email:</strong> <a href="mailto:rizelwinhaner@gmail.com" className="text-blue-600 hover:underline dark:text-blue-400 break-all">rizelwinhaner@gmail.com</a></li>
                  <li><strong>WhatsApp:</strong> <a href="https://wa.me/6282257660240" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">+62 822-5766-0240</a></li>
                  <li><strong>Website:</strong> <a href="https://riznetofficial.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">riznetofficial.com</a></li>
                </ul>
              </div>

              <div className="bg-background/80 dark:bg-background/40 p-4 rounded-lg shadow-sm border border-border">
                <h3 className="font-semibold mb-3 text-blue-600 dark:text-blue-400 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  Documentation
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="https://riznetofficial.com/api-docs" className="text-blue-600 hover:underline dark:text-blue-400">API Docs</a></li>
                  <li><a href="https://riznetofficial.com/privacy" className="text-blue-600 hover:underline dark:text-blue-400">Privacy Policy</a></li>
                  <li><a href="https://riznetofficial.com/terms" className="text-blue-600 hover:underline dark:text-blue-400">Terms of Service</a></li>
                </ul>
              </div>

              <div className="bg-background/80 dark:bg-background/40 p-4 rounded-lg shadow-sm border border-border">
                <h3 className="font-semibold mb-3 text-amber-600 dark:text-amber-400 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Legal References
                </h3>
                <ul className="space-y-2 text-sm">
                  <li><a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">UU PDP</a> <span className="text-xs text-muted-foreground">(UU No. 27/2022)</span></li>
                  <li><a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">UU ITE</a> <span className="text-xs text-muted-foreground">(UU No. 11/2008)</span></li>
                  <li><a href="https://gdpr-info.eu/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-400">GDPR</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}