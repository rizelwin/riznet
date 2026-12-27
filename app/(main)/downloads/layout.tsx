// app/downloads/layout.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Download Center - Official Technician Tools & Drivers | Riz.Net',
  description: 'Download official software, drivers, and tools for electronic repair technicians. All links verified and 100% legal from official sources. Windows, BIOS, mobile tools, data recovery, and more.',
  keywords: [
    'technician tools download',
    'official drivers download',
    'laptop repair software',
    'smartphone repair tools',
    'free technician software',
    'bios update tools',
    'data recovery software',
    'windows tools download',
    'ADB download',
    'Odin download samsung',
  ],
  openGraph: {
    title: 'Download Center - Official Technician Tools',
    description: 'Curated collection of official software and drivers for electronic repair technicians',
    type: 'website',
    images: ['/og/download-center.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function DownloadsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}