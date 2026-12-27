// app/(main)/jasa-website-murah-cepat-amanah/page.tsx
import { Metadata } from 'next';
import JasaWebsiteClient from './JasaWebsiteClient';
import GlobalSchema from '@/components/schema/GlobalSchema';

export const metadata: Metadata = {
  title: 'Affordable, Fast & Trusted Web Services by Rizelwinhaner | Riz.Net Official',
  description: 'Looking for cheap, fast, and trusted website services? Rizelwinhaner provides professional web development solutions with integrity. Get your site built quickly without compromising quality.',
  keywords: [
    'jasa website murah',
    'jasa website cepat',
    'jasa website amanah',
    'Rizelwinhaner',
    'affordable web development',
    'fast website creation',
    'trusted web developer',
    'Riz.Net Official'
  ],
  alternates: {
    canonical: 'https://riznetofficial.com/jasa-website-murah-cepat-amanah',
  },
};

export default function JasaWebsitePage() {
  return (
    <>
      <GlobalSchema/>
      <JasaWebsiteClient/>
    </>
  );
}