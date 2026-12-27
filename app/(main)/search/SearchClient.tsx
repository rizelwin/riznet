'use client';

import { Suspense, useState, useEffect, useMemo, useTransition } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { SafeImage } from '@/components/safe-image';
import { AdSlot } from '@/components/ad-slot';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  Filter,
  AlertCircle,
  BookOpen,
  ChevronRight,
  X,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Zap,
  Laptop,
  Smartphone,
  Flame,
  BatteryMedium,
  AppWindow,
  HardDrive,
  RotateCcw,
  MessageSquare,
  Phone,
} from 'lucide-react';

export interface SearchArticleItem {
  id: string;
  title: string;
  slug: string;
  tags: string[];
  date: string;
  excerpt: string;
  author: string;
  readingTime: number;
  badge?: string;
  thumbnail: string;
  category?: string;
}

const POPULAR_SEARCHES = [
  { query: 'hp', icon: Smartphone, desc: 'Mati total & logic board' },
  { query: 'SSD upgrade', icon: Zap, desc: 'Storage NVMe & SATA' },
  { query: 'laptop lemot', icon: Laptop, desc: 'Optimasi performa & RAM' },
  { query: 'overheat', icon: Flame, desc: 'Thermal paste & heatsink' },
  { query: 'baterai kembung', icon: BatteryMedium, desc: 'Penggantian sel OEM' },
  { query: 'windows error', icon: AppWindow, desc: 'BSOD & kernel crash' },
  { query: 'data recovery', icon: HardDrive, desc: 'Pemulihan file hilang' },
  { query: 'bootloop', icon: RotateCcw, desc: 'Pemulihan sistem Android' },
];

function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text: string, query: string) {
  if (!query || !text) return text;
  const keywords = query.trim().split(/\s+/).filter(Boolean);
  if (keywords.length === 0) return text;

  let result = text;
  keywords.forEach((kw) => {
    const escaped = escapeRegExp(kw);
    const regex = new RegExp(`(${escaped})`, 'gi');
    result = result.replace(
      regex,
      '<mark class="bg-emerald-500/20 text-emerald-700 dark:text-[#00d4aa] px-1 py-0.5 rounded font-medium">$1</mark>'
    );
  });
  return result;
}

export default function SearchClient({
  initialArticles,
}: {
  initialArticles: SearchArticleItem[];
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950">
          <div className="flex flex-col items-center gap-3 text-slate-500 dark:text-zinc-400">
            <RefreshCw className="w-8 h-8 animate-spin text-emerald-500" />
            <p className="text-sm font-medium">Menyiapkan indeks artikel...</p>
          </div>
        </div>
      }
    >
      <SearchInner initialArticles={initialArticles} />
    </Suspense>
  );
}

function SearchInner({
  initialArticles,
}: {
  initialArticles: SearchArticleItem[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const query = searchParams.get('q') || '';
  const tagFilter = searchParams.get('tag') || '';
  const sort = searchParams.get('sort') || 'newest';

  const [inputVal, setInputVal] = useState(query);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setInputVal(query);
  }, [query]);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (inputVal.trim()) {
      params.set('q', inputVal.trim());
    } else {
      params.delete('q');
    }
    startTransition(() => {
      router.push(`/search?${params.toString()}`);
    });
  };

  const handleSortChange = (newSort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', newSort);
    startTransition(() => {
      router.push(`/search?${params.toString()}`);
    });
  };

  const filteredResults = useMemo(() => {
    let list = [...initialArticles];

    if (tagFilter) {
      list = list.filter((a) =>
        a.tags?.some((t) => t.toLowerCase() === tagFilter.toLowerCase())
      );
    }

    if (query.trim()) {
      const q = query.toLowerCase().trim();
      const tokens = q.split(/\s+/).filter(Boolean);

      const scored = list
        .map((article) => {
          const title = (article.title || '').toLowerCase();
          const excerpt = (article.excerpt || '').toLowerCase();
          const tagsStr = (article.tags || []).join(' ').toLowerCase();
          const category = (article.category || '').toLowerCase();

          let score = 0;
          tokens.forEach((kw) => {
            if (title.includes(kw)) score += 10;
            if (tagsStr.includes(kw)) score += 6;
            if (excerpt.includes(kw)) score += 4;
            if (category.includes(kw)) score += 3;
          });

          return { article, score };
        })
        .filter((item) => item.score > 0);

      scored.sort((a, b) => b.score - a.score);
      list = scored.map((s) => s.article);
    } else {
      list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    if (sort === 'oldest') {
      list.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    } else if (sort === 'az') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [initialArticles, query, tagFilter, sort]);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    initialArticles.forEach((a) => {
      a.tags?.forEach((t) => tagSet.add(t));
    });
    return Array.from(tagSet).sort();
  }, [initialArticles]);

  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(
    `Halo Riz.Net, saya butuh panduan untuk kendala: ${query || 'perangkat hardware'}`
  )}`;

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100">
      <div className="relative border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400 mb-6">
            <Link href="/" className="hover:text-emerald-500 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/services" className="hover:text-emerald-500 transition-colors">
              Knowledge Base
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-800 dark:text-zinc-200 font-medium">Pencarian</span>
          </nav>

          <div className="text-center max-w-2xl mx-auto mb-8">
            <Badge className="mb-3 bg-emerald-500/10 text-emerald-600 dark:text-[#00d4aa] border-emerald-500/20 px-3 py-1 text-xs">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Sistem Pencarian Solusi &amp; Diagnosa
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              {query ? (
                <>
                  Hasil untuk &ldquo;
                  <span className="text-emerald-600 dark:text-[#00d4aa]">{query}</span>
                  &rdquo;
                </>
              ) : (
                'Pusat Solusi & Diagnosa Teknis'
              )}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              Temukan panduan troubleshooting logic board, estimasi pergantian komponen, dan
              tutorial langsung dari teknisi.
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto">
            <div className="relative flex items-center shadow-lg rounded-2xl overflow-hidden border border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 focus-within:ring-2 focus-within:ring-emerald-500 transition-all">
              <Search className="w-5 h-5 text-slate-400 ml-4 flex-shrink-0" />
              <Input
                type="text"
                placeholder="Ketik kata kunci: hp, ssd, overheat, laptop lemot, baterai..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-13 text-sm sm:text-base bg-transparent px-3"
              />
              {inputVal && (
                <button
                  type="button"
                  onClick={() => {
                    setInputVal('');
                    router.push('/search');
                  }}
                  className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <Button
                type="submit"
                className="m-1.5 h-10 px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#00d4aa] dark:hover:bg-[#00b894] dark:text-zinc-950 font-semibold text-xs sm:text-sm transition-all"
              >
                Cari
              </Button>
            </div>
            <div className="mt-2 text-center text-xs text-slate-400 dark:text-zinc-500">
              Pilihan cepat:{' '}
              {['hp', 'ssd', 'laptop', 'overheat'].map((word) => (
                <span
                  key={word}
                  className="underline cursor-pointer hover:text-emerald-500 mr-2"
                  onClick={() => {
                    setInputVal(word);
                    router.push(`/search?q=${encodeURIComponent(word)}`);
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 p-4 bg-white dark:bg-zinc-900/60 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm">
              <div className="flex items-center gap-2 flex-wrap text-xs sm:text-sm">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {filteredResults.length} hasil ditemukan
                </span>
                {query && (
                  <Badge
                    variant="secondary"
                    className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-[#00d4aa] border border-emerald-500/20"
                  >
                    &ldquo;{query}&rdquo;
                  </Badge>
                )}
                {tagFilter && (
                  <Badge
                    variant="secondary"
                    className="bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                  >
                    #{tagFilter}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs text-slate-500 dark:text-zinc-400">Urutkan:</span>
                <select
                  value={sort}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="text-xs font-medium bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg px-2.5 py-1.5 text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="newest">Terbaru</option>
                  <option value="oldest">Terlama</option>
                  <option value="az">Judul A–Z</option>
                </select>
              </div>
            </div>

            {filteredResults.length > 0 ? (
              <div className="space-y-4">
                {filteredResults.map((article, idx) => (
                  <SearchResultCard
                    key={article.slug || idx}
                    article={article}
                    query={query}
                  />
                ))}
              </div>
            ) : (
              <EmptyState query={query} tagFilter={tagFilter} />
            )}

            <div className="mt-10">
              <AdSlot adSlot="5725628999" format="rectangle" />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-white dark:bg-zinc-900/60 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Topik Diagnosa Populer
              </h3>
              <div className="space-y-1.5">
                {POPULAR_SEARCHES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.query}
                      href={`/search?q=${encodeURIComponent(item.query)}`}
                      className="group flex items-center gap-3 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800/60 transition-all border border-transparent hover:border-slate-200 dark:hover:border-zinc-700"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-slate-700 dark:text-zinc-300 group-hover:bg-emerald-500/10 group-hover:text-emerald-600 dark:group-hover:text-[#00d4aa] transition-colors flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-xs text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-[#00d4aa] transition-colors">
                          {item.query}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-zinc-500 truncate">
                          {item.desc}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900/60 rounded-2xl border border-slate-200 dark:border-zinc-800 p-5 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4 text-emerald-500" />
                Kategori Masalah
              </h3>
              <div className="flex flex-wrap gap-1.5">
                <Link href="/search">
                  <Badge
                    variant={tagFilter ? 'outline' : 'secondary'}
                    className="cursor-pointer text-xs transition-colors"
                  >
                    Semua
                  </Badge>
                </Link>
                {allTags.slice(0, 15).map((tag) => (
                  <Link key={tag} href={`/search?tag=${encodeURIComponent(tag.toLowerCase())}`}>
                    <Badge
                      variant={
                        tagFilter.toLowerCase() === tag.toLowerCase() ? 'secondary' : 'outline'
                      }
                      className="cursor-pointer text-[11px] transition-colors"
                    >
                      #{tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent rounded-2xl border border-emerald-500/20 p-5 text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-emerald-500/20 text-emerald-600 dark:text-[#00d4aa] rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                Tidak Menemukan Solusi?
              </h4>
              <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1 mb-4 leading-relaxed">
                Konsultasikan langsung keluhan kerusakan motherboard, hardware, atau sistem Anda
                kepada teknisi kami.
              </p>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Tanya Teknisi via WA
              </a>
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
}: {
  article: SearchArticleItem;
  query: string;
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
      <article className="relative bg-white dark:bg-zinc-900/60 rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 hover:border-emerald-500/40 dark:hover:border-[#00d4aa]/40 hover:shadow-lg transition-all duration-300">
        <div className="flex flex-col sm:flex-row gap-4 p-5">
          <div className="flex-shrink-0 w-full sm:w-44 h-40 sm:h-28 rounded-xl overflow-hidden bg-slate-100 dark:bg-zinc-800 relative">
            <SafeImage
              src={article.thumbnail}
              fallbackSrc="/og.webp"
              alt={article.title}
              width={180}
              height={112}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-zinc-400 mb-1.5 flex-wrap">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {formattedDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  {article.readingTime || 4} menit baca
                </span>
                {article.category && (
                  <>
                    <span>•</span>
                    <Badge
                      variant="outline"
                      className="text-[10px] py-0 h-4 border-slate-300 dark:border-zinc-700"
                    >
                      {article.category}
                    </Badge>
                  </>
                )}
              </div>
              <h2
                className="font-bold text-base sm:text-lg text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-[#00d4aa] transition-colors line-clamp-2"
                dangerouslySetInnerHTML={{ __html: highlightedTitle }}
              />
              {article.excerpt && (
                <p
                  className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 line-clamp-2 mt-1 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: highlightedExcerpt }}
                />
              )}
            </div>
            <div className="flex items-center justify-between gap-3 pt-3 mt-2 border-t border-slate-100 dark:border-zinc-800/80">
              <div className="flex items-center gap-1 flex-wrap flex-1">
                {article.tags?.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 rounded-md font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-[#00d4aa] flex items-center gap-1 group-hover:gap-1.5 transition-all">
                Baca Solusi <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

function EmptyState({ query, tagFilter }: { query: string; tagFilter: string }) {
  return (
    <div className="text-center py-14 px-6 bg-white dark:bg-zinc-900/40 rounded-2xl border border-slate-200 dark:border-zinc-800">
      <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 dark:bg-zinc-800/80 rounded-2xl flex items-center justify-center text-slate-400">
        <AlertCircle className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
        Tidak Ada Hasil yang Cocok
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
        {query ? (
          <>
            Tidak ditemukan artikel dengan kata kunci &ldquo;
            <strong className="text-slate-800 dark:text-zinc-200">{query}</strong>
            &rdquo;. Coba gunakan kata yang lebih umum.
          </>
        ) : tagFilter ? (
          <>Belum ada artikel yang masuk ke dalam kategori #{tagFilter}.</>
        ) : (
          'Masukkan kata kunci di kotak pencarian di atas.'
        )}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
        <Link
          href="/services"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-zinc-100 dark:text-slate-900 font-semibold text-xs transition-all"
        >
          <BookOpen className="w-4 h-4" />
          Lihat Semua Layanan
        </Link>
        <Link
          href={`https://wa.me/6282257660240?text=${encodeURIComponent(
            `Halo teknisi Riz.Net, saya mencari panduan tentang: ${query || 'kendala teknis'}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all"
        >
          <MessageSquare className="w-4 h-4" />
          Konsultasi via WhatsApp
        </Link>
      </div>
    </div>
  );
}
