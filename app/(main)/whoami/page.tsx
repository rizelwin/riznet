// app/whoami/page.tsx
import { getAllTags } from '@/lib/constants/seo-tags';
import GlobalSchema from '@/components/schema/GlobalSchema';
import BusinessSchema from '@/components/schema/BusinessSchema';
import LocalSchema from '@/components/schema/LocalSchema';
import WhoAmIClient from './WhoAmIClient';

export default function WhoAmIPage() {
  const allTags = getAllTags();

  return (
    <>
      <GlobalSchema/>
      <BusinessSchema/>
      <LocalSchema/>
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Riz Elwinhaner",
            "alternateName": "Rizgates",
            "url": "https://riznetofficial.com/who-am-i",
            "image": "https://riznetofficial.com/og/foto-teknisi.webp",
            "jobTitle": "Founder & Lead Technician",
            "worksFor": {
              "@type": "Organization",
              "name": "Riz.Net Official",
              "url": "https://riznetofficial.com"
            },
            "description": "24-year-old tech founder, hardware technician, and full-stack developer based in Indonesia. Creator of Riz.Net Official and technical content writer specializing in Next.js, hardware repair, and cybersecurity.",
            "knowsAbout": allTags,
            "sameAs": [
              "https://riznetofficial.com/author/rizelwinhaner",
              "https://wa.me/6282257660240"
            ],
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Jakarta",
              "addressCountry": "ID"
            }
          })
        }}
      />

      <WhoAmIClient/>
    </>
  );
}