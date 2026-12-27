// components/RelatedArticleCard.tsx
'use client';

import Link from 'next/link';
import { SafeImage } from '@/components/safe-image';
import { 
  Clock, 
  ArrowRight, 
  Flame, 
  Calendar,
  Sparkles
} from 'lucide-react';

interface RelatedArticleCardProps {
  title: string;
  slug: string;
  thumbnail?: string;
  excerpt?: string;
  tags?: string[];
  readingTime?: number;
  date?: string;
  rank?: number;
  featured?: boolean;
  compact?: boolean;
  isSponsored?: boolean;
}

export default function RelatedArticleCard({
  title,
  slug,
  thumbnail,
  excerpt,
  tags = [],
  readingTime,
  date,
  rank,
  featured = false,
  compact = false,
  isSponsored = false,
}: RelatedArticleCardProps) {
  const isTopRanked = rank !== undefined && rank <= 3;

  return (
    <Link
      href={`/${slug}`}
      className={`group block relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
        featured ? 'ring-2 ring-blue-500 dark:ring-blue-400' : ''
      }`}
    >
      {featured && (
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm">
            <Flame className="w-3 h-3" />
            Featured
          </span>
        </div>
      )}

      {isSponsored && (
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-600 text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm">
            <Sparkles className="w-3 h-3" />
            Sponsored
          </span>
        </div>
      )}

      {isTopRanked && (
        <div className="absolute top-3 left-3 z-10">
          <div
            className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-sm shadow-lg ${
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

      <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${compact ? 'h-24' : 'h-40'}`}>
        <SafeImage
          src={thumbnail || `/og/${slug}.webp`}
          fallbackSrc="/og.webp"
          alt={title}
          width={400}
          height={compact ? 96 : 160}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="w-8 h-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
            <ArrowRight className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </div>

      <div className={`p-4 ${compact ? 'py-3' : ''}`}>
        <h3 className={`font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${compact ? 'text-sm line-clamp-2' : 'text-base line-clamp-2 mb-2'}`}>
          {title}
        </h3>

        {!compact && excerpt && (
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3 leading-relaxed">
            {excerpt}
          </p>
        )}

        <div className="flex items-center gap-2 flex-wrap">
          {date && (
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Calendar className="w-3 h-3" />
              {new Date(date).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
              })}
            </span>
          )}

          {readingTime && (
            <>
              {date && <span className="text-slate-300 dark:text-slate-700">•</span>}
              <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3 h-3" />
                {readingTime} min
              </span>
            </>
          )}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium border border-blue-200/50 dark:border-blue-700/50"
              >
                #{tag}
              </span>
            ))}
            {tags.length > 2 && (
              <span className="text-[10px] px-2 py-0.5 text-slate-400 font-medium">
                +{tags.length - 2}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </Link>
  );
}