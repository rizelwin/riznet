// app/search/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SafeImage } from '@/components/safe-image';
import { AdSlot } from '@/components/ad-slot';
import { Badge } from '@/components/ui/badge';
import { SearchForm } from '@/components/search-form';
import { Suspense } from 'react';
import { 
  Search, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Filter,
  AlertCircle,
  BookOpen,
  ChevronRight,
  Crown,
  Zap,
  User,
  Building2,
  Check,
  Shield,
  MessageCircle
} from 'lucide-react';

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

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';

function searchArticles(
  articles: Article[],
  query: string,
  tagFilter?: string,
  sort?: string
) {
  let results = [...articles];

  if (tagFilter) {
    results = results.filter((a) =>
      a.tags?.some((t: string) => t.toLowerCase() === tagFilter.toLowerCase())
    );
  }

  if (query && query.trim()) {
    const q = query.toLowerCase().trim();
    const keywords = q.split(/\s+/).filter(Boolean);
    
    results = results.filter((article) => {
      const searchableText = [
        article.title,
        article.excerpt,
        ...(article.tags || []),
        article.category || '',
        article.author || '',
      ]
        .join(' ')
        .toLowerCase();

      return keywords.some((keyword) => searchableText.includes(keyword));
    });

    results = results
      .map((article) => {
        const title = article.title?.toLowerCase() || '';
        const excerpt = article.excerpt?.toLowerCase() || '';
        const tags = (article.tags || []).map((t: string) => t.toLowerCase()).join(' ');
        
        let score = 0;
        keywords.forEach((keyword) => {
          if (title.includes(keyword)) score += 10;
          if (excerpt.includes(keyword)) score += 5;
          if (tags.includes(keyword)) score += 3;
        });
        
        return { ...article, score };
      })
      .sort((a, b) => b.score - a.score);
  } else {
    results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  if (sort === 'oldest') {
    results.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  } else if (sort === 'az') {
    results.sort((a, b) => a.title.localeCompare(b.title));
  }

  return results;
}

function highlightText(text: string, query: string): string {
  if (!query || !text) return text;
  
  const keywords = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let result = text;
  
  keywords.forEach((keyword) => {
    const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    result = result.replace(regex, '<mark class="bg-yellow-200 dark:bg-yellow-700/50 text-inherit px-0.5 rounded">$1</mark>');
  });
  
  return result;
}

const popularSearches = [
  { query: 'laptop lemot', icon: '💻', desc: 'Optimasi performa' },
  { query: 'hp mati total', icon: '📱', desc: 'Troubleshooting HP' },
  { query: 'overheat', icon: '🔥', desc: 'Masalah panas' },
  { query: 'SSD upgrade', icon: '⚡', desc: 'Upgrade storage' },
  { query: 'baterai kembung', icon: '🔋', desc: 'Masalah baterai' },
  { query: 'windows error', icon: '🪟', desc: 'Error Windows' },
  { query: 'data recovery', icon: '💾', desc: 'Pemulihan data' },
  { query: 'bootloop', icon: '🔄', desc: 'HP stuck boot' },
];

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const tagFilter = searchParams.get('tag') || '';
  const sort = searchParams.get('sort') || 'newest';
  
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const [results, setResults] = useState<Article[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/articles-data.json')
      .then(res => res.json())
      .then(articles => {
        setAllArticles(articles);
        
        const tags: string[] = Array.from(
  new Set(articles.flatMap((a: Article) => a.tags || []))
) as string[];
setAllTags(tags.sort());
        
        const searchResults = searchArticles(articles, query, tagFilter, sort);
        setResults(searchResults);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load articles:', err);
        setLoading(false);
      });
  }, [query, tagFilter, sort]);

  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(
    `Halo Riz.Net, saya mencari informasi tentang: ${query || 'teknis'}`
  )}`;

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-600 dark:text-slate-400">Memuat artikel...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-12">
          <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
            <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              Beranda
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900 dark:text-white font-medium">Pencarian</span>
          </nav>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
              <Search className="w-4 h-4" />
              <span>Cari Artikel & Panduan</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
              {query ? (
                <>
                  Hasil Pencarian:{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                    "{query}"
                  </span>
                </>
              ) : (
                <>
                  Temukan{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                    Solusi Teknis
                  </span>
                </>
              )}
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {query
                ? `Menampilkan ${results.length} hasil untuk "${query}" dari ${allArticles.length} artikel.`
                : 'Cari di 1.200+ panduan praktis dari teknisi bersertifikat ATEI.'}
            </p>
          </div>

          <SearchForm defaultValue={query} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          
          <div>
            {(query || tagFilter) && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {results.length} hasil ditemukan
                  </span>
                  
                  {query && (
                    <Badge variant="secondary" className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                      <Search className="w-3 h-3 mr-1" />
                      "{query}"
                    </Badge>
                  )}
                  
                  {tagFilter && (
                    <Badge variant="secondary" className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300">
                      <Filter className="w-3 h-3 mr-1" />
                      #{tagFilter}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Urutkan:</span>
                  <select
                    value={sort}
                    className="text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => {
                      const params = new URLSearchParams(window.location.search);
                      params.set('sort', e.target.value);
                      window.location.search = params.toString();
                    }}
                  >
                    <option value="newest">Terbaru</option>
                    <option value="oldest">Terlama</option>
                    <option value="az">A-Z</option>
                  </select>
                </div>
              </div>
            )}

            {results.length > 0 ? (
              <div className="space-y-4">
                {results.slice(0, 20).map((article, index) => (
                  <SearchResultCard
                    key={article.slug}
                    article={article}
                    query={query}
                    rank={index + 1}
                  />
                ))}

                {results.length > 20 && (
                  <div className="text-center py-6">
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Menampilkan 20 dari {results.length} hasil. Perbaiki kata kunci untuk hasil lebih spesifik.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <EmptyState query={query} tagFilter={tagFilter} />
            )}

            <div className="mt-10">
              <Suspense fallback={<div className="h-64 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
                <AdSlot adSlot="5725628999" format="rectangle" />
              </Suspense>
            </div>
          </div>

          <aside className="space-y-6">
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                <h3 className="font-bold text-slate-900 dark:text-white">Pencarian Populer</h3>
              </div>
              <div className="space-y-2">
                {popularSearches.map((item) => (
                  <Link
                    key={item.query}
                    href={`/search?q=${encodeURIComponent(item.query)}`}
                    className="group flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                  >
                    <span className="text-xl">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {item.query}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.desc}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-slate-900 dark:text-white">Filter Kategori</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/search">
                  <Badge
                    variant={tagFilter ? 'outline' : 'secondary'}
                    className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                  >
                    Semua
                  </Badge>
                </Link>
                {allTags.slice(0, 12).map((tag) => (
                  <Link key={tag} href={`/search?tag=${encodeURIComponent(tag.toLowerCase())}`}>
                    <Badge
                      variant={tagFilter === tag ? 'secondary' : 'outline'}
                      className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                    >
                      #{tag}
                    </Badge>
                  </Link>
                ))}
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
                  href="/settings"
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
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                  Tidak Menemukan?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Tanya langsung ke teknisi kami via WhatsApp
                </p>
                <Link
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105 shadow-lg"
                >
                  <span>Chat Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function SearchResultCard({ 
  article, 
  query, 
  rank 
}: { 
  article: Article; 
  query: string; 
  rank: number;
}) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const highlightedTitle = highlightText(article.title || '', query);
  const highlightedExcerpt = highlightText(article.excerpt || '', query);

  return (
    <Link href={`/${article.slug}`} className="group block">
      <article className="relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
        <div className="flex flex-col sm:flex-row gap-4 p-5">
          {rank <= 3 && (
            <div className="absolute top-3 left-3 z-10">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-sm shadow-lg ${
                  rank === 1
                    ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                    : rank === 2
                    ? 'bg-gradient-to-br from-slate-300 to-slate-400'
                    : 'bg-gradient-to-br from-orange-400 to-amber-600'
                }`}
              >
                #{rank}
              </div>
            </div>
          )}

          <div className="flex-shrink-0 w-full sm:w-40 h-40 sm:h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
            <SafeImage
              src={article.thumbnail || `/og/${article.slug}.webp`}
              fallbackSrc="/og.webp"
              alt={article.title}
              width={160}
              height={128}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2 flex-wrap">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formattedDate}
                </span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readingTime || 5} min baca
                </span>
                {article.author && (
                  <>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span>{article.author}</span>
                  </>
                )}
              </div>

              <h3
                className="font-bold text-lg text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                dangerouslySetInnerHTML={{ __html: highlightedTitle }}
              />

              {article.excerpt && (
                <p
                  className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3"
                  dangerouslySetInnerHTML={{ __html: highlightedExcerpt }}
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5 flex-wrap flex-1">
                {article.tags?.slice(0, 3).map((tag: string) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
                {article.tags && article.tags.length > 3 && (
                  <span className="text-[10px] text-slate-400">
                    +{article.tags.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-semibold group-hover:gap-2 transition-all flex-shrink-0">
                <span className="hidden sm:inline">Baca</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

function EmptyState({ query, tagFilter }: { query: string; tagFilter: string }) {
  return (
    <div className="text-center py-16 px-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
      <div className="w-20 h-20 mx-auto mb-6 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
        <AlertCircle className="w-10 h-10 text-slate-400" />
      </div>
      
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
        Tidak Ada Hasil Ditemukan
      </h2>
      
      <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
        {query ? (
          <>
            Maaf, kami tidak menemukan artikel yang cocok dengan kata kunci{' '}
            <strong className="text-slate-900 dark:text-white">"{query}"</strong>.
          </>
        ) : tagFilter ? (
          <>
            Belum ada artikel dengan tag <strong className="text-slate-900 dark:text-white">#{tagFilter}</strong>.
          </>
        ) : (
          'Silakan masukkan kata kunci untuk mencari artikel.'
        )}
      </p>

      <div className="mb-6">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Coba kata kunci lain:</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['laptop lemot', 'hp mati', 'overheat', 'SSD', 'baterai'].map((suggestion) => (
            <Link
              key={suggestion}
              href={`/search?q=${encodeURIComponent(suggestion)}`}
              className="px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 transition-all"
            >
              {suggestion}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/artikel"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all"
        >
          <BookOpen className="w-4 h-4" />
          Lihat Semua Artikel
        </Link>
        <Link
          href={`https://wa.me/6282257660240?text=${encodeURIComponent(`Halo, saya mencari info tentang: ${query || 'teknis'}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          Tanya via WhatsApp
        </Link>
      </div>
    </div>
  );
}