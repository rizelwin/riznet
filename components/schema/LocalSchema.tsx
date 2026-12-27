//components/schema/LocalSchema.tsx
import Script from 'next/script';

const BASE_URL = 'https://riznetofficial.com';

const BUSINESS_DATA = {
  name: 'Riz.Net Official',
  legalName: 'CV Rizelwinhaner Teknologi',
  description:
    'Professional electronics repair and full-stack web development services in Jakarta. Specializing in smartphones, laptops, PCs, cybersecurity, and modern web applications. 2-month hardware warranty, free diagnostics, 24/7 WhatsApp support. Trusted by 5000+ customers across Indonesia.',
  alternateName: 'Jasa Servis HP, Laptop & Pengembangan Web Profesional',
  url: BASE_URL,
  telephone: '+6282257660240',
  email: 'rizelwinhaner@gmail.com',
  address: {
    streetAddress: 'Jl. Melati No.10',
    addressLocality: 'Jakarta Pusat',
    addressRegion: 'DKI Jakarta',
    postalCode: '10110',
    addressCountry: 'ID',
  },
  geo: { latitude: -6.1823, longitude: 106.8428 },
  priceRange: 'Rp50.000 – Rp1.000.000',
  serviceRadius: 15000,
  ratingValue: 4.9,
  reviewCount: 87,
  hasCredential: 'Sertifikasi Teknisi Elektronika Profesional',
};

const generateBusinessJsonLd = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ElectronicsStore',
      '@id': `${BASE_URL}#local-business`,
      name: BUSINESS_DATA.name,
      legalName: BUSINESS_DATA.legalName,
      description: BUSINESS_DATA.description,
      alternateName: BUSINESS_DATA.alternateName,
      url: BUSINESS_DATA.url,
      telephone: BUSINESS_DATA.telephone,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Support',
        telephone: BUSINESS_DATA.telephone,
        email: BUSINESS_DATA.email,
        availableLanguage: ['id', 'en'],
        areaServed: 'ID-JK',
      },
      address: {
        '@type': 'PostalAddress',
        ...BUSINESS_DATA.address,
      },
      geo: {
        '@type': 'GeoCoordinates',
        ...BUSINESS_DATA.geo,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
      priceRange: BUSINESS_DATA.priceRange,
      serviceArea: {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          ...BUSINESS_DATA.geo,
        },
        geoRadius: BUSINESS_DATA.serviceRadius,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: BUSINESS_DATA.ratingValue,
        bestRating: 5,
        worstRating: 1,
        reviewCount: BUSINESS_DATA.reviewCount,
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
        name: 'Rizelwinhaner',
        jobTitle: 'ATEI-Certified Electronics Technician & Full-Stack Developer',
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: BUSINESS_DATA.hasCredential,
          credentialCategory: 'Professional Certification',
          recognizedBy: {
            '@type': 'Organization',
            name: 'Asosiasi Teknisi Elektronika Indonesia (ATEI)',
          },
        },
      },
      makesOffer: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Smartphone & Laptop Hardware Repair',
            serviceType: 'Electronics Repair',
            provider: { '@type': 'Organization', name: BUSINESS_DATA.name },
            areaServed: ['ID', 'Jakarta', 'Jawa Barat', 'Jawa Timur'],
            description: 'Professional repair of smartphones, laptops, and PCs with 2-month warranty, free diagnostics, and data backup. Serving 5000+ customers in Indonesia.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full-Stack Web Development (Next.js, TypeScript, Supabase)',
            serviceType: 'Web Development',
            provider: { '@type': 'Organization', name: BUSINESS_DATA.name },
            areaServed: ['ID', 'US', 'SG', 'Global'],
            description: 'Modern, secure, and scalable web applications built with Next.js 16, TypeScript, Tailwind CSS, and Supabase. Trusted by 5000+ developers worldwide.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Cybersecurity Consultation & Secure Application Architecture',
            serviceType: 'Cybersecurity Services',
            provider: { '@type': 'Organization', name: BUSINESS_DATA.name },
            areaServed: ['ID', 'US', 'SG', 'Global'],
            description: 'Security audits, threat modeling, and secure coding practices for startups and enterprises.',
          },
        },
      ],
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'ID',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 60,
        returnMethod: 'https://schema.org/ReturnAtKiosk',
        returnFees: 'https://schema.org/FreeReturn',
      },
      shippingDetails: {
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
      },
    },
  ],
});

export default function LocalSchema() {
  const jsonLd = generateBusinessJsonLd();

  return (
    <Script
      id="local-business-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}