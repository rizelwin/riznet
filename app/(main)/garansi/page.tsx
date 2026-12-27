// app/garansi/page.tsx
import { Metadata } from "next";
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Service Warranty — Riz.Net Official',
  description: 'Official warranty policy for phone, laptop & PC repair in Jakarta & Trenggalek. 7–30 day coverage, transparent terms, no hidden fees.',
  keywords: 'phone repair warranty Jakarta, laptop service guarantee, Riz.Net warranty terms, technician warranty claim',
  authors: [{ name: 'Rizelwhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/garansi`,
    languages: {
      'en-US': `${BASE_URL}/garansi`,
      'x-default': `${BASE_URL}/garansi`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Service Warranty • Riz.Net Official',
    description: 'Official 7–30 day warranty for all Riz.Net repair services. Full terms, coverage, and how to claim.',
    images: [
      {
        url: `${BASE_URL}/assets/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net Service Warranty',
      },
    ],
    url: `${BASE_URL}/garansi`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Service Warranty • Riz.Net',
    description: 'Transparent. Guaranteed. No hidden fees. 7–30 day warranty on all repair services.',
    images: [`${BASE_URL}/assets/og.webp`],
  },
};

export default function GaransiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Service Warranty',
            description: 'Official warranty policy for Riz.Net Official',
            url: `${BASE_URL}/garansi`,
            publisher: {
              '@type': 'Organization',
              name: 'Riz.Net Official',
              logo: { '@type': 'ImageObject', url: `${BASE_URL}/icon.svg` },
            },
            dateModified: '2026-12-30',
          }),
        }}
  />

      <main className="container py-8">
        <header className="hero text-center mb-8">
          <h1 className="text-4xl font-bold">Service Warranty</h1>
          <p className="update-date text-muted-foreground italic mt-2">
            Last updated: December 2026
          </p>
        </header>

        <div className="ads-wrapper mb-10">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-12">
          <Card className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-6 rounded-r">
            <p className="m-0">
              All repair services at <strong>Riz.Net Official</strong> come with an <strong>official warranty</strong> of <strong>7 to 30 days</strong>, depending on the type of repair and components replaced. The warranty covers both <em>labor and parts</em> installed by our certified technician.
            </p>
          </Card>

          <Card className="p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-green-600">✓</span> Warranty Duration by Service Type
            </h2>
            <ul className="space-y-2">
              <li><strong>Battery, LCD, speaker, or camera replacement:</strong> 30 days</li>
              <li><strong>Software repair (reset, flashing, iCloud/FRP unlock):</strong> 14 days</li>
              <li><strong>Minor hardware repair (charging port, power button, audio jack):</strong> 14–30 days</li>
              <li><strong>Major hardware repair (motherboard, short circuit, water damage):</strong> 7–14 days</li>
              <li><strong>RAM, SSD, or HDD upgrade:</strong> 30 days (covers both parts and installation)</li>
              <li><strong>Consultation & initial diagnosis:</strong> Free of charge, but not covered under warranty</li>
            </ul>
          </Card>

          <Card className="bg-emerald-50/60 dark:bg-emerald-900/10 border-l-4 border-emerald-500 p-4 rounded-r-lg backdrop-blur-sm shadow-sm">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-emerald-700 dark:text-emerald-300">⚠️</span>
            </h2>
            <ul className="space-y-2">
              <li>Damage caused by <strong>user error</strong> after service (e.g., drops, liquid exposure, self-disassembly)</li>
              <li><strong>Unauthorized hardware/software modifications</strong> by third parties after service</li>
              <li>Damage due to <strong>force majeure</strong> (lightning, flood, earthquake, fire)</li>
              <li>Customer fails to <strong>present the official service receipt</strong> during claim</li>
              <li>Claim submitted <strong>after the warranty period expires</strong></li>
            </ul>
          </Card>

          <Card className="p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-green-600">✓</span> How to Claim Warranty
            </h2>
            <ol className="space-y-2 list-decimal pl-6">
              <li>Keep your <strong>physical or digital service receipt</strong> provided at checkout</li>
              <li>Contact us via WhatsApp or visit our location (Jakarta / Trenggalek)</li>
              <li>Provide: your name, receipt number, service date, and issue description</li>
              <li>Our team will verify and process your claim within <strong>24 hours</strong></li>
            </ol>
            <p className="mt-4">
              Warranty applies only to <strong>paid services and installed parts</strong>. Additional repairs outside warranty scope are billed at standard rates.
            </p>
          </Card>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-12">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-900 text-white p-6 rounded-xl text-center">
            <h2 className="text-2xl font-bold mb-3">Need Help Claiming Warranty?</h2>
            <p className="mb-4">We’re ready to assist 24/7 — fast, transparent, no hassle.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="mailto:rizelwinhaner@gmail.com"
                className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                rizelwinhaner@gmail.com
              </Link>
              <Link
                href="https://wa.me/6282257660240?text=I%20would%20like%20to%20claim%20my%20service%20warranty."
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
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