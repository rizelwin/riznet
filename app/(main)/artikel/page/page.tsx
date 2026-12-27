//app/(main)/artikel/page/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { 
  Calendar, 
  Clock, 
  Search, 
  BookOpen,
  Users,
  TrendingUp,
  ArrowLeft,
  ArrowRight,
  Tag,
  Filter,
  Crown,
  Zap,
  User,
  Building2,
  Check,
  Shield,
  Award
} from 'lucide-react';

import { AdSlot } from '@/components/ad-slot';
import { SafeImage } from '@/components/safe-image';
import { Pagination } from '@/components/Pagination';
import { Badge } from '@/components/ui/badge';
import { getAllArticles } from '@/lib/articles';

interface Article {
  id: string;
  title: string;
  slug: string;
  tags: string[];
  date: string;
  excerpt: string;
  author: string;
  readingTime: number;
  badge?: string;
  thumbnail?: string;
  category?: string;
}

const ARTICLES_PER_PAGE = 6;
const BASE_URL = 'https://riznetofficial.com';

export function generateStaticParams() {
  const articles = getAllArticles();
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

  const pages = Array.from({ length: Math.max(totalPages, 1) }, (_, i) => ({
    pageNumber: String(i + 1),
  }));

  return pages;
}

function getCurrentPage(pageParam: string | undefined): number {
  if (!pageParam) return 1;
  const num = parseInt(pageParam, 10);
  return isNaN(num) || num < 1 ? 1 : num;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pageNumber: string }>;
}): Promise<Metadata> {
  const { pageNumber } = await params;
  const currentPage = getCurrentPage(pageNumber);
  const articles = getAllArticles();
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

  const title = `Artikel Teknis - Halaman ${currentPage} dari ${totalPages} | Riz.Net Official`;
  const description = `Halaman ${currentPage} dari ${totalPages} panduan perbaikan HP, laptop, dan PC oleh teknisi bersertifikat ATEI di Jakarta. Solusi praktis dari 1.200+ kasus nyata.`;

  return {
    title,
    description,
    keywords: [
      'artikel teknisi',
      'panduan perbaikan',
      'tutorial hp jakarta',
      'service laptop',
      'tips komputer',
      `halaman ${currentPage}`,
    ],
    alternates: {
      canonical: `${BASE_URL}/artikel/page/${currentPage}`,
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/artikel/page/${currentPage}`,
      siteName: 'Riz.Net Official',
      locale: 'id-ID',
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/og-artikel.webp`,
          width: 1200,
          height: 630,
          alt: `Artikel Teknis - Halaman ${currentPage}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${BASE_URL}/og-artikel.webp`],
    },
    robots: {
      index: currentPage === 1,
      follow: true,
    },
  };
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ pageNumber: string }>;
}) {
  const { pageNumber } = await params;
  const currentPage = getCurrentPage(pageNumber);
  const articles = getAllArticles();

  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalArticles = sortedArticles.length;
  const totalPages = Math.ceil(totalArticles / ARTICLES_PER_PAGE);

  const effectivePage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));

  const startIndex = (effectivePage - 1) * ARTICLES_PER_PAGE;
  const currentArticles = sortedArticles.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  const allTags = Array.from(
    new Set(articles.flatMap((a) => a.tags || []))
  ).sort();

  const waText = 'Butuh konsultasi perbaikan HP/laptop?';
  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(waText)}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* ===== HERO SECTION ===== */}
      <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <header className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              <span>Koleksi Panduan Teknis</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Artikel Teknis &{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Panduan Perbaikan
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed mb-6">
              Panduan praktis berdasarkan{' '}
              <strong className="text-slate-900 dark:text-white">1.200+ kasus nyata</strong> dari
              teknisi bersertifikat ATEI.
            </p>

            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500 dark:text-slate-400">Halaman</span>
                <span className="font-bold text-blue-600 dark:text-blue-400 text-lg">
                  {effectivePage}
                </span>
                <span className="text-slate-400">dari</span>
                <span className="font-bold text-slate-900 dark:text-white text-lg">
                  {totalPages}
                </span>
              </div>
              <div className="w-px h-6 bg-slate-200 dark:bg-slate-700" />
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500 dark:text-slate-400">Total</span>
                <span className="font-bold text-slate-900 dark:text-white text-lg">
                  {totalArticles}
                </span>
                <span className="text-slate-500 dark:text-slate-400">artikel</span>
              </div>
            </div>
          </header>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          
          <div>
            <div className="mb-8">
              <form action="/search" method="GET" className="relative">
                <div className="group flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <Search className="w-5 h-5 text-white" />
                  </div>
                  <input
                    type="text"
                    name="q"
                    placeholder="Cari artikel, tutorial, atau tips..."
                    className="flex-grow bg-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 font-medium focus:outline-none"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition-all"
                  >
                    <Search className="w-4 h-4" />
                    <span>Cari</span>
                  </button>
                </div>
              </form>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 ml-2">
                Contoh: "laptop lemot", "hp mati total", "SSD upgrade"
              </p>
            </div>

            <section aria-label="Daftar artikel">
              {currentArticles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {currentArticles.map((article) => (
                    <ArticleCard key={article.id || article.slug} article={article} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-lg mb-4">
                    Tidak ada artikel di halaman ini.
                  </p>
                  <Link
                    href="/artikel"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Kembali ke halaman pertama
                  </Link>
                </div>
              )}
            </section>

            {totalPages > 1 && (
              <nav aria-label="Pagination artikel" className="mt-12">
                <Pagination
                  currentPage={effectivePage}
                  totalPages={totalPages}
                  baseUrl="/artikel/page"
                  usePathSegment={true}
                  totalItems={totalArticles}
                  itemsPerPage={ARTICLES_PER_PAGE}
                  itemName="artikel"
                />
              </nav>
            )}

            <div className="mt-12">
              <Suspense
                fallback={
                  <div className="h-64 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" aria-hidden="true" />
                }
              >
                <AdSlot adSlot="5725628999" format="rectangle" />
              </Suspense>
            </div>
          </div>
          <aside className="space-y-6">
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Statistik Artikel
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Total Artikel</span>
                  <span className="font-bold text-slate-900 dark:text-white">{totalArticles}</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Total Halaman</span>
                  <span className="font-bold text-slate-900 dark:text-white">{totalPages}</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Halaman Saat Ini</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">{effectivePage}</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Kategori Populer
              </h3>
              <div className="flex flex-wrap gap-2">
                <Link href="/artikel">
                  <Badge
                    variant="secondary"
                    className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                  >
                    Semua
                  </Badge>
                </Link>
                {allTags.slice(0, 10).map((tag) => (
                  <Link key={tag} href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase())}`}>
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                    >
                      #{tag}
                    </Badge>
                  </Link>
                ))}
                {allTags.length > 10 && (
                  <Link href="/artikel">
                    <Badge
                      variant="outline"
                      className="cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      +{allTags.length - 10} lainnya
                    </Badge>
                  </Link>
                )}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-5 text-white shadow-xl border border-blue-800/30">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl" />
              
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">Fitur Langganan</h3>
                    <p className="text-xs text-blue-200">Akses premium tanpa iklan</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between p-2.5 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-slate-300" />
                      <span className="font-medium text-xs">Free</span>
                    </div>
                    <span className="text-xs font-bold">Rp 0</span>
                  </div>
                  <div className="relative p-2.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-lg border border-cyan-400/30">
                    <div className="absolute -top-2 right-2">
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[9px] font-bold rounded-full">
                        <Zap className="w-2 h-2" /> POPULER
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-cyan-300" />
                        <span className="font-medium text-xs">Pro</span>
                      </div>
                      <span className="text-xs font-bold text-cyan-200">Rp 299K</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-purple-300" />
                      <span className="font-medium text-xs">Enterprise</span>
                    </div>
                    <span className="text-xs font-bold">Rp 999K</span>
                  </div>
                </div>

                <ul className="space-y-1.5 mb-4 text-xs">
                  <li className="flex items-center gap-2 text-blue-100">
                    <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                    <span>Tanpa iklan (Ad-free)</span>
                  </li>
                  <li className="flex items-center gap-2 text-blue-100">
                    <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                    <span>Konten premium eksklusif</span>
                  </li>
                  <li className="flex items-center gap-2 text-blue-100">
                    <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                    <span>Priority support 24/7</span>
                  </li>
                </ul>

                <Link
                  href="/pricing"
                  className="group flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-lg font-semibold text-sm transition-all shadow-lg"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade Sekarang</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <p className="text-[10px] text-center text-blue-200 mt-2">
                  <Shield className="w-3 h-3 inline mr-1" />
                  30 hari uji coba gratis
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl border-2 border-green-200 dark:border-green-800 p-6 shadow-sm">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                  Butuh Bantuan Cepat?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Konsultasi gratis dengan teknisi bersertifikat 24/7
                </p>
                <Link
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg"
                  aria-label="Chat WhatsApp: +62 822-5766-0240"
                >
                  <span>Chat Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Navigasi Cepat
              </h3>
              <div className="space-y-2">
                <Link
                  href="/artikel"
                  className="flex items-center gap-2 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                >
                  <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                  <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Semua Artikel
                  </span>
                </Link>
                <Link
                  href="/blog"
                  className="flex items-center gap-2 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                >
                  <Award className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                  <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Tech Blog
                  </span>
                </Link>
                <Link
                  href="/update-news"
                  className="flex items-center gap-2 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
                >
                  <TrendingUp className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                  <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Latest News
                  </span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link href={`/${article.slug}`} className="block group">
      <article
        className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
        itemScope
        itemType="https://schema.org/TechArticle"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <SafeImage
            src={article.thumbnail || `/og/${article.slug}.webp`}
            fallbackSrc="/og.webp"
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            itemProp="image"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {article.badge && (
            <span className="absolute top-3 left-3 px-3 py-1.5 text-[10px] font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-md">
              {article.badge}
            </span>
          )}

          {article.category && (
            <span className="absolute top-3 right-3 px-3 py-1.5 text-[10px] font-semibold bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-slate-700 dark:text-slate-300 rounded-full">
              {article.category}
            </span>
          )}
        </div>

        <div className="p-5 flex-grow flex flex-col">
          <h3
            className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
            itemProp="headline"
          >
            {article.title}
          </h3>

          <p
            className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 flex-grow"
            itemProp="description"
          >
            {article.excerpt}
          </p>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {article.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full"
                >
                  #{tag}
                </span>
              ))}
              {article.tags.length > 2 && (
                <span className="px-2 py-0.5 text-[10px] font-medium text-slate-400">
                  +{article.tags.length - 2}
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
            <time dateTime={article.date} itemProp="datePublished" className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </time>
            <span itemProp="timeRequired" className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime} mnt
            </span>
          </div>
        </div>

        <div className="absolute bottom-5 right-5 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <ArrowRight className="w-4 h-4 text-white" />
        </div>
      </article>
    </Link>
  );
}