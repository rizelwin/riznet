import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

import { AdSlot } from '@/components/ad-slot';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getArticleBySlug, getRelatedArticles, getAllArticles } from '@/lib/articles';
import { markdownToHtml } from '@/lib/markdown-to-html';
import { generateFAQFromTitle } from '@/lib/utils/generateFAQFromTitle';
import { CommentSectionWrapper } from '@/components/comment-section/comment-section-wrapper';
import RelatedArticleCard from '@/components/RelatedArticleCard';

const BASE_URL = 'https://riznetofficial.com';

// ✅ Generate static params untuk SEMUA slug (untuk static export)
export function generateStaticParams() {
  const articles = getAllArticles();
  
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

// ✅ generateMetadata untuk SEO per artikel
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug); // ✅ SYNC (tanpa await)
  
  if (!article) notFound();

  const title = `${article.title} — Service HP & Laptop Profesional di Jakarta | Riz.Net`;
  const description = `${article.excerpt || 'Solusi teknis berdasarkan 1.200+ kasus nyata di Jakarta.'} Konsultasi gratis, garansi 2 bulan.`;
  
  const imageUrl = article.thumbnail?.startsWith('http')
    ? article.thumbnail
    : `${BASE_URL}${article.thumbnail || '/og/default.jpg'}`;

  return {
    title,
    description,
    keywords: [
      ...(article.tags || []),
      'service hp jakarta',
      'service laptop jakarta',
      'teknisi elektronika jakarta',
      'perbaikan pc jakarta',
      'garansi 2 bulan',
      'konsultasi gratis',
    ],
    authors: [{ name: article.author || 'RizelWinhaner', url: `${BASE_URL}/about` }],
    alternates: { canonical: `${BASE_URL}/${slug}` },
    openGraph: {
      type: 'article',
      locale: 'id-ID',
      title,
      description,
      siteName: 'Riz.Net Official',
      url: `${BASE_URL}/${slug}`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `Ilustrasi: ${article.title} — Riz.Net`,
        },
      ],
      publishedTime: article.date,
      modifiedTime: article.date,
      section: 'Artikel Teknis',
    },
    twitter: {
      card: 'summary_large_image',
      site: '@rizelwinhaner',
      creator: '@rizelwinhaner',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug); // ✅ SYNC (tanpa await)
  
  if (!article) notFound();

  // ✅ Render markdown ke HTML
  let contentHtml = '';
  try {
    const raw = await markdownToHtml(article.content || '');
    contentHtml = typeof raw === 'string' ? raw : '<p>Konten tidak valid.</p>';
  } catch (error) {
    console.error('Error rendering markdown:', error);
    contentHtml = '<p>Maaf, konten artikel tidak dapat ditampilkan saat ini.</p>';
  }

  const ogImageUrl = article.thumbnail?.startsWith('http')
    ? article.thumbnail
    : `${BASE_URL}${article.thumbnail || '/og/default.jpg'}`;

  const waText = `Saya baca artikel: ${article.title}, butuh bantuan`;
  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(waText)}`;

  // ✅ Generate FAQ
  let faqs = generateFAQFromTitle(article.title, 'Perbaikan Elektronika');
  if (faqs.length === 0) {
    faqs = [
      {
        question: `Apa isi artikel ini?`,
        answer: article.excerpt || 'Artikel ini memberikan solusi teknis berdasarkan pengalaman perbaikan nyata di Jakarta.',
      },
      {
        question: 'Apakah Riz.Net memberikan garansi?',
        answer: 'Ya. Kami memberikan garansi penuh 2 bulan untuk semua layanan perangkat keras dan perangkat lunak.',
      },
      {
        question: 'Apakah konsultasi gratis?',
        answer: 'Ya. Konsultasi dan diagnosa awal sepenuhnya gratis — tanpa komitmen apa pun.',
      },
    ];
  }

  // ✅ Schema.org: TechArticle
  const techArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt || '',
    text: article.excerpt || '',
    datePublished: article.date,
    dateModified: article.date,
    author: {
      '@type': 'Person',
      name: article.author || 'RizelWinhaner',
      url: `${BASE_URL}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'CV Rizelwinhaner Teknologi',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.svg`,
        width: 192,
        height: 192,
      },
    },
    image: ogImageUrl,
    articleSection: 'Artikel Teknis',
    keywords: (article.tags || []).join(', '),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/${slug}`,
    },
    proficiencyLevel: 'Pemula',
    dependencies: 'Smartphone, laptop, atau PC',
  };

  // ✅ Schema.org: FAQPage
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // ✅ Related articles (deterministic - no random)
  const relatedArticles = getRelatedArticles(slug, 2);

  return (
    <div className="container py-6">
      {/* Ad: Top */}
      <div className="ads-wrapper mb-6">
        <Suspense fallback={<div className="h-24 bg-muted animate-pulse rounded"/>}>
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </Suspense>
      </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            {
              '@context': 'https://schema.org',
              '@graph': [techArticle, faqPage],
            },
            null,
            2
          ),
        }}
      />

      {/* Article Content */}
      <article
        id={`article-${slug}`}
        className="max-w-4xl mx-auto"
        itemScope
        itemType="https://schema.org/TechArticle"
      >
        <header className="text-center mb-8">
          <h1
            className="text-3xl md:text-4xl font-bold text-primary dark:text-blue-200 mb-4"
            itemProp="headline"
          >
            {article.title}
          </h1>
          <div className="flex flex-wrap justify-center gap-3 text-sm text-muted-foreground mb-4">
            <time dateTime={article.date} itemProp="datePublished">
              {new Date(article.date).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <span>• {article.readingTime || 5} menit baca</span>
            <span>• Oleh {article.author || 'RizelWinhaner'}</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {(article.tags || []).map((tag, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </header>

        <div
          className="article-content prose prose-lg max-w-none prose-primary dark:prose-invert"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* WhatsApp CTA */}
        <Card className="mt-10 p-6 text-center bg-green-50 dark:bg-green-900/20 border-l-4 border-green-600">
          <p className="mb-3 font-medium text-green-800 dark:text-green-200">
            💡 Butuh bantuan teknis terkait topik ini?  
            <br/>
            <strong>Konsultasi gratis via WhatsApp 24/7:</strong>
          </p>
          <Link
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
          >
            Chat Sekarang → +62 822-5766-0240
          </Link>
        </Card>

        {/* Related Articles */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4 text-center text-primary dark:text-blue-200">
            Artikel Terkait
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedArticles.length > 0 ? (
              relatedArticles.map((item) => (
                <RelatedArticleCard key={item.slug} title={item.title} slug={item.slug}/>
              ))
            ) : (
              <p className="col-span-2 text-center text-muted-foreground">
                Tidak ada artikel terkait ditemukan.
              </p>
            )}
          </div>
        </section>

        {/* Comments */}
        <div className="mt-12">
          <CommentSectionWrapper slug={slug}/>
        </div>
      </article>

      {/* Ad: Bottom */}
      <div className="ads-wrapper mt-10">
        <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded"/>}>
          <AdSlot adSlot="2270417956" format="multiplex"/>
        </Suspense>
      </div>
    </div>
  );
}