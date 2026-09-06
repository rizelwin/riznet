import type { Metadata } from 'next';
import CareersClient from './CareersClient';

export const metadata: Metadata = {
  title: 'Karir - Bergabung dengan Riz.Net Official',
  description: 'Temukan posisi karir menarik di Riz.Net Official. Remote-first, gaji kompetitif, dan benefit terbaik untuk berkembang bersama tim profesional.',
  keywords: ['karir', 'lowongan kerja', 'remote job', 'frontend developer', 'backend developer', 'product designer', 'devops'],
  openGraph: {
    title: 'Karir - Riz.Net Official',
    description: 'Bergabunglah dengan tim profesional kami. Remote-first, flexible, dan growth-oriented.',
    type: 'website',
  },
};

export default function CareersPage() {
  return <CareersClient/>;
}