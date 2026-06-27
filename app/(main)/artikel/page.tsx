import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { AdSlot } from '@/components/ad-slot';
import { SafeImage } from '@/components/safe-image';
import { Pagination } from '@/components/Pagination';
import { getAllArticles } from '@/lib/articles';
import { Calendar, Clock, Search } from 'lucide-react';

interface Article {
  id: string; title: string; slug: string; tags: string[]; date: string;
  excerpt: string; author: string; readingTime: number; badge?: string; thumbnail?: string;
}

const ARTICLES_PER_PAGE = 6;
const BASE_URL = 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Artikel Teknis & Panduan Perbaikan | Riz.Net Official',
  description: '1.000+ panduan praktis perbaikan HP, laptop, dan PC oleh teknisi bersertifikat ATEI.',
  openGraph: {
    title: 'Artikel Teknis | Riz.Net',
    description: 'Panduan praktis oleh teknisi bersertifikat ATEI.',
    url: `${BASE_URL}/artikel`,
    images: [`${BASE_URL}/og.jpg`]
  },
};

function ArticleListSchema({ articles }: { articles: Article[] }) {
  const schema = {
    '@context': 'https://schema.org', '@type': 'ItemList',
    itemListElement: articles.map((article, index) => ({
      '@type': 'ListItem', position: index + 1,
      item: { '@type': 'TechArticle', headline: article.title, url: `${BASE_URL}/${article.slug}`, datePublished: article.date }
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export default function ArticlesIndexPage() {
  const allArticles = getAllArticles();
  const sortedArticles = [...allArticles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const totalArticles = sortedArticles.length;
  const totalPages = Math.ceil(totalArticles / ARTICLES_PER_PAGE);
  const currentArticles = sortedArticles.slice(0, ARTICLES_PER_PAGE); // Hanya 6 artikel pertama
  
  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent('Butuh konsultasi perbaikan HP/laptop?')}`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <ArticleListSchema articles={allArticles} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            Artikel Teknis & <span className="text-blue-600 dark:text-blue-400">Panduan</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Panduan praktis berdasarkan <strong className="text-slate-900 dark:text-white">1.200+ kasus nyata</strong>.
          </p>
        </header>

        <div className="max-w-2xl mx-auto mb-12">
          <Link 
            href="/search" 
            className="flex items-center gap-3 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all group"
          >
            <Search className="w-5 h-5 text-slate-400 group-hover:text-blue-500" />
            <span className="text-slate-500 dark:text-slate-400 flex-grow text-left">Cari artikel, tutorial, atau tips...</span>
            <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">/</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {currentArticles.map((article) => (
            <ArticleCard key={article.id || article.slug} article={article} />
          ))}
        </div>

        {totalPages > 1 && (
          <nav className="flex justify-center">
            <Pagination 
              currentPage={1} 
              totalPages={totalPages} 
              baseUrl="/artikel/page" 
              usePathSegment={true} 
            />
          </nav>
        )}

        <div className="mt-16 text-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 py-10 px-6 rounded-3xl border border-blue-100 dark:border-blue-800/50">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Butuh Bantuan?</h2>
          <Link href={waUrl} target="_blank" className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-semibold transition-all">
            💬 Chat WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <article className="group relative bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SafeImage src={article.thumbnail || `/og/${article.slug}.jpg`} fallbackSrc="/og.jpg" alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        {article.badge && <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold bg-blue-600 text-white rounded-full">{article.badge}</span>}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600">
          <Link href={`/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formattedDate}</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readingTime} mnt</span>
        </div>
      </div>
    </article>
  );
}