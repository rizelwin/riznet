import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllArticles } from '@/lib/articles';
import { SafeImage } from '@/components/safe-image';
import { AdSlot } from '@/components/ad-slot';
import { Search, Clock, Calendar, TrendingUp, ChevronRight } from 'lucide-react';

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
  title: 'Latest Tech News & Updates | Riz.Net Official',
  description: 'Breaking tech news, tutorials, and updates from Riz.Net — analyzed by ATEI-certified technicians.',
  keywords: ['tech news', 'windows update', 'android tutorial', 'linux guide'],
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en-US',
    siteName: 'Riz.Net Official',
    title: 'Latest Tech News | Riz.Net',
    description: 'Breaking tech news and expert analysis',
    url: `${BASE_URL}/update-news`,
    images: [{ url: `${BASE_URL}/og.jpg`, width: 1200, height: 630 }],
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
    description: 'Breaking tech news and updates',
    url: `${BASE_URL}/update-news`,
    hasPart: articles.slice(0, 5).map(article => ({
      '@type': 'NewsArticle',
      headline: article.title,
      datePublished: article.date,
      image: article.thumbnail ? `${BASE_URL}${article.thumbnail}` : `${BASE_URL}/og.jpg`,
      url: `${BASE_URL}/${article.slug}`,
      author: { '@type': 'Person', name: article.author || 'Rizelwinhaner' },
      publisher: { '@type': 'Organization', name: 'Riz.Net Official' },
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

  return (
    <>
      <NewsSchema articles={articles} />
      
      <main className="min-h-screen bg-white dark:bg-slate-950">
        <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Latest Tech News
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Breaking updates & expert analysis
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
                <Clock className="w-4 h-4" />
                <span>Updated {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 space-y-4">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="search"
                placeholder="Search articles, tutorials, news..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
            
            {trendingTags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-red-500" />
                  Trending:
                </span>
                {trendingTags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/artikel?tag=${tag}`}
                    className="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <section className="mb-12">
            <Link href={`/${featuredArticle.slug}`} className="group block">
              <article className="relative bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-300">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
                    <SafeImage
                      src={featuredArticle.thumbnail || `/og/${featuredArticle.slug}.jpg`}
                      fallbackSrc="/og.jpg"
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {featuredArticle.badge && (
                      <span className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                        {featuredArticle.badge}
                      </span>
                    )}
                  </div>
                  
                  <div className="p-6 lg:p-10 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredArticle.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredArticle.readingTime} min read
                      </span>
                    </div>
                    
                    <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {featuredArticle.title}
                    </h2>
                    
                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      {featuredArticle.tags?.slice(0, 4).map(tag => (
                        <span key={tag} className="text-xs px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </section>

          <div className="my-10">
            <AdSlot adSlot="5725628999" format="fluid" />
          </div>

          <section className="mb-12">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
              Latest Updates
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentArticles.map((article, index) => (
                <ArticleCard key={article.id} article={article} priority={index < 3} />
              ))}
            </div>
          </section>

          {moreArticles.length > 0 && (
            <section>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">More News</h3>
              <div className="space-y-4">
                {moreArticles.map(article => (
                  <ArticleListItem key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          <div className="mt-12 text-center">
            <Link
              href="/artikel"
              className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:underline"
            >
              View All Articles <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

function ArticleCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return (
    <Link href={`/${article.slug}`} className="group block">
      <article className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <SafeImage
            src={article.thumbnail || `/og/${article.slug}.jpg`}
            fallbackSrc="/og.jpg"
            alt={article.title}
            loading={priority ? 'eager' : 'lazy'}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {article.badge && (
            <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-[10px] font-bold rounded uppercase">
              {article.badge}
            </span>
          )}
        </div>
        
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </time>
            <span>•</span>
            <span>{article.readingTime} min</span>
          </div>
          
          <h4 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {article.title}
          </h4>
          
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
            {article.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-1">
            {article.tags?.slice(0, 2).map(tag => (
              <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
                #{tag}
              </span>
            ))}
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
          src={article.thumbnail || `/og/${article.slug}.jpg`}
          fallbackSrc="/og.jpg"
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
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
        
        <h4 className="font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h4>
        
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
          {article.excerpt}
        </p>
      </div>
    </Link>
  );
}