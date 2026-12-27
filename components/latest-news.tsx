// components/LatestNews.tsx
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAllArticles } from '@/lib/articles';
import AdUnit from '@/components/ads/AdUnit';
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  ArrowRight, 
  Flame, 
  Eye,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface LatestNewsProps {
  limit?: number;
  excludeSlug?: string;
  showRank?: boolean;
  showViewAll?: boolean;
  compact?: boolean;
}

export default async function LatestNews({
  limit = 5,
  excludeSlug,
  showRank = true,
  showViewAll = true,
  compact = false,
}: LatestNewsProps) {
  const allArticles = getAllArticles();
  const latestArticles = [...allArticles]
    .filter((a) => a.slug !== excludeSlug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);

  if (latestArticles.length === 0) {
    return (
      <Card className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="text-center py-4">
          <Eye className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Belum ada artikel terbaru.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="relative px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-amber-500" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-sm">
              <Flame className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                Latest News
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Update terbaru dari kami
              </p>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-red-50 dark:bg-red-900/20 rounded-full">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">
              Live
            </span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div className="w-full flex justify-center">
          <AdUnit type="NATIVE_BANNER" className="w-full" />
        </div>

        <ul className="space-y-1">
          {latestArticles.map((article, index) => {
            const rank = index + 1;
            const isTop3 = rank <= 3;
            
            return (
              <li key={article.slug}>
                <Link
                  href={`/${article.slug}`}
                  className="group flex gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-200"
                >
                  {showRank && isTop3 && (
                    <div className="flex-shrink-0 relative">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs shadow-md ${
                          rank === 1
                            ? 'bg-gradient-to-br from-amber-400 to-orange-500'
                            : rank === 2
                            ? 'bg-gradient-to-br from-slate-300 to-slate-400'
                            : 'bg-gradient-to-br from-orange-400 to-amber-600'
                        }`}
                      >
                        {rank}
                      </div>
                    </div>
                  )}

                  {!compact && (
                    <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                      <Image
                        src={article.thumbnail || `/og/${article.slug}.webp`}
                        alt={article.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="64px"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/og.webp';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-1.5">
                      {article.title}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <time dateTime={article.date}>
                          {new Date(article.date).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </time>
                      </span>
                      <span className="text-slate-300 dark:text-slate-700">•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {article.readingTime || 5} min
                      </span>
                    </div>

                    {index < 2 && article.tags && article.tags.length > 0 && (
                      <div className="flex items-center gap-1 mt-1.5">
                        {article.tags.slice(0, 1).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-1.5 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded font-medium"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex-shrink-0 flex items-center self-center">
                    <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-700 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>

                {index === 1 && latestArticles.length > 2 && (
                  <div className="py-3 flex justify-center border-y border-slate-100 dark:border-slate-800 my-2">
                    <AdUnit type="BANNER_300x250" className="w-full max-w-[300px]" />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {showViewAll && (
        <div className="px-4 pb-4">
          <SmartLink
            href="/update-news"
            className="group flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow-md"
          >
            <Eye className="w-4 h-4" />
            <span>View All News</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </SmartLink>
        </div>
      )}
    </Card>
  );
}