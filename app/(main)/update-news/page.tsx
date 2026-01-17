import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';
import FallbackImage from '@/components/fallback-image';

interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  tags: string[];
  thumbnail?: string;
  readingTime: number;
  badge?: string;
}

const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'google-up-beta-resmi-google-fitur-cara-aktivasi',
    slug: 'google-up-beta-resmi-google-fitur-cara-aktivasi',
    title: 'Google UP Beta Official: Features, Activation Guide & Battery Impact',
    excerpt: 'Google UP Beta is now officially launched — new features, how to enable, and its impact on battery life. Technical review by ATEI-certified technician.',
    date: '2025-12-20',
    tags: ['google', 'android', 'update', 'beta'],
    thumbnail: '/og/google-up-beta-resmi-google-fitur-cara-aktivasi.jpg',
    readingTime: 4,
    badge: 'NEW',
  },
  {
  id: 'ram-naik-lagi-teknisi-capek-jelasin',
  slug: 'ram-naik-lagi-teknisi-capek-jelasin',
  title: 'RAM Naik Lagi? Ini Bukan Inflasi, Ini Karma Buat yang Nge-Game di Laptop Core i3!',
  excerpt: 'Harga RAM melonjak lagi — tapi apakah ini benar-benar inflasi? Atau konsekuensi dari memaksa laptop lawas seperti Core i3 untuk gaming berat? Analisis teknis oleh teknisi bersertifikasi ATEI.',
  date: '2026-01-06',
  tags: ['ram', 'hardware', 'core-i3', 'gaming'],
  thumbnail: '/og/ram-naik-lagi-teknisi-capek-jelasin.jpg',
  readingTime: 3,
  badge: 'OPINION',
  },
  {
    id: 'apa-itu-room-hp-dan-bahayanya-link-resmi-2025',
    slug: 'apa-itu-room-hp-dan-bahayanya-link-resmi-2025',
    title: 'What Is “Room HP”? Technical Explanation & Risks — Official AOSP, Qualcomm, MTK Links',
    excerpt: 'The term “Room HP” is not standard Android — here’s the technical breakdown based on AOSP, Qualcomm, & MediaTek by Riz.Net certified technician.',
    date: '2025-12-18',
    tags: ['hp', 'room', 'firmware', 'android'],
    thumbnail: '/og/apa-itu-room-hp-dan-bahayanya-link-resmi-2025.jpg',
    readingTime: 8,
    badge: 'POPULAR',
  },
  {
    id: 'windows-11-24h2-resmi-fitur',
    slug: 'windows-11-24h2-fitur-resmi-microsoft',
    title: 'Windows 11 24H2 Official Release — New Features, Specs & Impact on Older Devices',
    excerpt: 'Windows 11 24H2 is out — new features, minimum requirements, and performance impact on legacy hardware. Upgrade guide by Riz.Net technician.',
    date: '2025-12-15',
    tags: ['windows', 'update', 'microsoft'],
    thumbnail: '/og/windows-11-24h2-fitur-resmi-microsoft.jpg',
    readingTime: 5,
  },
  {
    id: 'emulator-ringan-untuk-pc-low-end-2025',
    slug: 'emulator-ringan-untuk-pc-low-end-2025-link-resmi',
    title: '3 Lightweight Emulators for Low-End PCs (2025) — Official Links & Riz.Net Lab Test',
    excerpt: 'Top lightweight emulators for low-end PCs in 2025 — tested in Riz.Net lab for performance, stability, and Windows 10/11 compatibility.',
    date: '2025-12-10',
    tags: ['emulator', 'pc', 'low-end', 'gaming'],
    thumbnail: '/og/emulator-ringan-untuk-pc-low-end-2025-link-resmi.jpg',
    readingTime: 3,
  },
  {
    id: 'laptop-lemot-setelah-update-windows',
    slug: 'laptop-lemot-setelah-update-windows',
    title: 'Laptop Sluggish After Windows Update? Causes & Fixes',
    excerpt: 'Windows updates causing slowdown? 7 root causes and technical fixes from Riz.Net — no reinstall needed.',
    date: '2025-12-05',
    tags: ['windows', 'laptop', 'performance', 'optimization'],
    thumbnail: '/og/laptop-lemot-setelah-update-windows.jpg',
    readingTime: 4,
  },
  {
    id: 'cek-keaslian-windows-office-laptop',
    slug: 'cek-keaslian-windows-office-laptop',
    title: 'How to Verify Genuine Windows & Office on Your Laptop — Complete 2025 Guide',
    excerpt: 'Step-by-step guide to verify Windows & Office authenticity — official method, no third-party tools. Includes PowerShell & Microsoft Store verification.',
    date: '2025-12-01',
    tags: ['windows', 'office', 'genuine', 'license'],
    thumbnail: '/og/cek-keaslian-windows-office-laptop.jpg',
    readingTime: 6,
  },
  {
    id: 'windows-11-25h2-resmi-fitur-bitlocker-tpm-npu-pluton',
    slug: 'windows-11-25h2-harus-upgrade-cek-syarat-tpm-npu-pluton',
    title: 'Windows 11 25H2 Official Release — BitLocker 2.0, Virtual TPM 3.0 & NPU Orchestration',
    excerpt: 'Windows 11 25H2 is officially released. Technical deep-dive by Riz.Net — CV Rizelwinhaner Technology.',
    date: '2025-12-23',
    tags: ['windows', 'tpm', 'npu', 'pluton', 'bitlocker'],
    thumbnail: '/og/windows-11-25h2-harus-upgrade-cek-syarat-tpm-npu-pluton.jpg',
    readingTime: 7,
    badge: 'Exclusive Partner',
  },
];


const BASE_URL = 'https://riznet-official.vercel.app';
const FALLBACK_OG_IMAGE = `${BASE_URL}/og.jpg`;

export const metadata: Metadata = {
  title: 'Latest Tech Updates • Riz.Net Official',
  description:
    'Latest tech updates: Google UP Beta, “Room HP”, Windows 11 24H2, lightweight emulators — technical insights by Riz.Net based on lab tests & 1,200+ repairs.',
  keywords: [
    'google up beta',
    'room hp',
    'windows 11 24h2',
    'lightweight emulator',
    'laptop slow',
    'verify windows license',
    'riz.net',
    'tech news',
  ],
  authors: [{ name: 'Rizel Winhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/update-news`,
  },
  openGraph: {
    type: 'website',
    locale: 'en-US',
    siteName: 'Riz.Net Official',
    title: 'Latest Tech Updates • Riz.Net',
    description:
      'Technical analysis of the latest updates — Google UP Beta, “Room HP”, Windows 11 24H2, and more. Accurate. No hype.',
    url: `${BASE_URL}/update-news`,
    images: [
      {
        url: FALLBACK_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Riz.Net — Latest Tech Updates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Latest Tech Updates • Riz.Net',
    description:
      'Technical reviews of the latest tech updates — Google UP Beta, Room HP, Windows 11 24H2, and more.',
    images: [FALLBACK_OG_IMAGE],
  },
};

export default function UpdateNewsPage() {
  if (NEWS_ARTICLES.length === 0) return notFound();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Latest Tech Updates',
    description: 'Technical updates reviewed by Riz.Net certified technicians',
    url: `${BASE_URL}/update-news`,
    publisher: {
      '@type': 'Organization',
      name: 'Riz.Net Official',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.svg`,
      },
    },
    hasPart: NEWS_ARTICLES.map((a) => ({
      '@type': 'TechArticle',
      headline: a.title,
      datePublished: a.date,
      image: a.thumbnail ? `${BASE_URL}${a.thumbnail}` : FALLBACK_OG_IMAGE,
      url: `${BASE_URL}/${a.slug}`,
      author: {
        '@type': 'Person',
        name: 'Rizel Winhaner',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Riz.Net Official',
        logo: {
          '@type': 'ImageObject',
          url: `${BASE_URL}/icon.svg`,
        },
      },
      articleSection: 'Technology',
      inLanguage: 'en-US',
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData, null, 0),
        }}
      />

       <main className="container py-6">

       <header className="text-center mb-6 mt-0"> {/* <-- kurangi margin-top */}
       <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2"> {/* <-- kecilkan font sedikit & kurangi margin */}
       Latest Tech Updates
       </h1>
       <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
       Latest reviews by Riz.Net technicians — based on lab tests, daily repairs, and experience with 1,200+ devices.
       <br/>
       <strong className="font-medium">Accurate. Relevant. No hype.</strong>
       </p>
      </header>

        <div className="ads-wrapper mb-8">
          <AdSlot adSlot="5725628999" format="fluid"/>
        </div>

       <section className="space-y-4">
       {NEWS_ARTICLES.map((article) => (
       <Card
       key={article.id}
        className="p-0 hover:shadow-none border-border/50 transition-shadow"
      >
       <Link href={`/${article.slug}`} className="block">
        <div className="flex gap-3 p-3 sm:p-4">
          <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden bg-gray-100 dark:bg-gray-800 border border-border/30">
            {article.thumbnail ? (
              <FallbackImage
                src={article.thumbnail}
                alt={article.title}
                width={80}
                height={80}
                className="w-full h-full object-cover"
                fallback="/og.jpg"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-[10px] text-muted-foreground px-1 text-center leading-tight">
                  Riz.Net
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-primary line-clamp-2 leading-tight mb-1">
              {article.title}
              {article.badge && (
                <span className="ml-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap align-top">
                  {article.badge}
                </span>
              )}
            </h3>

            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
              <span>•</span>
              <span>{article.readingTime} min read</span>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>

            <div className="mt-1 flex flex-wrap gap-1">
              {article.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] bg-secondary/40 text-secondary-foreground px-1.5 py-0.5 rounded"
                >
                  #{tag}
                </span>
              ))}
              </div>
             </div>
             </div>
             </Link>
            </Card>
          ))}
        </section>

        <div className="ads-wrapper my-8">
          <AdSlot adSlot="5725628999" format="fluid"/>
        </div>

        <div className="text-center text-sm text-muted-foreground mt-6">
          Page 1 of 1
        </div>
      </main>
    </>
  );
}