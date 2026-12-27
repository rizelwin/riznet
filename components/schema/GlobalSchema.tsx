// components/schema/GlobalSchema.tsx
import Script from 'next/script';

const BASE_URL = 'https://riznetofficial.com';

export default function GlobalSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}#organization`,
    name: 'Riz.Net Official',
    legalName: 'CV Rizelwinhaner Teknologi',
    url: BASE_URL,
    logo: `${BASE_URL}/icon.webp`,
    image: `${BASE_URL}/og/homepage-og.webp`,
    description:
      'Enterprise-grade web development and electronics repair services. Trusted by 5000+ clients globally. Specializing in Next.js 16, TypeScript, React, Supabase, Tailwind CSS, cybersecurity, and AI-powered solutions.',
    alternateName: 'Jasa Servis HP, Laptop & Pengembangan Web Profesional di Jakarta',
    slogan: 'Enterprise Solutions for Global Developers',
    foundingDate: '2021',
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      minValue: 50,
      maxValue: 200,
    },
    sameAs: [
      'https://www.instagram.com/rizelwinhaner',
      'https://www.Riznet.com/@rizelwinhaner',
      'https://www.youtube.com/@rizelwinhanerjr',
      'https://www.facebook.com/Mazrizzzzz',
      'https://wa.me/6282257660240',
      'https://github.com/rizelwinhaner',
      'https://www.linkedin.com/company/riznet-official',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'Customer Support',
        telephone: '+6282257660240',
        email: 'rizelwinhaner@gmail.com',
        availableLanguage: ['en', 'id', 'zh', 'ja', 'ko'],
        areaServed: 'Global',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'Technical Support',
        email: 'supportriznetofficial@gmail.com',
        availableLanguage: ['en', 'id'],
        areaServed: 'Global',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'Sales',
        email: 'adminriznetofficial@gmail.com',
        availableLanguage: ['en', 'id'],
        areaServed: 'Global',
      },
    ],
    areaServed: [
      { '@type': 'Country', name: 'ID' },
      { '@type': 'Country', name: 'US' },
      { '@type': 'Country', name: 'SG' },
      { '@type': 'Country', name: 'MY' },
      { '@type': 'Country', name: 'TH' },
      { '@type': 'Country', name: 'PH' },
      { '@type': 'Country', name: 'AU' },
      { '@type': 'Country', name: 'GB' },
      { '@type': 'Country', name: 'DE' },
      { '@type': 'Country', name: 'FR' },
      { '@type': 'Country', name: 'JP' },
      { '@type': 'Country', name: 'KR' },
      { '@type': 'Country', name: 'CN' },
      { '@type': 'Country', name: 'IN' },
      { '@type': 'Country', name: 'CA' },
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Smartphone & Laptop Hardware Repair',
          serviceType: 'Electronics Repair',
          provider: { '@type': 'Organization', name: 'Riz.Net Official' },
          areaServed: ['ID', 'Jakarta', 'Jawa Barat', 'Jawa Timur'],
          description: 'Professional repair of smartphones, laptops, and PCs with 2-month warranty, free diagnostics, and data backup. Serving 5000+ customers in Indonesia.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Full-Stack Web Development (Next.js 16, TypeScript, React)',
          serviceType: 'Web Development',
          provider: { '@type': 'Organization', name: 'Riz.Net Official' },
          areaServed: ['ID', 'US', 'SG', 'Global'],
          description: 'Enterprise-grade web applications built with Next.js 16, TypeScript, React 18, Tailwind CSS, Supabase, and PostgreSQL. Trusted by 5000+ developers worldwide.',
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Tech Stack',
            itemListOrder: 'https://schema.org/ItemListOrderAscending',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Next.js 16 + App Router' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'TypeScript 5.x' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'React 18 + Server Components' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tailwind CSS + shadcn/ui' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Supabase + PostgreSQL' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Prisma ORM' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Vercel Deployment' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AWS / GCP Infrastructure' } },
            ],
          },
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Cybersecurity Consultation & Secure Application Architecture',
          serviceType: 'Cybersecurity Services',
          provider: { '@type': 'Organization', name: 'Riz.Net Official' },
          areaServed: ['ID', 'US', 'SG', 'Global'],
          description: 'Security audits, threat modeling, penetration testing, and secure coding practices for startups and enterprises. ISO 27001 compliant.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI-Powered Technical Support & Automation',
          serviceType: 'AI Integration',
          provider: { '@type': 'Organization', name: 'Riz.Net Official' },
          areaServed: ['Global'],
          description: 'Custom AI chatbots, automation scripts, and intelligent support systems using OpenAI, Anthropic Claude, and custom LLMs.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'DevOps & Cloud Infrastructure',
          serviceType: 'DevOps Services',
          provider: { '@type': 'Organization', name: 'Riz.Net Official' },
          areaServed: ['Global'],
          description: 'CI/CD pipelines, Docker, Kubernetes, Terraform, and cloud infrastructure setup on AWS, GCP, and Azure.',
        },
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'RizelWinhaner Portfolio & Services',
      url: `${BASE_URL}/subscribe`,
      description: 'Explore our full portfolio, client testimonials, and service offerings. Trusted by 5000+ clients globally.',
    },
    founder: {
      '@type': 'Person',
      name: 'Rizelwinhaner',
      jobTitle: 'ATEI-Certified Electronics Technician & Full-Stack Developer',
      worksFor: { '@type': 'Organization', name: 'Riz.Net Official' },
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'ATEI Certification',
          credentialCategory: 'Professional Certification',
          recognizedBy: { '@type': 'Organization', name: 'Asosiasi Teknisi Elektronika Indonesia' },
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'AWS Certified Solutions Architect',
          credentialCategory: 'Cloud Certification',
          recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' },
        },
      ],
    },
    knowsAbout: [
      'Next.js', 'TypeScript', 'React', 'Node.js', 'Supabase', 'PostgreSQL',
      'Tailwind CSS', 'Prisma', 'Docker', 'Kubernetes', 'AWS', 'Vercel',
      'Cybersecurity', 'AI/ML', 'Full-Stack Development', 'DevOps',
    ],
  };

  return (
    <Script
      id="global-org-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}