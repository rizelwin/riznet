
import type { Metadata } from 'next';
import SurveyClient from './SurveyClient';

export const metadata: Metadata = {
  title: 'Survei Pengunjung | RizNet',
  description:
    'Portal survei pengunjung RizNet. Bantu kami meningkatkan kualitas layanan melalui partisipasi Anda.',
  alternates: {
    canonical: 'https://riznetofficial.com/survei-riznet',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Survei Pengunjung | RizNet',
    description:
      'Berpartisipasilah dalam survei pengunjung RizNet.',
    url: 'https://riznetofficial.com/survei-riznet',
    siteName: 'RizNet',
    type: 'website',
  },
};

export default function SurveyPage() {
  return <SurveyClient />;
}
