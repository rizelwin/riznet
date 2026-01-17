'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ViewCounter } from '@/components/view-counter';
import { CommentSectionWrapper } from '@/components/comment-section-wrapper';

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
}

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
}: ArticleClientProps) {
  const searchParams = useSearchParams();
  const utmSource = searchParams.get('utm_source');
  const ref = searchParams.get('ref');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      console.log('[Article] Viewed:', { slug, utmSource, ref });
    }
  }, [slug, utmSource, ref]);

  if (!content || typeof content !== 'string') {
    return <div className="text-destructive">Failed to load article content.</div>;
  }

  return (
    <>
      <Suspense fallback={<div className="h-6 w-24 bg-muted rounded animate-pulse mb-8"/>}>
        <ViewCounter slug={slug}/>
      </Suspense>

      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-primary dark:text-primary-foreground mb-4">
          {title}
        </h1>
        <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground mb-4">
          <time dateTime={date}>
            {new Date(date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          {updated && (
            <span>
              (Updated{' '}
              <time dateTime={updated}>
                {new Date(updated).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
              )
            </span>
          )}
          <span>• {readingTime} min read</span>
          <span>• By {author}</span>
          {utmSource && (
            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded dark:bg-primary/20 dark:text-primary">
              Source: {utmSource}
            </span>
          )}
        </div>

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

      <div
        className="article-content prose prose-lg max-w-none dark:prose-invert prose-headings:text-primary dark:prose-headings:text-primary-foreground"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      <Card className="mt-10 p-6 text-center bg-green-50 dark:bg-green-900/20 border-l-4 border-green-600 dark:border-green-500">
        <p className="mb-3 font-medium text-green-800 dark:text-green-200">
          💡 Need technical help with this topic?  
          <br />
          <strong>Free 24/7 WhatsApp Consultation:</strong>
        </p>
        <Link
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          Chat Now → +62 822-5766-0240
        </Link>
      </Card>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-4 text-center text-primary dark:text-primary-foreground">
          Related Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'How to Use Network Reset in Windows Without Reinstalling',
              slug: 'cara-gunakan-network-reset-windows-aman',
            },
            {
              title: 'PowerShell for Diagnosing WiFi Issues — Beginner’s Guide',
              slug: 'powershell-diagnosa-masalah-wifi-pemula',
            },
          ].map((item, i) => (
            <Link key={i} href={`/${item.slug}`} className="block group">
              <Card className="p-4 h-full hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold text-primary dark:text-primary-foreground group-hover:text-primary/90 line-clamp-2">
                  {item.title}
                </h3>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Suspense fallback={<div className="h-48 animate-pulse bg-muted rounded-lg mt-8"/>}>
       <CommentSectionWrapper slug={slug}/>
      </Suspense>
    </>
  );
}