'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ViewCounter } from '@/components/view-counter';
import { CommentSectionWrapper } from '@/components/comment-section/comment-section-wrapper';

// ===== TYPES =====
interface RelatedArticle {
  slug: string;
  title: string;
}

interface ArticleClientProps {
  slug: string;
  title: string;
  tags: string[];
  author: string;
  date: string;
  updated?: string;
  readingTime: number;
  content: string;
  waUrl: string;
  relatedArticles?: RelatedArticle[];
}

// ===== UTM TRACKER (Client Component) =====
function UtmTracker({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');
  const ref = searchParams.get('ref');

  useEffect(() => {
    // Track UTM parameters (only in development or if analytics enabled)
    if (process.env.NODE_ENV === 'development') {
      console.log('[Article] Viewed:', {
        slug,
        utmSource,
        utmMedium,
        utmCampaign,
        ref,
      });
    }

    // Send to analytics if needed
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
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

// ===== MAIN COMPONENT =====
export default function ArticleClient({
  slug,
  title,
  tags,
  author,
  date,
  updated,
  readingTime,
  content,
  waUrl,
  relatedArticles = [],
}: ArticleClientProps) {
  // Validate content
  if (!content || typeof content !== 'string') {
    return (
      <div className="text-center py-12">
        <p className="text-destructive text-lg">
          Gagal memuat konten artikel.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block text-primary hover:underline"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    );
  }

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

  return (
    <>
      {/* UTM Tracker (with Suspense for useSearchParams) */}
      <Suspense fallback={null}>
        <UtmTracker slug={slug} />
      </Suspense>

      {/* View Counter */}
      <Suspense fallback={<div className="h-6 w-24 bg-muted rounded animate-pulse mb-8" />}>
        <ViewCounter slug={slug} />
      </Suspense>

      {/* Article Header */}
      <header className="text-center mb-8">
        <h1
          className="text-3xl md:text-4xl font-bold text-primary dark:text-primary-foreground mb-4"
          itemProp="headline"
        >
          {title}
        </h1>

        <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground mb-4">
          <time dateTime={date} itemProp="datePublished">
            {formattedDate}
          </time>

          {formattedUpdated && (
            <span>
              (Diperbarui{' '}
              <time dateTime={updated} itemProp="dateModified">
                {formattedUpdated}
              </time>
              )
            </span>
          )}

          <span>• {readingTime} menit baca</span>
          <span itemProp="author">• Oleh {author}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {tags.map((tag, i) => (
            <Badge
              key={i}
              variant="secondary"
              className="bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-200"
            >
              #{tag}
            </Badge>
          ))}
        </div>
      </header>

      {/* Article Content */}
      <div
        className="article-content prose prose-lg max-w-none dark:prose-invert prose-headings:text-primary dark:prose-headings:text-primary-foreground"
        itemProp="articleBody"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      {/* WhatsApp CTA */}
      <Card className="mt-10 p-6 text-center bg-green-50 dark:bg-green-900/20 border-l-4 border-green-600 dark:border-green-500">
        <p className="mb-3 font-medium text-green-800 dark:text-green-200">
          💡 Butuh bantuan teknis terkait topik ini?
          <br />
          <strong>Konsultasi gratis via WhatsApp 24/7:</strong>
        </p>
        <Link
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          Chat Sekarang → +62 822-5766-0240
        </Link>
      </Card>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-12" itemProp="relatedLink">
          <h2 className="text-2xl font-bold mb-4 text-center text-primary dark:text-primary-foreground">
            Artikel Terkait
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/${item.slug}`}
                className="block group"
              >
                <Card className="p-4 h-full hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700">
                  <h3 className="font-bold text-primary dark:text-primary-foreground group-hover:text-primary/90 line-clamp-2">
                    {item.title}
                  </h3>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Comments */}
      <div className="mt-12">
        <Suspense fallback={<div className="h-48 animate-pulse bg-muted rounded-lg" />}>
          <CommentSectionWrapper slug={slug} />
        </Suspense>
      </div>
    </>
  );
}