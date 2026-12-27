// app/(main)/portfolio/page.tsx
import { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';
import GlobalSchema from '@/components/schema/GlobalSchema';

export const metadata: Metadata = {
  title: 'Global Enterprise Portfolio & Tech Stack | Rizelwinhaner',
  description: 'Explore the enterprise-grade portfolio of Rizelwinhaner. Mastering 50+ modern frameworks, cloud architectures, and cybersecurity solutions for global clients. Next.js, Rust, AI, and beyond.',
  keywords: [
    'Rizelwinhaner portfolio',
    'enterprise web development',
    'global tech stack',
    'Next.js expert',
    'full-stack developer indonesia',
    'cloud architecture',
    'cybersecurity solutions'
  ],
  alternates: {
    canonical: 'https://riznetofficial.com/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <>
      <GlobalSchema />
      <PortfolioClient />
    </>
  );
}