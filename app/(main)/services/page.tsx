// app/services/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznet-official.vercel.app';

export const metadata = {
  title: 'Our Services — Professional Phone, Laptop & PC Repair in Jakarta | Riz.Net Official',
  description: 'Expert 24/7 repair for phones, laptops, PCs, custom builds, SSD upgrades & audio amplifiers in Jakarta. Fast, secure, 30-day warranty.',
  keywords: 'phone repair Jakarta, laptop service, custom PC build, SSD upgrade, audio amplifier repair, technician Central Jakarta, Riz.Net',
  authors: [{ name: 'Rizel Winhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/services`,
    languages: {
      'en-US': `${BASE_URL}/services`,
      'x-default': `${BASE_URL}/services`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Our Services • Riz.Net Official',
    description: 'Professional phone, laptop & PC repair — experienced technician, transparent pricing, 30-day warranty.',
    images: [
      {
        url: `${BASE_URL}/assets/foto1.webp`,
        width: 1200,
        height: 630,
        type: 'image/webp',
        alt: 'Riz.Net technician repairing a laptop',
      },
    ],
    url: `${BASE_URL}/services`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Our Services • Riz.Net',
    description: 'Phone/laptop/PC repair, custom PC builds, SSD upgrades, amplifier service — 24/7, Central Jakarta.',
    images: [`${BASE_URL}/assets/foto1.webp`],
  },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'Riz.Net Official',
            url: BASE_URL,
            logo: `${BASE_URL}/icon.svg`,
            description: 'Professional phone, laptop, PC & audio amplifier repair service in Jakarta',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Central Jakarta',
              addressCountry: 'ID',
            },
            telephone: '+6282257660240',
            areaServed: 'ID',
            serviceArea: {
              '@type': 'City',
              name: 'Jakarta',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Riz.Net Services',
              itemListElement: [
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smartphone Repair' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Laptop & PC Repair' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom PC Builds' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Audio Amplifier Service' } },
              ],
            },
          }),
        }}
      />

      <main className="container py-8">
        <header className="hero text-center mb-8">
          <h1 className="text-4xl font-bold">Our Services</h1>
        </header>

        <p className="intro-text text-center max-w-3xl mx-auto mb-10 text-lg">
          Professional solutions for all your device repair & optimization needs — fast, secure, and backed by a 30-day warranty.
        </p>

        <div className="ads-wrapper mb-10">
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </div>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4"> Smartphone Repair</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Cracked LCD screen replacement (original & OEM)</li>
              <li>Battery swelling or replacement with genuine cells</li>
              <li>Loose or damaged charging port</li>
              <li>Speaker/mic failure, broken power/volume buttons</li>
              <li>Won’t charge / IMEI loss</li>
              <li>Software issues: bootloop, stuck logo, recovery loop</li>
              <li>Water damage recovery & bootloader unlock</li>
            </ul>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Laptop & PC Repair</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>RAM / SSD / HDD upgrades</li>
              <li>Keyboard, display, or fan replacement</li>
              <li>Motherboard, chipset, or GPU repair</li>
              <li>Fresh Windows or Linux installation</li>
              <li>Blue screen & system error troubleshooting</li>
              <li>Performance tuning for gaming, editing, or office use</li>
            </ul>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Cleaning & Maintenance</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Deep internal cleaning for laptops & PCs</li>
              <li>Premium thermal paste replacement (Arctic MX-6)</li>
              <li>Overheat fixes & airflow optimization</li>
              <li>Internal phone cleaning & system diagnostics</li>
              <li>Performance optimization & preventive maintenance</li>
            </ul>
          </Card>
        </section>

        <div className="ads-wrapper my-10">
          <AdSlot adSlot="5780382954" format="rectangle"/>
        </div>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Software Installation</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Microsoft Office (all versions, lifetime activation)</li>
              <li>Full driver suite & system updates</li>
              <li>Premium antivirus (Bitdefender, ESET)</li>
              <li>Design apps: Photoshop, CorelDRAW, Illustrator</li>
              <li>Video & audio editing: Premiere Pro, FL Studio</li>
              <li>OS setup: Windows, Linux, ChromeOS</li>
            </ul>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Custom PC Builds</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Custom PC builds tailored to your budget & needs</li>
              <li>Optimized for gaming, video editing, office, or simulation</li>
              <li>Free consultation + best-component recommendations</li>
              <li>Full stress testing & benchmarking before delivery</li>
              <li>Component warranty & after-sales support</li>
            </ul>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Audio Amplifier Service</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Modification & repair of home/car audio amplifiers</li>
              <li>Final transistor & transformer replacement</li>
              <li>Power supply upgrades & sound tuning</li>
              <li>Hum & noise elimination</li>
              <li>Protection circuit installation & full builds from scratch</li>
            </ul>
          </Card>
        </section>

        <section className="mb-10">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-900 text-white p-6 text-center">
            <h2 className="text-2xl font-bold mb-3">Free Consultation & 24/7 Fast Response</h2>
            <p className="mb-4">
              Not sure what’s wrong? Just chat — we’ll help diagnose and provide a free estimate.
            </p>
            <Link
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contact via WhatsApp
            </Link>
            <div className="mt-4 inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-medium">
              30-Day Service Warranty • Transparent Pricing • ATEI-Certified Technician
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