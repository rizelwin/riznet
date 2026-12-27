// components/schema/RizelwinhanerProfileSchema.tsx
import Script from 'next/script';
import { RIZGATES_SEO_TAGS } from '@/lib/constants/seo-tags';

const BASE_URL = 'https://riznetofficial.com';

export default function RizelwinhanerProfileSchema() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${BASE_URL}/rizelwinhaner#person`,
        'name': 'Rizelwinhaner',
        'alternateName': ['Rizgates', 'Riz Elwinhaner'],
        'url': `${BASE_URL}/rizelwinhaner`,
        'image': `${BASE_URL}/og/foto-teknisi.webp`,
        'jobTitle': 'Founder, Lead Technician & Full-Stack Developer',
        'worksFor': {
          '@type': 'Organization',
          '@id': `${BASE_URL}#organization`,
          'name': 'Riz.Net Official',
          'legalName': 'CV Rizelwinhaner Teknologi',
          'url': BASE_URL
        },
        'description': '24-year-old tech founder specializing in fast, cheap, and professional web development services, as well as expert hardware repair for smartphones, laptops, and PCs.',
        'knowsAbout': [
          ...RIZGATES_SEO_TAGS.visible,
          'Jasa Web Cepat Murah Profesional',
          'Service HP Jakarta',
          'Service Laptop Terpercaya',
          'Next.js Development',
          'Hardware Micro-soldering'
        ],
        'sameAs': [
          'https://wa.me/6282257660240',
          'https://www.instagram.com/rizelwinhaner',
          'https://github.com/rizelwinhaner',
          'https://www.linkedin.com/company/riznet-official'
        ],
        'makesOffer': [
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'Jasa Pembuatan Website Cepat, Murah, dan Profesional',
              'serviceType': 'Web Development',
              'provider': { '@type': 'Person', 'name': 'Rizelwinhaner' },
              'areaServed': 'Global',
              'description': 'Professional full-stack web development using Next.js 16, tailored for speed and affordability.'
            }
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'Service HP, Laptop, PC, dan Elektronik Bergaransi',
              'serviceType': 'Electronics Repair',
              'provider': { '@type': 'Person', 'name': 'Rizelwinhaner' },
              'areaServed': ['ID', 'Jakarta'],
              'description': 'Expert hardware repair, data recovery, and maintenance for all electronic devices with 2-month warranty.'
            }
          }
        ]
      },
      {
        '@type': 'ProfilePage',
        '@id': `${BASE_URL}/rizelwinhaner#webpage`,
        'url': `${BASE_URL}/rizelwinhaner`,
        'name': 'Rizelwinhaner - Founder Riz.Net Official | Jasa Web & Service Elektronik',
        'description': 'Meet Rizelwinhaner, the mind behind Riz.Net Official. Expert in professional web development and trusted electronics repair services in Indonesia.',
        'mainEntity': {
          '@type': 'Person',
          '@id': `${BASE_URL}/rizelwinhaner#person`
        },
        'breadcrumb': {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            {
              '@type': 'ListItem',
              'position': 1,
              'name': 'Home',
              'item': BASE_URL
            },
            {
              '@type': 'ListItem',
              'position': 2,
              'name': 'Rizelwinhaner',
              'item': `${BASE_URL}/rizelwinhaner`
            }
          ]
        }
      }
    ]
  };

  return (
    <Script
      id="rizelwinhaner-profile-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}