// app/(main)/update-news/page.tsx

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import { Suspense } from 'react';
import { getAllArticles } from '@/lib/articles';
import { SafeImage } from '@/components/safe-image';
import { AdSlot } from '@/components/ad-slot';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Clock, 
  Calendar, 
  TrendingUp, 
  Zap,
  Flame,
  Newspaper,
  Eye,
  ArrowRight,
  Users,
  Award,
  BookOpen,
  Filter,
  Crown,
  User,
  Building2,
  Check,
  Shield
} from 'lucide-react';

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  tags: string[];
  thumbnail?: string;
  readingTime: number;
  author?: string;
  category?: string;
  badge?: string;
}

const BASE_URL = 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Latest Tech News & Breaking Updates | Riz.Net Official',
  description: 'Breaking tech news, expert tutorials, and in-depth analysis from ATEI-certified technicians. Stay updated with the latest in Windows, Android, Linux, and cybersecurity.',
  keywords: [
    'tech news',
    'breaking tech updates',
    'windows update news',
    'android tutorial',
    'linux guide',
    'cybersecurity news',
    'tech analysis indonesia'
  ],
  authors: [{ name: 'Rizel Winhaner', url: `${BASE_URL}/about` }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/update-news`,
  },
  openGraph: {
    type: 'website',
    locale: 'en-US',
    siteName: 'Riz.Net Official',
    title: 'Latest Tech News | Riz.Net Official',
    description: 'Breaking tech news and expert analysis from certified technicians',
    url: `${BASE_URL}/update-news`,
    images: [
      {
        url: `${BASE_URL}/og-news.webp`,
        width: 1200,
        height: 630,
        alt: 'Latest Tech News - Riz.Net Official',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Latest Tech News | Riz.Net Official',
    description: 'Breaking tech news and expert analysis',
    images: [`${BASE_URL}/og-news.webp`],
  },
};

function getLatestArticles(limit: number = 20): Article[] {
  const allArticles = getAllArticles();
  
  const sorted = [...allArticles].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

  return sorted.slice(0, limit);
}

function getTrendingTags(articles: Article[]): string[] {
  const tagCount: Record<string, number> = {};
  
  articles.forEach(article => {
    article.tags?.forEach(tag => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });

  return Object.entries(tagCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag]) => tag);
}

function NewsSchema({ articles }: { articles: Article[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Latest Tech News',
    description: 'Breaking tech news and updates from certified technicians',
    url: `${BASE_URL}/update-news`,
    numberOfItems: articles.length,
    hasPart: articles.slice(0, 5).map(article => ({
      '@type': 'NewsArticle',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.date,
      dateModified: article.date,
      image: article.thumbnail ? `${BASE_URL}${article.thumbnail}` : `${BASE_URL}/og.webp`,
      url: `${BASE_URL}/${article.slug}`,
      author: { 
        '@type': 'Person', 
        name: article.author || 'Rizel Winhaner',
        url: `${BASE_URL}/about`
      },
      publisher: { 
        '@type': 'Organization', 
        name: 'Riz.Net Official',
        logo: {
          '@type': 'ImageObject',
          url: `${BASE_URL}/icon.svg`
        }
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function UpdateNewsPage() {
  const articles = getLatestArticles(20);
  const trendingTags = getTrendingTags(articles);
  
  if (articles.length === 0) return notFound();

  const featuredArticle = articles[0];
  const recentArticles = articles.slice(1, 7);
  const moreArticles = articles.slice(7);
  const totalArticles = articles.length;

  return (
    <>
      <NewsSchema articles={articles} />
      
      <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white py-2 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="font-bold uppercase tracking-wider">Breaking</span>
              </div>
              <div className="h-4 w-px bg-white/30" />
              <div className="flex-1 truncate">
                <Link href={`/${featuredArticle.slug}`} className="hover:underline">
                  {featuredArticle.title}
                </Link>
              </div>
              <Link 
                href={`/${featuredArticle.slug}`}
                className="flex-shrink-0 flex items-center gap-1 px-3 py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs font-semibold transition-colors"
              >
                Read <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 lg:pt-16 lg:pb-12">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-medium mb-4">
                  <span>Live Updates</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
                  Latest Tech{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                    News
                  </span>
                </h1>

                <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
                  Breaking updates & expert analysis from{' '}
                  <strong className="text-slate-900 dark:text-white">ATEI-certified technicians</strong>.
                  Stay ahead with insights from{' '}
                  <strong className="text-slate-900 dark:text-white">1,200+ real cases</strong>.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <Newspaper className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{totalArticles}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Articles</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                  <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">50K+</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Readers</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="max-w-2xl">
                <form action="/search" method="GET" className="relative">
                  <div className="group flex items-center gap-4 p-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Search className="w-5 h-5 text-white" />
                    </div>
                    <input
                      type="text"
                      name="q"
                      placeholder="Search news, tutorials, updates..."
                      className="flex-grow bg-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 font-medium focus:outline-none"
                      autoComplete="off"
                    />
                    <button
                      type="submit"
                      className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition-all"
                    >
                      <Search className="w-4 h-4" />
                      <span>Search</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 ml-2">
                    Find breaking tech news and expert guides
                  </p>
                </form>
              </div>

              {trendingTags.length > 0 && (
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <TrendingUp className="w-4 h-4 text-red-500" />
                    <span>Trending:</span>
                  </div>
                  {trendingTags.slice(0, 8).map((tag) => (
                    <Link
                      key={tag}
                      href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase())}`}
                      className="group flex items-center gap-1 text-sm px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700 hover:text-blue-700 dark:hover:text-blue-300 transition-all"
                    >
                      <span>#{tag}</span>
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-red-500 to-orange-500 rounded-full" />
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  Featured Story
                </h2>
              </div>
              <Link
                href={`/${featuredArticle.slug}`}
                className="hidden sm:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:gap-3 transition-all group"
              >
                Read Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <Link href={`/${featuredArticle.slug}`} className="group block">
              <article className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-500">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
                    <SafeImage
                      src={featuredArticle.thumbnail || `/og/${featuredArticle.slug}.webp`}
                      fallbackSrc="/og.webp"
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
                    
                    {featuredArticle.badge && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
                          <Flame className="w-3.5 h-3.5" />
                          {featuredArticle.badge}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 lg:hidden">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/60 backdrop-blur-sm text-white text-xs font-medium rounded-full">
                        <Clock className="w-3.5 h-3.5" />
                        {featuredArticle.readingTime} min read
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 lg:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredArticle.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featuredArticle.readingTime} min read
                      </span>
                      {featuredArticle.author && (
                        <>
                          <span>•</span>
                          <span>{featuredArticle.author}</span>
                        </>
                      )}
                    </div>
                    
                    <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {featuredArticle.title}
                    </h2>
                    
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-2 flex-wrap mb-6">
                      {featuredArticle.tags?.slice(0, 4).map(tag => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-700/50"
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition-all">
                      Read Full Article
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </section>

          <div className="my-10 flex justify-center">
            <Suspense fallback={<div className="w-full max-w-4xl h-32 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
              <AdSlot adSlot="5725628999" format="fluid" />
            </Suspense>
          </div>

          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full" />
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  Latest Updates
                </h3>
              </div>
              <Link
                href="/artikel"
                className="hidden sm:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:gap-3 transition-all group"
              >
                View All
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentArticles.map((article, index) => (
                <ArticleCard key={article.id} article={article} priority={index < 3} rank={index + 1} />
              ))}
            </div>
          </section>

          <div className="my-10 flex justify-center">
            <Suspense fallback={<div className="w-full max-w-md h-64 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
              <AdSlot adSlot="5725628999" format="rectangle" />
            </Suspense>
          </div>

          {moreArticles.length > 0 && (
            <section className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-500" />
                  More News
                </h3>
              </div>
              <div className="space-y-3">
                {moreArticles.map(article => (
                  <ArticleListItem key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          <div className="my-10 flex justify-center">
            <Suspense fallback={<div className="w-full max-w-4xl h-48 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
              <AdSlot adSlot="5725628999" format="responsive" />
            </Suspense>
          </div>

          <section className="mb-12">
            <SubscriptionSection />
          </section>

          <div className="my-10 flex justify-center">
            <Suspense fallback={<div className="w-full max-w-4xl h-32 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
              <AdSlot adSlot="5725628999" format="fluid" />
            </Suspense>
          </div>

          <div className="text-center pb-12">
            <SmartLink
              href="/artikel"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 hover:shadow-xl hover:-translate-y-0.5 transition-all group"
            >
              View All Articles
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </SmartLink>
          </div>
        </div>
      </main>
    </>
  );
}

function ArticleCard({ article, priority = false, rank }: { article: Article; priority?: boolean; rank?: number }) {
  return (
    <Link href={`/${article.slug}`} className="group block">
      <article className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <SafeImage
            src={article.thumbnail || `/og/${article.slug}.webp`}
            fallbackSrc="/og.webp"
            alt={article.title}
            loading={priority ? 'eager' : 'lazy'}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {article.badge && (
            <span className="absolute top-3 left-3 px-3 py-1.5 bg-gradient-to-r from-red-500 to-orange-500 text-white text-[10px] font-bold rounded-full uppercase tracking-wider shadow-lg">
              {article.badge}
            </span>
          )}

          {rank && rank <= 3 && (
            <div className="absolute top-3 right-3 w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
              #{rank}
            </div>
          )}
        </div>
        
        <div className="p-5 flex-grow flex flex-col">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
            <span>•</span>
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readingTime} min</span>
          </div>
          
          <h4 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h4>
          
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3 flex-grow">
            {article.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-1.5 mb-3">
            {article.tags?.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all pt-3 border-t border-slate-100 dark:border-slate-800">
            Read More
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </article>
    </Link>
  );
}

function ArticleListItem({ article }: { article: Article }) {
  return (
    <Link href={`/${article.slug}`} className="group flex gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all">
      <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SafeImage
          src={article.thumbnail || `/og/${article.slug}.webp`}
          fallbackSrc="/og.webp"
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
            <span>•</span>
            <Clock className="w-3.5 h-3.5" />
            <span>{article.readingTime} min read</span>
          </div>
          
          <h4 className="font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h4>
          
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
            {article.excerpt}
          </p>
        </div>

        {article.tags && article.tags.length > 0 && (
          <div className="flex items-center gap-2 mt-2">
            {article.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex-shrink-0 flex items-center">
        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
      </div>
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