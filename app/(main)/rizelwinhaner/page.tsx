// app/(main)/rizelwinhaner/page.tsx
import { Metadata } from 'next';
import GlobalSchema from '@/components/schema/GlobalSchema';
import RizelwinhanerProfileSchema from '@/components/schema/RizelwinhanerProfileSchema'; 
import RizelwinhanerClient from './RizelwinhanerClient';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: "Rizelwinhaner - Founder Riz.Net Official | Full-Stack Architect & Hardware Engineer",
  description: "Official profile of Rizelwinhaner. Enterprise full-stack architect and certified hardware engineer based in Jakarta. Specializing in scalable web systems, cybersecurity, and advanced electronics repair.",
  keywords: "Rizelwinhaner, Riz Net Official, Full Stack Developer Jakarta, Hardware Engineer Indonesia, Web Architect, Tech Repair Expert",
  authors: [{ name: "Rizelwinhaner", url: `${BASE_URL}/rizelwinhaner` }],
  robots: { 
    index: true, 
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
  alternates: {
    canonical: `${BASE_URL}/rizelwinhaner`,
    languages: {
      'en-US': `${BASE_URL}/rizelwinhaner`,
      'id-ID': `${BASE_URL}/rizelwinhaner`,
      'x-default': `${BASE_URL}/rizelwinhaner`,
    },
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    siteName: 'Riz.Net Official',
    title: 'Rizelwinhaner - Tech Architect & Engineer | Riz.Net Official',
    description: 'Meet the mind behind Riz.Net Official. Bridging hardware engineering with enterprise software architecture.',
    url: `${BASE_URL}/rizelwinhaner`,
    images: [
      {
        url: `${BASE_URL}/profiles.webp`,
        width: 800,
        height: 1000,
        alt: 'Rizelwinhaner Profile Photo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Rizelwinhaner - Tech Architect',
    description: 'Enterprise full-stack architect and certified hardware engineer.',
    images: [`${BASE_URL}/profiles.webp`],
  },
};

export default function RizelwinhanerPage() {
  return (
    <>
      <GlobalSchema/>
      <RizelwinhanerProfileSchema/>
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Rizelwinhaner",
            "jobTitle": "Founder & Full-Stack Architect",
            "worksFor": {
              "@type": "Organization",
              "name": "Riz.Net Official",
              "url": BASE_URL
            },
            "url": `${BASE_URL}/rizelwinhaner`,
            "sameAs": [
              "https://github.com/rizelwinhaner",
              "https://linkedin.com/company/riznet-official",
              "https://twitter.com/rizelwinhaner",
              "https://instagram.com/rizelwinhaner"
            ],
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Jl. Melati No.10",
              "addressLocality": "Jakarta Pusat",
              "postalCode": "10110",
              "addressCountry": "ID"
            }
          })
        }}
      />
      
      <RizelwinhanerClient/>
    </>
  );
}