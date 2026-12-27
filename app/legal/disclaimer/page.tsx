import { Metadata } from "next";
import Link from 'next/link';
import { Mail, Phone, Globe, FileText, ShieldAlert, Clock, ExternalLink, Scale } from 'lucide-react';
import { AdSlot } from '@/components/ad-slot';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';
const ADSTERRA_LINK = 'https://www.profitableratecpmnetwork.com/sqqgssdf?key=6b8870f07f0bfe2f8799e51207c44eaf';

const getAdsterraLink = (url: string) => {
  return `${ADSTERRA_LINK}&redirect=${encodeURIComponent(url)}`;
};

export const metadata: Metadata = {
  title: 'Disclaimer — Riz.Net Official',
  description: 'Limitation of liability for Riz.Net Official: educational content only, no guarantees, and Google AdSense compliance.',
  keywords: 'riz.net disclaimer, liability limitation, google adsense policy, tech education jakarta',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/legal/disclaimer`,
    languages: {
      'en-US': `${BASE_URL}/legal/disclaimer`,
      'x-default': `${BASE_URL}/legal/disclaimer`,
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
        url: `${BASE_URL}/og.webp`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official — Disclaimer',
      },
    ],
    url: `${BASE_URL}/legal/disclaimer`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Disclaimer • Riz.Net',
    description: 'All content is for educational purposes only. Use at your own risk.',
    images: [`${BASE_URL}/og.webp`],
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
            url: `${BASE_URL}/legal/disclaimer`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.webp` },
            },
            dateModified: '2026-09-06',
          }),
        }}
      />

      <div className="min-h-screen bg-white dark:bg-black text-[#0f1419] dark:text-[#e7e9ea] font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 border-x border-[#eff3f4] dark:border-[#2f3336] min-h-screen">
          
          {/* Header */}
          <header className="mb-10 text-center border-b border-[#eff3f4] dark:border-[#2f3336] pb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
              <ShieldAlert className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-2">
              Disclaimer
            </h1>
            <p className="text-[#536471] dark:text-[#71767b] italic flex items-center justify-center gap-2 text-sm">
              <Clock className="w-4 h-4" />
              Last updated: September 06, 2026
            </p>
          </header>

          <div className="mb-10 overflow-hidden rounded-xl border border-[#eff3f4] dark:border-[#2f3336] bg-[#f7f7f7] dark:bg-white/[0.03] p-2">
          </div>

          <section className="mb-10">
            <div className="bg-emerald-50/50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-xl">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
                1. General Information
              </h2>
              <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
                All content on <strong>Riz.Net Official</strong> is provided strictly for <strong>educational, informational, and technical guidance purposes</strong>.  
                While we strive for accuracy, we <strong>do not guarantee completeness, correctness, or reliability</strong> of any information.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <div className="bg-blue-50/50 dark:bg-blue-900/10 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <h2 className="text-xl font-bold mb-3 text-[#0f1419] dark:text-[#e7e9ea]">2. No Warranty</h2>
              <p className="text-[#536471] dark:text-[#71767b] mb-4 leading-relaxed">
                Your use of any information from this site is <strong>at your own risk</strong>.  
                We are not liable for:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-6 text-[#536471] dark:text-[#71767b]">
                <li>Technical errors during guide implementation</li>
                <li>Device damage caused by human error</li>
                <li>Data loss due to lack of backup</li>
                <li>Results that do not meet expectations</li>
              </ul>
              
              <div className="bg-white dark:bg-black/50 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg shadow-sm">
                <h3 className="font-bold text-emerald-700 dark:text-emerald-400 mb-2 text-sm uppercase tracking-wide">Important Note</h3>
                <p className="text-sm text-[#536471] dark:text-[#71767b]">
                  Our blog content is <strong>general in nature</strong>. Every device has unique conditions. For complex issues, <strong>consulting a certified technician is strongly recommended</strong>.
                </p>
              </div>
            </div>
          </section>

          <div className="my-10 overflow-hidden rounded-xl border border-[#eff3f4] dark:border-[#2f3336] bg-[#f7f7f7] dark:bg-white/[0.03] p-2">
            <AdSlot adSlot="5780382954" format="rectangle"/>
          </div>

          <section className="mb-10">
            <div className="border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
              <h2 className="text-xl font-bold mb-3 text-[#0f1419] dark:text-[#e7e9ea]">3. Third-Party Content</h2>
              <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
                Our site may include links to external websites or content (e.g., YouTube, Shopee).  
                We have no control over their content, policies, or security — <strong>accessing them is entirely at your own risk</strong>.
              </p>
            </div>
          </section>

          <section className="mb-10">
            <div className="border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl">
              <h2 className="text-xl font-bold mb-4 text-[#0f1419] dark:text-[#e7e9ea]">4. Advertising & Google AdSense</h2>
              <p className="text-[#536471] dark:text-[#71767b] mb-6 leading-relaxed">
                This site displays advertisements, including <strong>Google AdSense</strong>. Ads may appear based on cookies, user activity, or Google’s algorithms.
              </p>

              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-xl">
                <h3 className="font-bold mb-4 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google’s Official Policies
                </h3>
                <ul className="space-y-3">
                  {[
                    { label: 'Google Cookie Policy', url: 'https://policies.google.com/technologies/cookies' },
                    { label: 'Partner Sites Data Usage', url: 'https://policies.google.com/technologies/partner-sites' },
                    { label: 'Google Ads Policy', url: 'https://policies.google.com/technologies/ads' },
                    { label: 'Google Privacy Policy', url: 'https://policies.google.com/privacy' },
                  ].map((item, idx) => (
                    <li key={idx}>
                      <a
                        href={getAdsterraLink(item.url)}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium group"
                      >
                        <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <div className="bg-emerald-50/50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-xl">
              <h2 className="text-xl font-bold mb-3 text-[#0f1419] dark:text-[#e7e9ea]">5. Updates</h2>
              <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
                We may update this disclaimer at any time without notice.  
                Please review this page periodically for changes.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <div className="border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl bg-white dark:bg-black">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
                <FileText className="w-6 h-6 text-blue-500" /> 
                6. Support & Documentation
              </h2>
              
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336] hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors group">
                  <h3 className="font-semibold mb-3 text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Contact Support
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <span className="block text-xs text-[#536471] dark:text-[#71767b] mb-1">Email</span>
                      <a 
                        href={getAdsterraLink('mailto:rizelwinhaner@gmail.com')}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 break-all flex items-center gap-1"
                      >
                        rizelwinhaner@gmail.com <ExternalLink className="w-3 h-3 opacity-50" />
                      </a>
                    </li>
                    <li>
                      <span className="block text-xs text-[#536471] dark:text-[#71767b] mb-1">WhatsApp</span>
                      <a 
                        href={getAdsterraLink('https://wa.me/6282257660240')}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-green-500 flex items-center gap-1"
                      >
                        +62 822-5766-0240 <ExternalLink className="w-3 h-3 opacity-50" />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336] hover:border-blue-500 dark:hover:border-blue-500 transition-colors group">
                  <h3 className="font-semibold mb-3 text-blue-600 dark:text-blue-400 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Documentation
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <Link href="/docs/api" className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 flex items-center gap-1">
                        API Docs <ExternalLink className="w-3 h-3 opacity-50" />
                      </Link>
                    </li>
                    <li>
                      <Link href="/legal/privacy" className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 flex items-center gap-1">
                        Privacy Policy <ExternalLink className="w-3 h-3 opacity-50" />
                      </Link>
                    </li>
                    <li>
                      <Link href="/legal/terms" className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 flex items-center gap-1">
                        Terms of Service <ExternalLink className="w-3 h-3 opacity-50" />
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336] hover:border-amber-500 dark:hover:border-amber-500 transition-colors group">
                  <h3 className="font-semibold mb-3 text-amber-600 dark:text-amber-400 flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    Legal References
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <a 
                        href={getAdsterraLink('https://jdih.setneg.go.id/')}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 flex items-center gap-1"
                      >
                        UU PDP (No. 27/2022) <ExternalLink className="w-3 h-3 opacity-50" />
                      </a>
                    </li>
                    <li>
                      <a 
                        href={getAdsterraLink('https://jdih.setneg.go.id/')}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 flex items-center gap-1"
                      >
                        UU ITE (No. 11/2008) <ExternalLink className="w-3 h-3 opacity-50" />
                      </a>
                    </li>
                    <li>
                      <a 
                        href={getAdsterraLink('https://gdpr-info.eu/')}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-[#0f1419] dark:text-[#e7e9ea] hover:text-blue-500 flex items-center gap-1"
                      >
                        GDPR <ExternalLink className="w-3 h-3 opacity-50" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}