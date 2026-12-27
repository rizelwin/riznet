import { Metadata } from 'next';
import { getAllArticles } from '@/lib/articles';
import SearchClient, { SearchArticleItem } from './SearchClient';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Pencarian Solusi & Diagnosa Teknis | Riz.Net',
  description:
    'Cari panduan perbaikan hardware, motherboard smartphone, upgrade SSD NVMe, data recovery, dan solusi troubleshooting dari teknisi Riz.Net.',
  alternates: {
    canonical: `${BASE_URL}/search`,
  },
  openGraph: {
    title: 'Pencarian Solusi & Diagnosa Teknis | Riz.Net',
    description:
      'Pusat panduan troubleshooting logic board, micro-soldering, upgrade SSD, dan penanganan kerusakan perangkat.',
    url: `${BASE_URL}/search`,
    siteName: 'Riz.Net Engineering & Tech Solutions',
    images: [
      {
        url: `${BASE_URL}/og.webp`,
        width: 1200,
        height: 630,
        alt: 'Pusat Pencarian Solusi Riz.Net',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pusat Diagnosa & Solusi Teknis | Riz.Net',
    description:
      'Database solusi perbaikan hardware & software komputer, laptop, dan smartphone.',
    images: [`${BASE_URL}/og.webp`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function SearchPage() {
  const rawArticles = getAllArticles();

  const initialArticles: SearchArticleItem[] = rawArticles.map((art) => ({
    id: art.id || art.slug,
    title: art.title,
    slug: art.slug,
    tags: Array.isArray(art.tags) ? art.tags : [],
    date: art.date,
    excerpt: art.excerpt || art.description || '',
    author: art.author || 'Rizel Winhaner',
    readingTime: art.readingTime || 5,
    category: art.category || 'Teknis',
    badge: art.badge,
    thumbnail: art.thumbnail || art.ogImage || `/og/${art.slug}.webp`,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Riz.Net Knowledge Base',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SearchClient initialArticles={initialArticles} />
    </>
  );
}
