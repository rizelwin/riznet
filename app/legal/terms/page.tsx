import { Metadata } from 'next';
import Link from 'next/link';
import { 
  Mail, Phone, Globe, FileText, ShieldAlert, Clock, ExternalLink, 
  MapPin, BookOpen, Scale, CheckCircle, AlertTriangle 
} from 'lucide-react';
import { AdSlot } from '@/components/ad-slot';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';
const ADSTERRA_LINK = 'https://www.profitableratecpmnetwork.com/sqqgssdf?key=6b8870f07f0bfe2f8799e51207c44eaf';

const getAdsterraLink = (url: string) => {
  return `${ADSTERRA_LINK}&redirect=${encodeURIComponent(url)}`;
};

export const metadata: Metadata = {
  title: 'Terms of Service — Riz.Net Official',
  description: 'Terms of use for Riz.Net Official — transparency, security, and Google AdSense compliance.',
  keywords: 'riz.net terms of service, google adsense compliance, tech repair site terms, technician Jakarta',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/legal/terms`,
    languages: {
      'en-US': `${BASE_URL}/legal/terms`,
      'x-default': `${BASE_URL}/legal/terms`,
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
        url: `${BASE_URL}/og.webp`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Official Terms of Service',
      },
    ],
    url: `${BASE_URL}/legal/terms`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Terms of Service • Riz.Net',
    description: 'Full transparency: ad usage, cookies, and Riz.Net Official\'s liability limitations.',
    images: [`${BASE_URL}/og.webp`],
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
            url: `${BASE_URL}/legal/terms`,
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
          
          <header className="mb-10 text-center border-b border-[#eff3f4] dark:border-[#2f3336] pb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
              <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-2">
              Terms of Service
            </h1>
            <p className="text-[#536471] dark:text-[#71767b] italic flex items-center justify-center gap-2 text-sm">
              <Clock className="w-4 h-4" />
              Last updated: September 06, 2026
            </p>
          </header>

          <section className="mb-10 text-center">
            <p className="text-lg text-[#536471] dark:text-[#71767b] max-w-2xl mx-auto leading-relaxed">
              By accessing and using <strong>Riz.Net Official</strong>, you agree to comply with all terms and conditions outlined on this page.<br/>
              If you do not agree, please refrain from using this website.
            </p>
          </section>

          <div className="mb-10 overflow-hidden rounded-xl border border-[#eff3f4] dark:border-[#2f3336] bg-[#f7f7f7] dark:bg-white/[0.03] p-2">
             <AdSlot adSlot="5780382954" format="horizontal"/>
          </div>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">1</span>
              Your Agreement
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
              Your use of this site constitutes acceptance of these Terms of Service, applicable laws, and regulations. If you disagree, you are not permitted to use this website.
            </p>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">2</span>
              Acceptable Use
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] mb-3">You may only use this site for lawful, non-abusive purposes.</p>
            <p className="font-semibold text-[#0f1419] dark:text-[#e7e9ea] mb-2 text-sm">Prohibited activities include:</p>
            <ul className="list-disc pl-6 space-y-1 text-[#536471] dark:text-[#71767b] text-sm">
              <li>Fraud, spam, or service abuse.</li>
              <li>Automated data collection (scraping/bots) without written permission.</li>
              <li>Distributing harmful, hateful, or illegal content.</li>
            </ul>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">3</span>
              Intellectual Property
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
              All content on this site — including text, images, logos, designs, and articles — is the property of <strong>Riz.Net Official</strong> or its licensed third parties.
              <br/><strong>You may not copy, modify, or redistribute any content without prior written consent.</strong>
            </p>
          </section>

          <div className="my-10 overflow-hidden rounded-xl border border-[#eff3f4] dark:border-[#2f3336] bg-[#f7f7f7] dark:bg-white/[0.03] p-2">
            <AdSlot adSlot="5780382954" format="rectangle"/>
          </div>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">4</span>
              Advertising & Google AdSense
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] mb-4 leading-relaxed">
              This site displays third-party ads, including <strong>Google AdSense</strong>. Google may use cookies to serve relevant ads in compliance with its 2026 policies.
            </p>

            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-xl">
              <h3 className="font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
                Google Policy Transparency
              </h3>
              <ul className="space-y-3">
                {[
                  { label: 'How Google uses data from partner sites', url: 'https://policies.google.com/technologies/partner-sites' },
                  { label: 'Google Privacy Policy', url: 'https://policies.google.com/privacy' },
                  { label: 'Google Advertising & Cookie Policy', url: 'https://policies.google.com/technologies/ads' },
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
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">5</span>
              Cookies
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
              By using this site, you consent to the use of cookies (including third-party cookies from Google) for <strong>analytics, advertising, and personalization.</strong> You may disable cookies via your browser settings.
            </p>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">6</span>
              External Links
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
              This site may contain links to third-party websites. We are not responsible for their content or policies. Your use of external sites is entirely at your own risk.
            </p>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">7</span>
              Limitation of Liability
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
              Riz.Net Official is not liable for any damages, losses, or harm arising from your use of this site, including inaccurate information, technical disruptions, or unauthorized access.
            </p>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">8</span>
              Changes to These Terms
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] leading-relaxed">
              We reserve the right to update these Terms of Service at any time without prior notice. Changes are effective immediately upon publication on this page.
            </p>
          </section>

          <section className="mb-8 bg-emerald-50/50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-6 rounded-r-xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              9. Service Terms & Warranty
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] mb-4">
              For customers utilizing our <strong>electronic repair services</strong> (smartphones, laptops, desktop PCs), the following terms apply:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-white dark:bg-black/50 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-sm">
                  <ShieldAlert className="w-4 h-4" />
                  Hardware Warranty
                </h3>
                <ul className="text-sm space-y-1 text-[#536471] dark:text-[#71767b]">
                  <li>✓ <strong>2-month warranty</strong> on all hardware repairs</li>
                  <li>✓ Original/grade-A replacement parts</li>
                  <li>✓ Free re-service if issue recurs within warranty period</li>
                </ul>
              </div>

              <div className="bg-white dark:bg-black/50 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-400 text-sm">
                  <Clock className="w-4 h-4" />
                  Service Commitment
                </h3>
                <ul className="text-sm space-y-1 text-[#536471] dark:text-[#71767b]">
                  <li>✓ <strong>1–2 hours</strong> service completion (except severe damage)</li>
                  <li>✓ Free initial diagnostics & consultation</li>
                  <li>✓ Free basic data backup before repair</li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-50/60 dark:bg-amber-900/10 border-l-4 border-amber-500 p-4 rounded-r">
              <p className="text-sm text-[#536471] dark:text-[#71767b]">
                <AlertTriangle className="w-4 h-4 inline mr-1 text-amber-600" />
                <strong>Important:</strong> Warranty is void if the device suffers new physical damage, liquid exposure, or unauthorized modifications after service.
              </p>
            </div>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">10</span>
              Legal Compliance & Governing Law
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] mb-4">
              These Terms of Service are governed by the laws of the <strong>Republic of Indonesia</strong>. Our operations comply with:
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea] text-sm">
                  <span>🇮🇩</span> Indonesian Regulations
                </h3>
                <ul className="text-sm space-y-1 text-[#536471] dark:text-[#71767b]">
                  <li>• <strong>UU PDP</strong> (No. 27/2022)</li>
                  <li>• <strong>UU ITE</strong> (No. 11/2008)</li>
                  <li>• <strong>PP PSTE</strong> (No. 71/2019)</li>
                </ul>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea] text-sm">
                  <span>🇪🇺</span> International Standards
                </h3>
                <ul className="text-sm space-y-1 text-[#536471] dark:text-[#71767b]">
                  <li>• <strong>GDPR</strong> — EU data protection</li>
                  <li>• <strong>OWASP Top 10</strong> — Web security</li>
                  <li>• <strong>ISO 27001</strong> — Info security</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-[#eff3f4] dark:border-[#2f3336]">
               <h4 className="font-semibold text-sm mb-2">Legal References:</h4>
               <div className="flex flex-wrap gap-3 text-xs">
                  <a href={getAdsterraLink('https://jdih.setneg.go.id/')} target="_blank" rel="noopener noreferrer nofollow" className="text-blue-600 hover:underline flex items-center gap-1">UU PDP (JDIH) <ExternalLink className="w-3 h-3"/></a>
                  <a href={getAdsterraLink('https://jdih.setneg.go.id/')} target="_blank" rel="noopener noreferrer nofollow" className="text-blue-600 hover:underline flex items-center gap-1">UU ITE (JDIH) <ExternalLink className="w-3 h-3"/></a>
                  <a href={getAdsterraLink('https://gdpr-info.eu/')} target="_blank" rel="noopener noreferrer nofollow" className="text-blue-600 hover:underline flex items-center gap-1">GDPR Info <ExternalLink className="w-3 h-3"/></a>
               </div>
            </div>
          </section>

          <section className="mb-8 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">11</span>
              Data Protection & User Rights
            </h2>
            <p className="text-[#536471] dark:text-[#71767b] mb-4">
              We are committed to protecting your personal data. As a user, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4 text-[#536471] dark:text-[#71767b] text-sm">
              <li><strong>Access</strong> — Request information about data we hold about you</li>
              <li><strong>Correction</strong> — Request correction of inaccurate personal data</li>
              <li><strong>Deletion</strong> — Request deletion of your data ("right to be forgotten")</li>
            </ul>
            <div className="bg-blue-50/60 dark:bg-blue-900/10 border-l-4 border-blue-500 p-4 rounded-r">
              <p className="text-sm text-[#536471] dark:text-[#71767b]">
                <strong>Data Breach Notification:</strong> In compliance with UU PDP Article 23, we will notify affected users and authorities within <strong>3×24 hours</strong> of any confirmed data breach.
              </p>
            </div>
          </section>

          <section className="mb-10 border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-xs">12</span>
              Documentation & Resources
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336] hover:border-emerald-500 transition-colors">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-emerald-600 text-sm">
                  <FileText className="w-4 h-4" /> Policies
                </h3>
                <ul className="text-sm space-y-1 text-[#536471] dark:text-[#71767b]">
                  <li><Link href="/legal/privacy" className="hover:text-blue-500">Privacy Policy</Link></li>
                  <li><Link href="/legal/disclaimer" className="hover:text-blue-500">Disclaimer</Link></li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336] hover:border-blue-500 transition-colors">
                <h3 className="font-semibold mb-2 flex items-center gap-2 text-blue-600 text-sm">
                  <BookOpen className="w-4 h-4" /> Technical
                </h3>
                <ul className="text-sm space-y-1 text-[#536471] dark:text-[#71767b]">
                  <li><Link href="/docs/api" className="hover:text-blue-500">API Docs</Link></li>
                  <li><Link href="/sitemap.xml" className="hover:text-blue-500">Sitemap</Link></li>
                </ul>
              </div>
            </div>
          </section>

          <div className="my-10 overflow-hidden rounded-xl border border-[#eff3f4] dark:border-[#2f3336] bg-[#f7f7f7] dark:bg-white/[0.03] p-2">
            <AdSlot adSlot="5780382954" format="responsive"/>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-center text-[#0f1419] dark:text-[#e7e9ea]">Contact Us</h2>
            <div className="border border-[#eff3f4] dark:border-[#2f3336] p-6 rounded-xl bg-white dark:bg-black">
              <p className="text-center mb-6 text-[#536471] dark:text-[#71767b]">
                Have questions about these terms? Reach out through any of these channels:
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336]">
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
                    <Mail className="w-4 h-4 text-emerald-600" />
                    Direct Contact
                  </h3>
                  <ul className="text-sm space-y-2 text-[#536471] dark:text-[#71767b]">
                    <li>
                      <strong>Email:</strong>{' '}
                      <a href={getAdsterraLink('mailto:rizelwinhaner@gmail.com')} target="_blank" rel="noopener noreferrer nofollow" className="text-blue-600 hover:underline break-all">
                        rizelwinhaner@gmail.com
                      </a>
                    </li>
                    <li>
                      <strong>WhatsApp:</strong>{' '}
                      <a href={getAdsterraLink('https://wa.me/6282257660240')} target="_blank" rel="noopener noreferrer nofollow" className="text-blue-600 hover:underline">
                        +62 822-5766-0240
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-lg border border-[#eff3f4] dark:border-[#2f3336]">
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-[#0f1419] dark:text-[#e7e9ea]">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    Workshop Address
                  </h3>
                  <ul className="text-sm space-y-2 text-[#536471] dark:text-[#71767b]">
                    <li><strong>Location:</strong> Jl. Melati No.10, Jakarta Pusat</li>
                    <li><strong>Region:</strong> DKI Jakarta, 10110, Indonesia</li>
                    <li><strong>Hours:</strong> 24/7 (00:00 – 23:59)</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  href={getAdsterraLink('mailto:rizelwinhaner@gmail.com')}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-2 bg-[#f7f7f7] dark:bg-white/10 hover:bg-[#eff3f4] dark:hover:bg-white/20 px-4 py-2 rounded-full transition-colors border border-[#eff3f4] dark:border-[#2f3336] text-sm font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </Link>
                <Link
                  href={getAdsterraLink('https://wa.me/6282257660240?text=I%20have%20a%20question%20about%20your%20Terms%20of%20Service.')}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2 rounded-full transition-colors shadow-md text-sm font-bold"
                >
                  <Phone className="w-4 h-4" />
                  WhatsApp Support
                </Link>
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}