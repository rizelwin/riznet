'use client';

import { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { SafeImage } from './safe-image';
import { Search, X, Calendar, Clock } from 'lucide-react';

interface Article { id: string; title: string; slug: string; tags: string[]; date: string; excerpt: string; author: string; readingTime: number; badge?: string; thumbnail?: string; }

export function ArticleSearch({ initialArticles }: { initialArticles: Article[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = useMemo(() => {
    const allTags = initialArticles.flatMap((a) => a.tags || []);
    return [...new Set(allTags)].filter(Boolean).sort();
  }, [initialArticles]);

  const filteredArticles = useMemo(() => {
    let result = [...initialArticles];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tags?.some(t => t.toLowerCase().includes(q)));
    }
    if (selectedCategory) result = result.filter(a => a.tags?.includes(selectedCategory));
    return result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [initialArticles, searchQuery, selectedCategory]);

  const clearFilters = () => { setSearchQuery(''); setSelectedCategory(''); };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="search"
              placeholder="Cari artikel, tutorial, atau tips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none sm:w-48"
          >
            <option value="">Semua Kategori</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        
        {(searchQuery || selectedCategory) && (
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Ditemukan <strong className="text-blue-600 dark:text-blue-400">{filteredArticles.length}</strong> artikel
            </p>
            <button onClick={clearFilters} className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 flex items-center gap-1">
              <X className="w-4 h-4" /> Reset
            </button>
          </div>
        )}
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredArticles.map((article) => <ArticleCard key={article.id || article.slug} article={article} />)}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-5xl mb-4"></div>
          <p className="text-slate-900 dark:text-white font-semibold text-lg">Artikel tidak ditemukan</p>
          <p className="text-slate-500 text-sm mt-1">Coba gunakan kata kunci lain</p>
        </div>
      )}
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