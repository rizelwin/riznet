import Link from 'next/link';
import { getMostUsedTags } from '@/lib/articles';
import { Badge } from '@/components/ui/badge';
import { Tag, TrendingUp } from 'lucide-react';

export async function AutoTags() {
  const popularTags = getMostUsedTags(30);

  if (popularTags.length === 0) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-1.5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg">
          <Tag className="w-4 h-4 text-white" />
        </div>
        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
          Popular Tags
          <TrendingUp className="w-4 h-4 text-blue-600" />
        </h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {popularTags.map(({ tag, count }) => (
          <Link
            key={tag}
            href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`}
            className="group"
          >
            <Badge
              variant="secondary"
              className="bg-gradient-to-r from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 
                         hover:from-blue-100 hover:to-indigo-100 
                         dark:hover:from-blue-900/40 dark:hover:to-indigo-900/40
                         text-slate-700 dark:text-slate-300
                         hover:text-blue-800 dark:hover:text-blue-200
                         border border-slate-200 dark:border-slate-700
                         hover:border-blue-300 dark:hover:border-blue-700
                         transition-all duration-300 hover:shadow-md hover:-translate-y-0.5
                         px-3 py-1.5 text-xs font-medium"
            >
              <span className="flex items-center gap-1.5">
                #{tag}
                <span className="text-[10px] text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-300">
                  ({count})
                </span>
              </span>
            </Badge>
          </Link>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <Link
          href="/artikel"
          className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 
                     font-medium flex items-center gap-1 transition-colors"
        >
          Lihat Semua Tags →
        </Link>
      </div>
    </div>
  );
}