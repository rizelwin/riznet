// components/RelatedArticles.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import { SafeImage } from '@/components/safe-image';
import AdUnit from '@/components/ads/AdUnit';
import { 
  TrendingUp, 
  Clock, 
  ArrowRight, 
  Flame, 
  Zap,
  BookOpen,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface RelatedArticle {
  title: string;
  slug: string;
  og_image?: string;
  tags?: string[];
  excerpt?: string;
  readingTime?: number;
  date?: string;
}

interface RelatedArticlesProps {
  articles: RelatedArticle[];
  title?: string;
  limit?: number;
  showViewAll?: boolean;
  viewAllLink?: string;
  compact?: boolean;
}

export default function RelatedArticles({
  articles,
  title = 'Artikel Terkait',
  limit,
  showViewAll = true,
  viewAllLink = '/artikel',
  compact = false,
}: RelatedArticlesProps) {
  if (!articles || articles.length === 0) return null;

  const displayArticles = limit ? articles.slice(0, limit) : articles;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      <div className="relative px-5 py-4 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
              {title}
            </h2>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-medium">{displayArticles.length} artikel</span>
          </div>
        </div>
      </div>
      
      <div className={`divide-y divide-slate-100 dark:divide-slate-800 ${compact ? 'p-3' : 'p-4'}`}>
        
        <div className="mb-4 w-full flex justify-center">
          <AdUnit type="NATIVE_BANNER" className="w-full" />
        </div>

        <ul className="space-y-1">
          {displayArticles.map((item, index) => {
            const rank = index + 1;
            const isTop3 = rank <= 3;
            
            return (
              <li key={item.slug}>
                <Link
                  href={`/${item.slug}`}
                  className="group flex gap-3 items-start p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                >
                  {isTop3 && (
                    <div className="flex-shrink-0 mt-0.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-md ${
                          rank === 1
                            ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                            : rank === 2
                            ? 'bg-gradient-to-br from-slate-300 to-slate-400'
                            : 'bg-gradient-to-br from-orange-400 to-amber-600'
                        }`}
                        title={`Top ${rank} article`}
                      >
                        {rank}
                      </div>
                    </div>
                  )}

                  {!compact && (
                    <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                      <SafeImage
                        src={item.og_image || `/og/${item.slug}.webp`}
                        fallbackSrc="/og.webp"
                        alt={item.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-1.5 line-clamp-2">
                      {item.title}
                    </h3>

                    {!compact && item.excerpt && (
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">
                        {item.excerpt}
                      </p>
                    )}

                    <div className="flex items-center gap-2 flex-wrap">
                      {item.readingTime && (
                        <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Clock className="w-3 h-3" />
                          {item.readingTime} min
                        </span>
                      )}

                      {item.tags && item.tags.length > 0 && (
                        <div className="flex items-center gap-1">
                          {item.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded font-medium"
                            >
                              #{tag}
                            </span>
                          ))}
                          {item.tags.length > 2 && (
                            <span className="text-[10px] text-slate-400">
                              +{item.tags.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex-shrink-0 flex items-center self-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                {index === 1 && displayArticles.length > 2 && (
                  <div className="py-4 flex justify-center border-y border-slate-100 dark:border-slate-800 my-2">
                    <AdUnit type="BANNER_300x250" className="w-full max-w-[300px]" />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {showViewAll && (
        <div className="px-4 pb-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <SmartLink
            href={viewAllLink}
            className="group flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow-md"
          >
            <BookOpen className="w-4 h-4" />
            <span>Lihat Semua Artikel</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </SmartLink>
        </div>
      )}
    </div>
  );
}