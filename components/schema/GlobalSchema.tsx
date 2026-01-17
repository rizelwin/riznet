import Script from 'next/script';

const BASE_URL = 'https://riznet-official.vercel.app';

export default function GlobalSchema() {
  return (
    <Script
      id="global-org-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Riz.Net Official',
            legalName: 'CV Rizelwinhaner Teknologi',
            url: BASE_URL,
            logo: `${BASE_URL}/icon.svg`,
            image: `${BASE_URL}/og/homepage-og.jpg`,
            description:
              'Professional electronics repair and full-stack web development services based in Jakarta, serving Indonesia and global clients. Specializing in smartphone/laptop hardware repair, secure Next.js applications, cybersecurity, and AI-powered solutions.',
            alternateName: 'Jasa Servis HP, Laptop & Pengembangan Web Profesional di Jakarta',
            sameAs: [
              'https://www.instagram.com/rizelwinhaner',
              'https://www.tiktok.com/@rizelwinhaner',
              'https://www.youtube.com/@rizelwinhanerjr',
              'https://www.facebook.com/Mazrizzzzz',
              'https://wa.me/6282257660240',
            ],
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'Customer Support',
              telephone: '+6282257660240',
              email: 'rizelwinhaner@gmail.com',
              availableLanguage: ['en', 'id'],
            },
 
            areaServed: [
              'ID', 'Jakarta', 'Jawa Barat', 'Jawa Timur', 'Bandung', 'Surabaya', 'Depok', 'Bekasi',
 
              'US', 'New York', 'Chicago', 'Alabama', 'California', 'Texas',

              'SG', 'Singapore', 'MY', 'TH', 'PH', 'AU', 'GB', 'DE', 'FR', 'JP',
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
                  description: 'Professional repair of smartphones, laptops, and PCs with 2-month warranty, free diagnostics, and data backup.',
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Full-Stack Web Development (Next.js, TypeScript, Supabase)',
                  serviceType: 'Web Development',
                  provider: { '@type': 'Organization', name: 'Riz.Net Official' },
                  areaServed: ['ID', 'US', 'SG', 'Global'],
                  description: 'Modern, secure, and scalable web applications built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.',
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
                  description: 'Security audits, threat modeling, and secure coding practices for startups and enterprises.',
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
                  description: 'Custom AI chatbots, automation scripts, and intelligent support systems for businesses.',
                },
              },
            ],

            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'RizelWinhaner Portfolio & Services',
              url: `${BASE_URL}/subscribe`,
              description: 'Explore my full portfolio, client testimonials, and service offerings.',
            },
            founder: {
              '@type': 'Person',
              name: 'Rizel Winhaner',
              jobTitle: 'ATEI-Certified Electronics Technician & Full-Stack Developer',
              worksFor: { '@type': 'Organization', name: 'Riz.Net Official' },
            },
          },
          null,
          0
        ),
      }}
    />
  );
}