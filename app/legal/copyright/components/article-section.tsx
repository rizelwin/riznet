import { Card } from '@/components/ui/card';

interface ArticleSectionProps {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function ArticleSection({ id, number, title, subtitle, children }: ArticleSectionProps) {
  return (
    <Card id={id} className="p-6 md:p-8 bg-white dark:bg-slate-900/50 border-l-4 border-blue-900 dark:border-blue-300 shadow-lg hover:shadow-xl transition-shadow scroll-mt-24">
      <div className="flex items-start gap-4 mb-6 pb-4 border-b-2 border-blue-900/10 dark:border-blue-300/10">
        <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-blue-900 to-blue-950 border-2 border-amber-500 flex items-center justify-center shadow-md">
          <span className="font-serif text-2xl font-bold text-amber-400">{number}</span>
        </div>
        <div className="flex-1">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">
            ARTICLE {number}
          </p>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-blue-900 dark:text-blue-300 tracking-wide">
            {title}
          </h2>
          <p className="text-sm font-serif italic text-slate-600 dark:text-slate-400 mt-1">
            {subtitle}
          </p>
        </div>
      </div>
      <div className="font-serif text-slate-800 dark:text-slate-200 leading-relaxed space-y-3 text-justify">
        {children}
      </div>
    </Card>
  );
}