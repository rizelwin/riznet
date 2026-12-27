import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Privacy Policy — Riz.Net Official',
  description: 'Transparency on data usage, cookies, and Google AdSense integration. We do not sell your personal data.',
  keywords: 'riz.net privacy policy, cookie policy, google adsense indonesia, personal data protection, technician jakarta',
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/legal/privacy`,
    languages: {
      'en-US': `${BASE_URL}legal/privacy`,
      'x-default': `${BASE_URL}/legal/privacy`,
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
    url: `${BASE_URL}/legal/privacy`,
  },
  twitter: {
    card: 'summary_large_image',
    site: 'https://riznetofficial.com',
    creator: '@rizelwinhaner',
    title: 'Privacy Policy • Riz.Net',
    description: 'Your data is safe. We do not collect personal information without consent. Learn more here.',
    images: [`${BASE_URL}/assets/og.webp`],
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
            url: `${BASE_URL}/legal/privacy`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.svg` },
            },
            dateModified: '2026-09-11',
          }),
        }}
  />

      <main className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-3">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground font-medium text-lg">
            Last updated: June 11, 2026
          </p>
        </header>

        <section className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            Riz.Net Official (<strong className="text-foreground">"we"</strong>) respects your privacy. This page explains how we handle personal data, use <em>cookies</em>, and integrate third-party services — particularly <strong className="text-foreground">Google AdSense</strong> — in compliance with Google's latest policies (2026) and Indonesian data protection laws.
          </p>
        </section>

        <div className="ads-wrapper mb-12 flex justify-center">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            1. Information We Collect
          </h2>
          <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">
            We <strong className="text-foreground">do not directly collect personal data</strong> (such as name, email, or phone number) through this website, unless you voluntarily provide it via WhatsApp or our contact form.
          </p>
          <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">However, third parties integrated with our site may collect anonymous information via:</p>
          <ul className="list-none space-y-3 pl-0">
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></span>
              <span><strong className="text-foreground">Server access logs</strong>: anonymized IP address (deleted after 9 months), device/browser type, pages visited, and session duration.</span>
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></span>
              <span><strong className="text-foreground">Cookies and similar technologies</strong>: for advertising, analytics, and site functionality (see next section).</span>
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            2. Google AdSense Cookie Usage
          </h2>
          <p className="mb-6 text-slate-700 dark:text-slate-300 leading-relaxed">
            We use <strong className="text-foreground">Google AdSense</strong> to display relevant ads. Google uses the following cookies:
          </p>

          <Card className="glass border-l-4 border-indigo-500 p-6 mb-6 shadow-xl hover:shadow-indigo-500/10 transition-shadow duration-150">
            <h3 className="font-bold text-xl mb-4 text-foreground">Google Advertising Cookies</h3>
            <ul className="space-y-3 text-slate-700 dark:text-slate-300">
              <li className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <code className="bg-slate-200/50 dark:bg-slate-700/50 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono text-sm font-semibold">IDE</code>
                <code className="bg-slate-200/50 dark:bg-slate-700/50 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono text-sm font-semibold">id</code>
                <span>: personalize ads based on your interests (retention: 13–24 months)</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <code className="bg-slate-200/50 dark:bg-slate-700/50 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono text-sm font-semibold">NID</code>
                <span>: stores ad & language preferences (retention: 6 months)</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <code className="bg-slate-200/50 dark:bg-slate-700/50 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono text-sm font-semibold">_gads</code>
                <code className="bg-slate-200/50 dark:bg-slate-700/50 px-2 py-0.5 rounded text-indigo-600 dark:text-indigo-400 font-mono text-sm font-semibold">_gac_</code>
                <span>: ad performance measurement (13 months & 90 days)</span>
              </li>
            </ul>
          </Card>

          <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">These cookies enable Google to:</p>
          <ul className="list-none space-y-2 pl-0 mb-6">
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              Show more relevant ads
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              Avoid repetitive ad exposure
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              Measure campaign effectiveness
            </li>
          </ul>

          <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">You can manage ad preferences anytime via:</p>
          <ul className="list-none space-y-2 pl-0">
            <li className="flex items-start gap-3">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-medium underline decoration-indigo-500/30 hover:decoration-indigo-500 transition-colors">
                Google Ad Settings
              </a>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              <a href="https://optout.aboutads.info" target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-medium underline decoration-indigo-500/30 hover:decoration-indigo-500 transition-colors">
                Digital Advertising Alliance (DAA)
              </a>
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            3. Cookie Consent
          </h2>
          <p className="mb-6 text-slate-700 dark:text-slate-300 leading-relaxed">
            On your first visit, you'll see a <strong className="text-foreground">cookie consent banner</strong>. By clicking <strong className="text-foreground">"Accept"</strong>, you consent to non-essential cookies.
          </p>

          <Card className="glass border-l-4 border-purple-500 p-6 mb-6 shadow-xl hover:shadow-purple-500/10 transition-shadow duration-150">
            <p className="font-medium text-slate-800 dark:text-slate-200">
              <strong className="text-purple-400">Note:</strong> Rejecting cookies will not affect core site functionality (e.g., reading articles or contacting us via WhatsApp). Only ad personalization will be disabled.
            </p>
          </Card>

          <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">You may withdraw consent anytime via:</p>
          <ul className="list-none space-y-2 pl-0">
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              Browser settings (block/delete cookies)
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              Using <em>incognito/private</em> mode
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></span>
              Clicking <strong className="text-foreground">"Decline"</strong> on the banner
            </li>
          </ul>
        </section>


        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            4. Official Google Policies
          </h2>
          <p className="mb-6 text-slate-700 dark:text-slate-300 leading-relaxed">For complete details, please review Google's official policies:</p>
          <ul className="list-none space-y-3 pl-0">
            {[
              { url: 'https://policies.google.com/technologies/partner-sites', text: 'How Google uses data from partner sites' },
              { url: 'https://policies.google.com/privacy', text: 'Google Privacy Policy' },
              { url: 'https://policies.google.com/technologies/cookies', text: 'Google Cookie Policy' },
              { url: 'https://policies.google.com/technologies/ads', text: 'Google Ads Policy' },
            ].map((link) => (
              <li key={link.url} className="flex items-start gap-3">
                <span className="mt-2 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></span>
                <a href={link.url} target="_blank" rel="noopener noreferrer nofollow" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-medium underline decoration-indigo-500/30 hover:decoration-indigo-500 transition-colors">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            5. Data Security
          </h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            We implement industry-standard security measures to protect your data. However, no internet transmission is 100% secure. We do not sell, rent, or share your personal data with third parties — unless required by law.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            6. Your Rights
          </h2>
          <p className="mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">As a visitor, you have the right to:</p>
          <ul className="list-none space-y-2 pl-0">
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></span>
              Reject non-essential cookies
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></span>
              Request information about collected data
            </li>
            <li className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <span className="mt-2 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0"></span>
              Contact us with privacy questions
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            7. Legal Compliance & Standards
          </h2>
          <p className="mb-8 text-slate-700 dark:text-slate-300 leading-relaxed">
            Our privacy practices are designed in compliance with Indonesian laws, international regulations, and industry security standards:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="glass border-l-4 border-emerald-500 p-6 shadow-xl hover:shadow-emerald-500/10 transition-shadow duration-150">
              <h3 className="font-bold text-xl mb-4 text-foreground flex items-center gap-2">
                <span>🇮🇩</span> Indonesian Laws
              </h3>
              <ul className="space-y-3 text-slate-700 dark:text-slate-300 text-sm">
                <li><strong className="text-foreground">UU PDP (No. 27/2022)</strong>: Data subject rights, breach notification within 3×24 hours, and administrative sanctions compliance</li>
                <li><strong className="text-foreground">UU ITE (No. 11/2008)</strong>: Electronic system provider obligations and right to be forgotten</li>
                <li><strong className="text-foreground">PP PSTE (No. 71/2019)</strong>: Data localization and disaster recovery requirements</li>
              </ul>
            </Card>

            <Card className="glass border-l-4 border-indigo-500 p-6 shadow-xl hover:shadow-indigo-500/10 transition-shadow duration-150">
              <h3 className="font-bold text-xl mb-4 text-foreground flex items-center gap-2">
                <span>🇪🇺</span> GDPR (EU Users)
              </h3>
              <ul className="space-y-3 text-slate-700 dark:text-slate-300 text-sm">
                <li><strong className="text-foreground">Article 5-6</strong>: Lawful data processing principles</li>
                <li><strong className="text-foreground">Article 17</strong>: Right to erasure ('right to be forgotten')</li>
                <li><strong className="text-foreground">Article 25</strong>: Data protection by design and by default</li>
                <li><strong className="text-foreground">Article 32-33</strong>: Security of processing and breach notification</li>
              </ul>
            </Card>
          </div>

          <Card className="glass border-l-4 border-purple-500 p-6 shadow-xl hover:shadow-purple-500/10 transition-shadow duration-150">
            <h3 className="font-bold text-xl mb-4 text-foreground flex items-center gap-2">
              <span>🔒</span> Security Standards
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              {[
                { title: 'OWASP Top 10 2021', desc: 'Web application security compliance' },
                { title: 'PCI DSS v4.0', desc: 'Payment card industry standards' },
                { title: 'ISO 27001:2022', desc: 'Information security management' },
                { title: 'SOC 2 Type II', desc: 'Service organization controls' },
              ].map((item) => (
                <div key={item.title} className="p-3 rounded-lg bg-slate-200/20 dark:bg-slate-700/20">
                  <strong className="text-foreground block mb-1">✓ {item.title}</strong>
                  <p className="text-muted-foreground text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            8. Data Retention Policy
          </h2>
          <p className="mb-8 text-slate-700 dark:text-slate-300 leading-relaxed">
            We retain data only as long as necessary for its intended purpose, in accordance with legal requirements:
          </p>

          <Card className="glass border-t-4 border-indigo-500 p-6 shadow-xl overflow-hidden">
            <div className="overflow-x-auto -mx-6 px-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-indigo-500/20">
                    <th className="text-left py-3 pr-4 font-semibold text-foreground">Data Type</th>
                    <th className="text-left py-3 font-semibold text-foreground">Retention Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-indigo-500/10">
                  {[
                    { type: 'User account data', period: 'Until deletion + 30 days grace period' },
                    { type: 'Transaction records', period: '10 years (Indonesian tax law)' },
                    { type: 'Audit logs', period: '7 years (financial audit requirement)' },
                    { type: 'Session tokens', period: 'Maximum 1 hour (auto-expire)' },
                    { type: 'IP hashes', period: '90 days (then auto-purge)' },
                    { type: 'Anonymous analytics', period: '24 months' },
                  ].map((row) => (
                    <tr key={row.type} className="hover:bg-slate-200/10 dark:hover:bg-slate-700/10 transition-colors">
                      <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">{row.type}</td>
                      <td className="py-3 text-slate-700 dark:text-slate-300">{row.period}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            9. Privacy by Design
          </h2>
          <p className="mb-8 text-slate-700 dark:text-slate-300 leading-relaxed">
            We implement privacy protection at the core of our systems architecture:
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glass border border-slate-200/20 dark:border-slate-700/50 p-6 shadow-xl hover:shadow-emerald-500/10 transition-shadow duration-150">
              <h3 className="font-semibold text-lg mb-3 text-foreground flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                Data Encryption
              </h3>
              <ul className="text-sm space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">✓</span> All IP addresses hashed using SHA-256 with salt</li>
                <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">✓</span> Personal data encrypted at rest (pgcrypto)</li>
                <li className="flex items-start gap-2"><span className="text-emerald-400 mt-0.5">✓</span> Column-level encryption for sensitive fields</li>
              </ul>
            </Card>

            <Card className="glass border border-slate-200/20 dark:border-slate-700/50 p-6 shadow-xl hover:shadow-indigo-500/10 transition-shadow duration-150">
              <h3 className="font-semibold text-lg mb-3 text-foreground flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                Automatic Protection
              </h3>
              <ul className="text-sm space-y-2 text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Automatic data anonymization after retention period</li>
                <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> User consent tracking for all data processing</li>
                <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Data portability support (GDPR Article 20)</li>
              </ul>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
            <span className="w-1.5 h-8 bg-indigo-500 rounded-full"></span>
            10. Contact
          </h2>
          <Card className="glass p-8 shadow-2xl text-center max-w-2xl mx-auto border border-white/10 dark:border-white/5 hover:shadow-indigo-500/20 transition-shadow duration-150">
            <p className="mb-2 text-lg text-foreground">🔍 Have privacy questions?</p>
            <p className="mb-6 text-muted-foreground">We're ready to help — quickly and transparently.</p>
            <Link
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%20have%20a%20question%20about%20your%20privacy%20policy."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-150 shadow-lg hover:shadow-emerald-500/30 hover:scale-[1.02]"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contact via WhatsApp
            </Link>
          </Card>
        </section>

      </main>
    </>
  );
}