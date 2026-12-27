// app/(main)/[slug]/ArticleClient.tsx
'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import SmartLink from '@/components/SmartLink';
import AdUnit from '@/components/ads/AdUnit';
import RelatedArticleCard from '@/components/RelatedArticleCard';
import { ViewCounter } from '@/components/view-counter';
import { CommentSectionWrapper } from '@/components/comment-section/comment-section-wrapper';
import {
  Calendar,
  Clock,
  User,
  Share2,
  MessageCircle,
  ArrowRight,
  TrendingUp,
  BookOpen,
  Zap,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Tag as TagIcon,
  Check,
} from 'lucide-react';

import { injectAdsIntoContent } from '@/lib/utils/inject-ads';

interface RelatedArticle {
  slug: string;
  title: string;
  thumbnail?: string;
  excerpt?: string;
  tags?: string[];
  readingTime?: number;
  date?: string;
}

interface ArticleClientProps {
  slug: string;
  title: string;
  tags: string[];
  autoTags?: string[];
  author: string;
  date: string;
  updated?: string;
  readingTime: number;
  content: string;
  waUrl: string;
  relatedArticles?: RelatedArticle[];
  thumbnail?: string;
}

function UtmTracker({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');
  const ref = searchParams.get('ref');

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[Article] Viewed:', { slug, utmSource, utmMedium, utmCampaign, ref });
    }
    if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', 'page_view', {
        page_title: slug,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        ref,
      });
    }
  }, [slug, utmSource, utmMedium, utmCampaign, ref]);

  return null;
}

function ArticleError() {
  return (
    <div className="text-center py-16 px-4">
      <div className="w-20 h-20 mx-auto mb-6 bg-red-100 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-2xl flex items-center justify-center">
        <AlertCircle className="w-10 h-10 text-red-500" />
      </div>
      <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Gagal Memuat Artikel</h2>
      <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-md mx-auto text-sm leading-relaxed">
        Maaf, terjadi kesalahan saat memuat konten artikel. Silakan coba lagi atau kembali ke beranda.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all shadow-sm active:scale-95"
        >
          Kembali ke Beranda
        </Link>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white rounded-xl font-semibold transition-all active:scale-95"
        >
          <Zap className="w-4 h-4" /> Coba Lagi
        </button>
      </div>
    </div>
  );
}

export default function ArticleClient({
  slug,
  title,
  tags,
  autoTags = [],
  author,
  date,
  updated,
  readingTime,
  content,
  waUrl,
  relatedArticles = [],
}: ArticleClientProps) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!content || typeof content !== 'string') return <ArticleError />;

  const injectedContent = injectAdsIntoContent(content);

  const formattedDate = new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedUpdated = updated
    ? new Date(updated).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
      }
    }

    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <Suspense fallback={null}>
        <UtmTracker slug={slug} />
      </Suspense>

      <Suspense fallback={<div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-8" />}>
        <ViewCounter slug={slug} />
      </Suspense>

      <header className="mb-10 text-center sm:text-left">
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 dark:text-white mb-6 leading-tight tracking-tight"
          itemProp="headline"
        >
          {title}
        </h1>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <time dateTime={date} itemProp="datePublished">
              {formattedDate}
            </time>
          </div>

          {formattedUpdated && (
            <>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Diperbarui{' '}
                  <time dateTime={updated} itemProp="dateModified">
                    {formattedUpdated}
                  </time>
                </span>
              </div>
            </>
          )}

          <span className="text-zinc-300 dark:text-zinc-700">•</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>{readingTime} menit baca</span>
          </div>

          <span className="text-zinc-300 dark:text-zinc-700">•</span>
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span itemProp="author">{author}</span>
          </div>
        </div>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-6">
            {tags.map((tag, i) => (
              <Badge
                key={`orig-${i}`}
                variant="secondary"
                className="bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        {mounted && (
          <div className="flex items-center justify-between pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <span className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-[#00d4aa]" />
              Bagikan artikel ini
            </span>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 transition-all active:scale-95 border border-zinc-200 dark:border-zinc-700/60"
              aria-label="Share article"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Link</span>
                </>
              )}
            </button>
          </div>
        )}
      </header>

      <div className="my-8 p-3 bg-zinc-50 dark:bg-zinc-950/40 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex justify-center overflow-hidden">
        <AdUnit type="BANNER_300x250" className="w-full max-w-[300px]" />
      </div>

      <div
        className="article-content prose prose-zinc lg:prose-lg max-w-none dark:prose-invert
          prose-p:leading-relaxed prose-p:text-zinc-700 dark:prose-p:text-zinc-300
          prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-zinc-900 dark:prose-headings:text-white
          prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:border-b prose-h2:border-zinc-200 dark:prose-h2:border-zinc-800/80 prose-h2:pb-3 prose-h2:mt-10
          prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-8
          prose-strong:font-semibold prose-strong:text-zinc-900 dark:prose-strong:text-white
          prose-li:text-zinc-700 dark:prose-li:text-zinc-300
          prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline"
        itemProp="articleBody"
        dangerouslySetInnerHTML={{ __html: injectedContent }}
      />

      <div className="my-10 p-3 bg-zinc-50 dark:bg-zinc-950/40 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <AdUnit type="NATIVE_BANNER" className="w-full" />
      </div>

      {autoTags.length > 0 && (
        <section className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-sm">
              <TagIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Topik & Tag Terkait</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {autoTags.length} tag terdeteksi otomatis dari analisis konten
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {autoTags.map((tag, index) => (
              <Link
                key={`auto-${index}`}
                href={`/artikel?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`}
                className="group"
              >
                <Badge
                  variant="secondary"
                  className={`px-3 py-1.5 text-xs font-medium rounded-xl transition-all duration-300 active:scale-95 ${
                    index < 5
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-sm'
                      : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700/60'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {index < 5 && <TrendingUp className="w-3.5 h-3.5" />}#{tag}
                  </span>
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Card className="mt-12 p-6 sm:p-8 text-center bg-gradient-to-br from-emerald-500/5 to-teal-500/10 border border-emerald-500/20 rounded-3xl shadow-sm">
        <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <MessageCircle className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Butuh Bantuan Teknis?</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 max-w-md mx-auto leading-relaxed">
          Konsultasi langsung seputar jaringan, server, dan web. Respon cepat via WhatsApp.
        </p>

        <SmartLink
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-bold text-base transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5 active:scale-98 overflow-hidden"
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
          <span className="relative z-10">Chat Sekarang</span>
          <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
        </SmartLink>

        <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-4">+62 822-5766-0240 • Konsultasi Terbuka</p>
      </Card>

      <div className="mt-14">
        <Suspense fallback={<div className="h-40 animate-pulse bg-zinc-100 dark:bg-zinc-800 rounded-2xl" />}>
          <CommentSectionWrapper slug={slug} />
        </Suspense>
      </div>

      {relatedArticles.length > 0 && (
        <section className="mt-16 pt-12 border-t border-zinc-200 dark:border-zinc-800" itemProp="relatedLink">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full" />
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-500" />
              Baca Juga
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedArticles.slice(0, 4).map((item) => (
              <RelatedArticleCard key={item.slug} {...item} compact={true} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <SmartLink
              href="/artikel"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 rounded-xl font-semibold text-sm transition-all shadow-sm active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>Lihat Semua Artikel</span>
              <ChevronRight className="w-4 h-4" />
            </SmartLink>
          </div>
        </section>
      )}
    </article>
  );
}
