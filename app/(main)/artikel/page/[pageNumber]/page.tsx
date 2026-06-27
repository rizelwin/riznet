import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { AdSlot } from '@/components/ad-slot';
import { SafeImage } from '@/components/safe-image';
import { Pagination } from '@/components/Pagination';
import { getAllArticles } from '@/lib/articles';
import { Calendar, Clock } from 'lucide-react';

interface Article { id: string; title: string; slug: string; tags: string[]; date: string; excerpt: string; author: string; readingTime: number; badge?: string; thumbnail?: string; }
const ARTICLES_PER_PAGE = 6;
const BASE_URL = 'https://riznetofficial.com';

export function generateStaticParams() {
  const articles = getAllArticles();
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  return Array.from({ length: Math.max(totalPages, 1) }, (_, i) => ({ pageNumber: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ pageNumber: string }> }): Promise<Metadata> {
  const { pageNumber } = await params;
  return { title: `Artikel Teknis - Halaman ${pageNumber} | Riz.Net`, robots: { index: pageNumber === '1' } };
}

export default async function ArticlesPage({ params }: { params: Promise<{ pageNumber: string }> }) {
  const { pageNumber } = await params;
  const currentPage = parseInt(pageNumber, 10) || 1;
  const articles = getAllArticles();
  const sortedArticles = [...articles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const totalPages = Math.ceil(sortedArticles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const currentArticles = sortedArticles.slice(startIndex, startIndex + ARTICLES_PER_PAGE);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Artikel Teknis</h1>
          <p className="text-slate-600 dark:text-slate-400">Halaman <strong className="text-blue-600 dark:text-blue-400">{currentPage}</strong> dari {totalPages}</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {currentArticles.map((article) => <ArticleCard key={article.id || article.slug} article={article} />)}
        </div>

        {currentArticles.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">Tidak ada artikel di halaman ini.</p>
            <Link href="/artikel" className="mt-4 inline-block text-blue-600 hover:underline">← Kembali ke halaman pertama</Link>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-12">
            <Pagination currentPage={currentPage} totalPages={totalPages} baseUrl="/artikel/page" usePathSegment={true} />
          </nav>
        )}
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <article className="group relative bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <SafeImage src={article.thumbnail || `/og/${article.slug}.jpg`} fallbackSrc="/og.jpg" alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        {article.badge && <div className="absolute top-3 left-3 z-10"><span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white rounded-full shadow-lg">{article.badge}</span></div>}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {article.tags.slice(0, 2).map((tag, i) => <span key={i} className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">{tag}</span>)}
          </div>
        )}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/${article.slug}`} className="focus:outline-none"><span className="absolute inset-0" aria-hidden="true" />{article.title}</Link>
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 flex-grow">{article.excerpt}</p>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-500"><Calendar className="w-3.5 h-3.5" /><time>{formattedDate}</time></div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500"><Clock className="w-3.5 h-3.5" /><span>{article.readingTime} mnt</span></div>
        </div>
      </div>
    </article>
  );
}