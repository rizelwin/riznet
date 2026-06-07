'use client';

import Script from 'next/script';

const BASE_URL = 'https://riznetofficial.com';

const PRICING_TIERS = [
  {
    name: 'Personal Site',
    description: 'For individuals & portfolios',
    priceIDR: 500000,
    priceUSD: 30,
    imageSlug: 'personal-site',
    features: ['1–3 static pages', 'Mobile-responsive design', 'Basic SEO & Open Graph', 'WhatsApp CTA button', '1 month free maintenance'],
  },
  {
    name: 'Starter UMKM',
    description: 'For local shops & small businesses',
    priceIDR: 1250000,
    priceUSD: 75,
    imageSlug: 'starter-umkm',
    features: ['Up to 5 pages', 'Contact form + auto WhatsApp', 'Google Analytics integration', 'Weekly backup', 'Free consultation'],
  },
  {
    name: 'UMKM Pro',
    description: 'For growing Indonesian SMEs',
    priceIDR: 2500000,
    priceUSD: 150,
    imageSlug: 'umkm-pro',
    features: ['6+ dynamic pages', 'Blog with technical articles', 'Booking system → WhatsApp', 'AdSense-ready', '2 months maintenance + daily backup'],
  },
  {
    name: 'Business Web App',
    description: 'For startups & professionals',
    priceIDR: 7500000,
    priceUSD: 450,
    imageSlug: 'business-web-app',
    features: ['Next.js 16 + Supabase backend', 'User authentication', 'Admin dashboard', 'Comment moderation', 'SSL + 3 months support'],
  },
  {
    name: 'Advanced SaaS',
    description: 'For mid-sized companies',
    priceIDR: 15000000,
    priceUSD: 900,
    imageSlug: 'advanced-saas',
    features: ['Real-time data sync', 'Role-based access control', 'Activity audit logs', 'AI FAQ (RizBot Lite)', 'Basic DevOps setup'],
  },
  {
    name: 'Enterprise Platform',
    description: 'For corporations & institutions',
    priceIDR: 45000000,
    priceUSD: 2700,
    imageSlug: 'enterprise-platform',
    features: ['Microservices architecture', 'Custom hardware API (e.g., diagnostics)', '24/7 monitoring', '99.9% SLA', 'CI/CD pipeline'],
  },
  {
    name: 'Custom Enterprise+',
    description: 'Tailored solutions on demand',
    priceIDR: 100000000,
    priceUSD: 6000,
    imageSlug: 'custom-enterprise',
    features: ['Dedicated infra (AWS / Vercel Pro)', 'GDPR & ISO 27001 readiness', 'On-site Jakarta support (optional)', 'Full-stack + hardware integration', 'Long-term partnership model'],
  },
];

export default function BusinessSchema() {
  const products = PRICING_TIERS.map((tier) => ({
    '@type': 'Product',
    '@id': `${BASE_URL}/subscribe#${tier.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: tier.name,
    description: tier.description,
    image: `${BASE_URL}/og/${tier.imageSlug}.jpg`,
    offers: {
      '@type': 'Offer',
      price: tier.priceIDR,
      priceCurrency: 'IDR',
      priceValidUntil: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      url: `${BASE_URL}/subscribe`,
      seller: {
        '@type': 'Organization',
        name: 'Riz.Net Official',
        url: BASE_URL,
      },
    },
    additionalProperty: tier.features.map((feat) => ({
      '@type': 'PropertyValue',
      name: 'Feature',
      value: feat,
    })),
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ElectronicsStore',
        '@id': `${BASE_URL}#business`,
        name: 'Riz.Net Official',
        legalName: 'CV Rizelwinhaner Teknologi',
        description:
          'Professional electronics repair and full-stack web development services in Jakarta. Specializing in smartphones, laptops, PCs, cybersecurity, and modern web applications. 2-month hardware warranty, free diagnostics, 24/7 WhatsApp support.',
        alternateName: 'Jasa Servis HP, Laptop & Pengembangan Web Profesional',
        url: BASE_URL,
        telephone: '+6282257660240',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jl. Melati No.10',
          addressLocality: 'Jakarta Pusat',
          addressRegion: 'DKI Jakarta',
          postalCode: '10110',
          addressCountry: 'ID',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: -6.1823,
          longitude: 106.8428,
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        priceRange: 'Rp50.000 – Rp100.000.000+',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: 4.9,
          bestRating: 5,
          reviewCount: 87,
        },
        sameAs: [
          'https://wa.me/6282257660240',
          'https://www.instagram.com/rizelwinhaner',
          'https://www.tiktok.com/@rizelwinhaner',
          'https://www.youtube.com/@rizelwinhanerjr',
          'https://www.facebook.com/Mazrizzzzz',
        ],
        founder: {
          '@type': 'Person',
          name: 'RizelWinhaner',
          jobTitle: 'ATEI-Certified Electronics Technician & Full-Stack Developer',
        },
      },
      ...products,
    ],
  };

  return (
    <Script
      id="business-schema-with-pricing"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}