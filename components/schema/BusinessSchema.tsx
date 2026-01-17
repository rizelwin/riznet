'use client';

import Script from 'next/script';

const BASE_URL = 'https://riznet-official.vercel.app';

const BUSINESS_DATA = {
  name: 'Riz.Net Official',
  legalName: 'CV Rizelwinhaner Teknologi',
  description:
    'Professional electronics repair and full-stack web development services in Jakarta. Specializing in smartphones, laptops, PCs, cybersecurity, and modern web applications. 2-month hardware warranty, free diagnostics, 24/7 WhatsApp support.',
  alternateName: 'Jasa Servis HP, Laptop & Pengembangan Web Profesional',
  url: BASE_URL,
  telephone: '+6282257660240',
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

export default function BusinessSchema({
  type = 'business',
}: {
  type?: 'business' | 'review';
}) {
  let jsonLd = null;

  if (type === 'business') {
    jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ElectronicsStore',
          name: BUSINESS_DATA.name,
          legalName: BUSINESS_DATA.legalName,
          description: BUSINESS_DATA.description,
          alternateName: BUSINESS_DATA.alternateName,
          url: BUSINESS_DATA.url,
          telephone: BUSINESS_DATA.telephone,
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
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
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
            'https://www.tiktok.com/@rizelwinhaner',
            'https://www.youtube.com/@rizelwinhanerjr',
            'https://www.facebook.com/Mazrizzzzz',
          ],
          founder: {
            '@type': 'Person',
            name: 'Rizel Winhaner',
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
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Full-Stack Web Development (Next.js, TypeScript, Supabase)',
                serviceType: 'Web Development',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Cybersecurity Consultation & Secure Application Architecture',
                serviceType: 'Cybersecurity Services',
              },
            },
          ],
        },
      ],
    };
  } else if (type === 'review') {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Review',
      itemReviewed: {
        '@type': 'ElectronicsStore',
        name: BUSINESS_DATA.name,
        url: BUSINESS_DATA.url,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: BUSINESS_DATA.ratingValue,
        bestRating: 5,
      },
      author: { '@type': 'Person', name: 'Customer' },
      reviewBody:
        'Fast service, professional technician, and 2-month warranty is very helpful. Data safe, repair completed in 1-2 hours.',
      datePublished: new Date().toISOString().split('T')[0],
    };
  }

  if (!jsonLd) return null;

  return (
    <Script
      id={`schema-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd, null, 0) }}
    />
  );
}