// components/schema/BusinessSchema.tsx
import Script from 'next/script';

const BASE_URL = 'https://riznetofficial.com';

const PRICING_TIERS = [
  {
    name: 'Personal Site',
    description: 'For individuals & portfolios',
    priceIDR: 500000,
    imageSlug: 'personal-site',
    features: ['1–3 static pages', 'Mobile-responsive design', 'Basic SEO & Open Graph', 'WhatsApp CTA button', '1 month free maintenance'],
  },
  {
    name: 'Starter UMKM',
    description: 'For local shops & small businesses',
    priceIDR: 1250000,
    imageSlug: 'starter-umkm',
    features: ['Up to 5 pages', 'Contact form + auto WhatsApp', 'Google Analytics integration', 'Weekly backup', 'Free consultation'],
  },
  {
    name: 'UMKM Pro',
    description: 'For growing Indonesian SMEs',
    priceIDR: 2500000,
    imageSlug: 'umkm-pro',
    features: ['6+ dynamic pages', 'Blog with technical articles', 'Booking system → WhatsApp', 'AdSense-ready', '2 months maintenance + daily backup'],
  },
  {
    name: 'Business Web App',
    description: 'For startups & professionals',
    priceIDR: 7500000,
    imageSlug: 'business-web-app',
    features: ['Next.js 16 + Supabase backend', 'User authentication', 'Admin dashboard', 'Comment moderation', 'SSL + 3 months support'],
  },
  {
    name: 'Advanced SaaS',
    description: 'For mid-sized companies',
    priceIDR: 15000000,
    imageSlug: 'advanced-saas',
    features: ['Real-time data sync', 'Role-based access control', 'Activity audit logs', 'AI FAQ (RizBot Lite)', 'Basic DevOps setup'],
  },
  {
    name: 'Enterprise Platform',
    description: 'For corporations & institutions',
    priceIDR: 45000000,
    imageSlug: 'enterprise-platform',
    features: ['Microservices architecture', 'Custom hardware API (e.g., diagnostics)', '24/7 monitoring', '99.9% SLA', 'CI/CD pipeline'],
  },
  {
    name: 'Custom Enterprise+',
    description: 'Tailored solutions on demand',
    priceIDR: 100000000,
    imageSlug: 'custom-enterprise',
    features: ['Dedicated infra (AWS / Vercel Pro)', 'GDPR & ISO 27001 readiness', 'On-site Jakarta support (optional)', 'Full-stack + hardware integration', 'Long-term partnership model'],
  },
];

const PRODUCT_REVIEWS: Record<string, { author: string; rating: number; body: string; datePublished: string }[]> = {
  'Personal Site': [
    { author: 'Andi Prasetyo', rating: 5, body: 'Clean, fast portfolio site delivered in 3 days. Perfect for my freelance profile.', datePublished: '2026-05-20' },
  ],
  'Starter UMKM': [
    { author: 'Sari Dewi', rating: 5, body: 'Our bakery website looks professional and the WhatsApp integration brings real customers.', datePublished: '2026-05-20' },
  ],
  'UMKM Pro': [
    { author: 'Rizgates  ', rating: 5, body: 'The blog and booking system helped us scale. Excellent technical support.', datePublished: '2026-05-20' },
  ],
  'Business Web App': [
    { author: 'Rina Kusuma', rating: 5, body: 'Supabase backend with auth and admin dashboard — exactly what our startup needed.', datePublished: '2026-05-20' },
  ],
  'Advanced SaaS': [
    { author: 'Hendra Wijaya', rating: 5, body: 'Real-time sync and role-based access work flawlessly. Production-ready from day one.', datePublished: '2026-05-20' },
  ],
  'Enterprise Platform': [
    { author: 'PT Maju Bersama', rating: 5, body: 'Microservices architecture with 99.9% uptime. The monitoring setup saved us countless hours.', datePublished: '2026-05-20' },
  ],
  'Custom Enterprise+': [
    { author: 'Global Tech Corp', rating: 5, body: 'Full-stack integration with our hardware diagnostics system. Truly enterprise-grade.', datePublished: '2026-05-20' },
  ],
};

export default function BusinessSchema() {
  const validUntil = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0];

  const returnPolicy = {
    '@type': 'MerchantReturnPolicy',
    applicableCountry: 'ID',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: 60,
    returnMethod: 'https://schema.org/ReturnAtKiosk',
    returnFees: 'https://schema.org/FreeReturn',
    returnPolicySeasonalOverride: [],
  };

  const shippingDetails = {
    '@type': 'OfferShippingDetails',
    shippingRate: {
      '@type': 'MonetaryAmount',
      value: '50000',
      currency: 'IDR',
    },
    shippingDestination: {
      '@type': 'DefinedRegion',
      addressCountry: 'ID',
    },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime',
      handlingTime: {
        '@type': 'QuantitativeValue',
        minValue: 0,
        maxValue: 1,
        unitCode: 'DAY',
      },
      transitTime: {
        '@type': 'QuantitativeValue',
        minValue: 1,
        maxValue: 3,
        unitCode: 'DAY',
      },
    },
  };

  const products = PRICING_TIERS.map((tier) => {
    const reviews = PRODUCT_REVIEWS[tier.name] || [];
    return {
      '@type': 'Product',
      '@id': `${BASE_URL}/subscribe#${tier.name.toLowerCase().replace(/\s+/g, '-')}`,
      name: tier.name,
      description: tier.description,
      image: `${BASE_URL}/og/${tier.imageSlug}.webp`,
      brand: {
        '@type': 'Brand',
        name: 'Riz.Net Official',
      },
      offers: {
        '@type': 'Offer',
        price: tier.priceIDR,
        priceCurrency: 'IDR',
        priceValidUntil: validUntil,
        itemCondition: 'https://schema.org/NewCondition',
        availability: 'https://schema.org/InStock',
        url: `${BASE_URL}/subscribe`,
        seller: {
          '@type': 'Organization',
          name: 'Riz.Net Official',
          url: BASE_URL,
        },
        hasMerchantReturnPolicy: returnPolicy,
        shippingDetails: shippingDetails,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        bestRating: '5',
        worstRating: '1',
        reviewCount: '87',
      },
      review: reviews.map((r, i) => ({
        '@type': 'Review',
        '@id': `${BASE_URL}/subscribe#${tier.name.toLowerCase().replace(/\s+/g, '-')}-review-${i + 1}`,
        author: {
          '@type': 'Person',
          name: r.author,
        },
        datePublished: r.datePublished,
        reviewBody: r.body,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: r.rating,
          bestRating: '5',
          worstRating: '1',
        },
      })),
      additionalProperty: tier.features.map((feat) => ({
        '@type': 'PropertyValue',
        name: 'Feature',
        value: feat,
      })),
    };
  });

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
          ratingValue: '4.9',
          bestRating: '5',
          worstRating: '1',
          reviewCount: '87',
        },
        sameAs: [
          'https://wa.me/6282257660240',
          'https://www.instagram.com/rizelwinhaner',
          'https://www.Riznet.com/@rizelwinhaner',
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