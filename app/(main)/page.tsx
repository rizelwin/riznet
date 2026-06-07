// app/page.tsx
import { Metadata, Viewport } from 'next';
import Script from 'next/script';
import HomeClient from './HomeClient';

const BASE_URL = 'https://riznetofficial.com/';

export const metadata: Metadata = {
  title: 'Riz.Net — Certified Electronics Repair in Jakarta | Mobile, Laptop & PC',
  description:
    'ATEI-certified technician offering OEM-grade repairs for smartphones, laptops, and PCs in Central Jakarta. Transparent diagnostics, genuine parts, 30-day warranty. ESD-safe facility.',
  keywords: [
    'servis hp jakarta',
    'service laptop cepat',
    'perbaikan motherboard',
    'ganti ssd',
    'hp restart sendiri',
    'laptop panas',
    'data recovery',
    'riz.net web dev',
    'Full-Stack Developer',
    'Cybersecurity',
    'Software Engineer',
    'Practitioner',
    'Rizelwin Haner Profile',
    'Professional tech services in Jakarta',
    'Professional',
    'building secure',
    'scalable applications',
    'modern technologies',
    'modern web',
    'modern',
    'jasa web',
    'jasa web murah',
    'jasa service',
    'next js app',
    'next js app route',
    'riz gates',
    'Rizelwin Haner',
    'riz.net',
    'riznet',
    'riz.net official',
    'riz.net service',
    'riz.net service komputer',
    'riz.net service hp',
    'riz.net service laptop',
    'riznetofficial',
    'teknisi jakarta',
    'service 24 jam',
    'garansi perbaikan elektronik',
    'servis laptop jakarta pusat',
    'teknisi hp profesional',
  ],
  authors: [{ name: 'Rizelwinhaner', url: BASE_URL }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: BASE_URL,
    languages: {
      'en-US': BASE_URL,
      'id-ID': BASE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en-US',
    siteName: 'Riz.Net Official',
    title: 'Riz.Net — Certified Mobile, Laptop & PC Repair',
    description:
      'ATEI-certified electronics repair service in Jakarta. Transparent diagnostics, genuine OEM parts, and 30-day warranty. On-site & in-shop support within 15 km of Central Jakarta.',
    url: BASE_URL,
    images: [
      {
        url: `${BASE_URL}/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Riz.Net — ATEI-Certified Electronics Repair in Jakarta',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Riz.Net — Phone, Laptop & PC Repair in Jakarta',
    description: 'Transparent diagnostics | Genuine OEM parts | 30-day warranty',
    images: [`${BASE_URL}/og.jpg`],
  },

  other: {
    'google-site-verification': 'googlec3c421023d5084ee',
    'msvalidate.01': '"D26718D4023A318498ED18A41D34A310"',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ElectronicsStore',
      '@id': `${BASE_URL}#business`,
      name: 'Riz.Net',
      url: BASE_URL,
      telephone: '+6282257660240',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Melati No.10',
        addressLocality: 'Jakarta Pusat',
        addressCountry: 'ID',
      },
      description:
        'ATEI-certified electronics repair service for smartphones, laptops, and PCs in Central Jakarta. Transparent diagnostics, genuine OEM parts, 30-day warranty.',
      serviceArea: 'Jakarta and surrounding areas (within 15 km of Central Jakarta)',
      image: `${BASE_URL}/og.jpg`,
      founder: { '@id': '#person' },
    },
    {
      '@type': 'Person',
      '@id': '#person',
      name: 'Rizelwinhaner',
      jobTitle: 'ATEI-Certified Electronics Technician',
      worksFor: { '@id': '#business' },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'Sertifikasi Teknisi Elektronika Profesional',
        recognizedBy: {
          '@type': 'Organization',
          name: 'Asosiasi Teknisi Elektronika Indonesia (ATEI)',
        },
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>

      <Script id="structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>
      <HomeClient/>
    </>
  );
}