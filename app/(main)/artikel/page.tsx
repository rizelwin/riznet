// app/(main)/artikel/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import { Suspense } from 'react';
import { getAllArticles } from '@/lib/articles';
import AdUnit from '@/components/ads/AdUnit';
import { 
  Calendar, 
  Clock, 
  Search, 
  TrendingUp, 
  BookOpen, 
  Users, 
  ArrowRight,
  Filter,
  Crown,
  Zap,
  User,
  Building2,
  Check,
  Shield,
  Award,
  ChevronRight
} from 'lucide-react';
import { SafeImage } from '@/components/safe-image';
import { Pagination } from '@/components/Pagination';
import { Badge } from '@/components/ui/badge';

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

const ARTICLES_PER_PAGE = 9;
const BASE_URL = 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Artikel Teknis & Panduan Perbaikan | Riz.Net Official',
  description: '1.200+ panduan praktis perbaikan HP, laptop, dan PC oleh teknisi bersertifikat ATEI. Solusi teknis terpercaya sejak 2020.',
  keywords: ['artikel teknisi', 'panduan perbaikan', 'tutorial hp', 'service laptop', 'tips komputer'],
  openGraph: {
    title: 'Artikel Teknis & Panduan | Riz.Net Official',
    description: '1.200+ panduan praktis oleh teknisi bersertifikat ATEI.',
    url: `${BASE_URL}/artikel`,
    images: [`${BASE_URL}/og-artikel.webp`],
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artikel Teknis | Riz.Net',
    description: '1.200+ panduan praktis perbaikan perangkat.',
  },
};

function ArticleListSchema({ articles }: { articles: Article[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Artikel Teknis & Panduan Perbaikan',
    description: 'Koleksi panduan praktis perbaikan HP, laptop, dan PC.',
    url: `${BASE_URL}/artikel`,
    numberOfItems: articles.length,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: articles.slice(0, 20).map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'TechArticle',
          headline: article.title,
          description: article.excerpt,
          url: `${BASE_URL}/${article.slug}`,
          datePublished: article.date,
          author: { '@type': 'Person', name: article.author },
        },
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function ArticlesIndexPage() {
  const allArticles = getAllArticles();
  const sortedArticles = [...allArticles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalArticles = sortedArticles.length;
  const totalPages = Math.ceil(totalArticles / ARTICLES_PER_PAGE);
  const currentArticles = sortedArticles.slice(0, ARTICLES_PER_PAGE);
  const featuredArticle = sortedArticles[0];
  const trendingArticles = sortedArticles.slice(1, 4);

  const allTags = Array.from(
    new Set(allArticles.flatMap((a) => a.tags || []))
  ).sort();

  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(
    'Butuh konsultasi perbaikan HP/laptop dan Website?'
  )}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <ArticleListSchema articles={allArticles} />

      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-24 lg:pb-16">
          <header className="text-center mb-12 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
              Artikel Teknis &{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Panduan Perbaikan
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Panduan praktis berdasarkan{' '}
              <strong className="text-slate-900 dark:text-white">1.200+ kasus nyata</strong> dari
              teknisi bersertifikat ATEI. Solusi terpercaya untuk HP, laptop, dan PC Anda.
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
            <StatCard icon={BookOpen} label="Artikel" value={`${totalArticles}+`} color="blue" />
            <StatCard icon={Users} label="Pembaca" value="50K+" color="purple" />
            <StatCard icon={TrendingUp} label="Kasus" value="1.2K+" color="green" />
            <StatCard icon={Award} label="Rating" value="4.9" color="amber" />
          </div>

          <div className="max-w-2xl mx-auto">
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="w-full bg-zinc-50 dark:bg-zinc-900/20 border-y border-zinc-200 dark:border-zinc-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="h-24 w-full bg-muted animate-pulse rounded-lg" />}>
            <AdUnit type="BANNER_728x90" className="w-full max-w-[728px] mx-auto" />
          </Suspense>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {featuredArticle && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                Artikel Terbaru
              </h2>
              <Link
                href={`/${featuredArticle.slug}`}
                className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 group"
              >
                Baca selengkapnya
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <FeaturedArticleCard article={featuredArticle} />
          </section>
        )}

        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Filter Kategori</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/artikel">
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm font-medium cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
              >
                Semua
              </Badge>
            </Link>
            {allTags.slice(0, 12).map((tag) => (
              <Link key={tag} href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase())}`}>
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm font-medium cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                >
                  #{tag}
                </Badge>
              </Link>
            ))}
            {allTags.length > 12 && (
              <Link href="/artikel">
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-sm font-medium cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  +{allTags.length - 12} lainnya
                </Badge>
              </Link>
            )}
          </div>
        </section>

        {trendingArticles.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-red-500" />
                Sedang Trending
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {trendingArticles.map((article, index) => (
                <TrendingArticleCard key={article.id || article.slug} article={article} rank={index + 1} />
              ))}
            </div>
          </section>
        )}

        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Semua Artikel
              <span className="text-slate-400 dark:text-slate-500 text-lg font-normal ml-2">
                ({totalArticles})
              </span>
            </h2>
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span>Urutkan:</span>
              <select className="bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Terbaru</option>
                <option>Terpopuler</option>
                <option>A-Z</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {currentArticles.map((article) => (
              <ArticleCard key={article.id || article.slug} article={article} />
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="mt-12 flex flex-col items-center gap-4">
              <Pagination
                currentPage={1}
                totalPages={totalPages}
                baseUrl="/artikel/page"
                usePathSegment={true}
              />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Menampilkan {currentArticles.length} dari {totalArticles} artikel
              </p>
            </nav>
          )}
        </section>

        <div className="my-12 p-4 bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex justify-center">
          <Suspense fallback={<div className="h-64 w-full bg-muted animate-pulse rounded-xl"/>}>
            <AdUnit type="NATIVE_BANNER" className="w-full" />
          </Suspense>
        </div>

        <section className="mb-16">
          <SubscriptionSection />
        </section>

        <section className="mb-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 md:p-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl" />

            <div className="relative text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Butuh Bantuan Teknis?
              </h2>
              <p className="text-blue-100 text-lg mb-8">
                Konsultasi gratis dengan teknisi bersertifikat ATEI. Respon cepat 24/7 via WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                
                <SmartLink
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-lg"
                >
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Chat WhatsApp
                </SmartLink>

                <Link
                  href="/layanan"
                  className="inline-flex items-center gap-2 text-white/90 hover:text-white px-6 py-4 font-medium transition-colors"
                >
                  Lihat Layanan Kami
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="my-12 p-4 bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex justify-center">
          <Suspense fallback={<div className="h-64 w-full bg-muted animate-pulse rounded-xl"/>}>
            <AdUnit type="BANNER_300x250" className="w-full max-w-[300px]" />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

function SearchBar() {
  return (
    <form action="/search" method="GET" className="relative">
      <div className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg hover:shadow-2xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300">
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
          <Search className="w-6 h-6 text-white" />
        </div>
        <input
          type="text"
          name="q"
          placeholder="Cari artikel, tutorial, atau tips..."
          className="flex-grow bg-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 text-lg font-medium focus:outline-none"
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
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center">
        Contoh: "laptop lemot", "hp mati total", "SSD upgrade"
      </p>
    </form>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    amber: 'from-amber-500 to-amber-600',
  }[color];

  return (
    <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
      <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${colorClasses} opacity-10 rounded-bl-3xl rounded-tr-2xl`} />
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${colorClasses} mb-3`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}

function FeaturedArticleCard({ article }: { article: Article }) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link href={`/${article.slug}`} className="block group">
      <article className="relative grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-500">
        <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
          <SafeImage
            src={article.thumbnail || `/og/${article.slug}.webp`}
            fallbackSrc="/og.webp"
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
          {article.badge && (
            <span className="absolute top-4 left-4 px-4 py-2 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg">
              {article.badge}
            </span>
          )}
        </div>

        <div className="p-8 lg:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold">
              TERBARU
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{formattedDate}</span>
          </div>

          <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-4 line-clamp-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h3>

          <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 text-lg">
            {article.excerpt}
          </p>

          <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readingTime} menit baca
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4" />
              {article.author}
            </span>
          </div>

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

function TrendingArticleCard({ article, rank }: { article: Article; rank: number }) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link href={`/${article.slug}`} className="block group">
      <article className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
        <div className="absolute top-4 left-4 z-10 w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
          #{rank}
        </div>

        <div className="relative aspect-[16/10] overflow-hidden">
          <SafeImage
            src={article.thumbnail || `/og/${article.slug}.webp`}
            fallbackSrc="/og.webp"
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>

        <div className="p-5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime} mnt
            </span>
          </div>
        </div>
      </article>
    </Link>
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
      <article className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <SafeImage
            src={article.thumbnail || `/og/${article.slug}.webp`}
            fallbackSrc="/og.webp"
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 flex-grow">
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
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1.5">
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

function SubscriptionSection() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-8 md:p-12 shadow-2xl border border-blue-800/30">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-blue-200 text-sm font-medium mb-4">
            <Crown className="w-4 h-4" />
            <span>Fitur Langganan</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Upgrade untuk Pengalaman<br />
            <span className="text-blue-300">Premium Tanpa Iklan</span>
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket termasuk 30 hari uji coba gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
                <User className="w-4 h-4 text-slate-300" />
              </div>
              <h3 className="font-bold text-white">Free</h3>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-white">Rp 0</span>
              <span className="text-sm text-slate-400">/selamanya</span>
            </div>
            <ul className="space-y-1.5 text-xs text-blue-100">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>Akses semua artikel</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>Dengan iklan</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>Email support</span>
              </li>
            </ul>
          </div>

          <div className="relative p-5 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl border border-cyan-400/30 shadow-lg shadow-cyan-500/10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[10px] font-bold rounded-full shadow-lg">
                <Zap className="w-3 h-3" /> PALING POPULER
              </span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/30 flex items-center justify-center">
                <Zap className="w-4 h-4 text-cyan-300" />
              </div>
              <h3 className="font-bold text-white">Pro</h3>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-cyan-200">Rp 299K</span>
              <span className="text-sm text-slate-400">/bulan</span>
            </div>
            <ul className="space-y-1.5 text-xs text-blue-100">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Tanpa iklan (Ad-free)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Konten premium eksklusif</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Priority support 24/7</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Advanced analytics</span>
              </li>
            </ul>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/30 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-purple-300" />
              </div>
              <h3 className="font-bold text-white">Enterprise</h3>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-white">Rp 999K</span>
              <span className="text-sm text-slate-400">/bulan</span>
            </div>
            <ul className="space-y-1.5 text-xs text-blue-100">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Semua fitur Pro</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Unlimited team members</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Account manager pribadi</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>SLA 99.9% uptime</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <SmartLink
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-cyan-500/30 hover:scale-105"
          >
            <Crown className="w-5 h-5" />
            <span>Upgrade Sekarang</span>
            <ArrowRight className="w-5 h-5" />
          </SmartLink>
          <p className="text-xs text-blue-200 mt-4">
            <Shield className="w-3 h-3 inline mr-1" />
            30 hari uji coba gratis untuk Pro & Enterprise. Tanpa komitmen.
          </p>
        </div>
      </div>
    </div>
  );
}