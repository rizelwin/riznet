//app(main)/artikel/page/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { AdSlot } from '@/components/ad-slot';
import { SafeImage } from '@/components/safe-image';
import { Pagination } from '@/components/Pagination';
import { getAllArticles } from '@/lib/articles';

interface Article {
  id: string;
  title: string;
  slug: string;
  tags: string[];
  date: string;
  excerpt: string;
  author: string;
  readingTime: number;
  badge?: string;
  thumbnail?: string;
}

const ARTICLES_PER_PAGE = 6;
const BASE_URL = 'https://riznetofficial.com';

export function generateStaticParams() {
  const articles = getAllArticles();
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

  const pages = Array.from({ length: Math.max(totalPages, 1) }, (_, i) => ({
    pageNumber: String(i + 1),
  }));

  return pages;
}

function getCurrentPage(pageParam: string | undefined): number {
  if (!pageParam) return 1;
  const num = parseInt(pageParam, 10);
  return isNaN(num) || num < 1 ? 1 : num;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pageNumber: string }>;
}): Promise<Metadata> {
  const { pageNumber } = await params;
  const currentPage = getCurrentPage(pageNumber);
  const articles = getAllArticles();
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

  const title = `Artikel Teknis - Halaman ${currentPage} dari ${totalPages} | Riz.Net`;
  const description = `Halaman ${currentPage} dari ${totalPages} panduan perbaikan HP, laptop, dan PC oleh teknisi bersertifikat ATEI di Jakarta.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/artikel/page/${currentPage}`,
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/artikel/page/${currentPage}`,
      siteName: 'Riz.Net Official',
      locale: 'id-ID',
      type: 'website',
      images: [
        {
          url: `${BASE_URL}/og.jpg`,
          width: 1200,
          height: 630,
          alt: `Artikel Teknis - Halaman ${currentPage}`,
        },
      ],
    },
    robots: {
      index: currentPage === 1 ? true : false, // Hanya halaman 1 yang di-index
      follow: true,
    },
  };
}

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ pageNumber: string }>;
}) {
  const { pageNumber } = await params;
  const currentPage = getCurrentPage(pageNumber);
  const articles = getAllArticles();

  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalArticles = sortedArticles.length;
  const totalPages = Math.ceil(totalArticles / ARTICLES_PER_PAGE);

  const effectivePage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));

  const startIndex = (effectivePage - 1) * ARTICLES_PER_PAGE;
  const currentArticles = sortedArticles.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  const waText = 'Butuh konsultasi perbaikan HP/laptop?';
  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(waText)}`;

  return (
    <div className="container py-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary dark:text-blue-200">
          Artikel Teknis & Panduan
        </h1>
        <p className="text-lg text-center max-w-3xl mx-auto mb-4 text-muted-foreground">
          Panduan praktis berdasarkan <strong>1.200+ kasus nyata</strong> di Jakarta.
          Ditulis oleh teknisi bersertifikat —{' '}
          <strong className="text-primary">tanpa clickbait, langsung ke solusi</strong>.
        </p>
        <p className="text-sm text-muted-foreground">
          Halaman <strong>{effectivePage}</strong> dari <strong>{totalPages}</strong> •{' '}
          Total: <strong>{totalArticles}</strong> artikel
        </p>
      </header>

      <section aria-label="Daftar artikel" className="mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-0">
          {currentArticles.length > 0 ? (
            currentArticles.map((article) => (
              <ArticleCard key={article.id || article.slug} article={article} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">
                Tidak ada artikel di halaman ini.
              </p>
              <Link
                href="/artikel"
                className="mt-4 inline-block text-primary hover:underline"
              >
                ← Kembali ke halaman pertama
              </Link>
            </div>
          )}
        </div>
      </section>

      <div
        className="whatsapp-cta mt-12 text-center bg-blue-50 dark:bg-blue-900/20 py-8 px-4 rounded-lg border border-blue-200 dark:border-blue-800"
        role="complementary"
        aria-label="Konsultasi WhatsApp"
      >
        <p className="mb-3 text-lg font-medium text-blue-900 dark:text-blue-100">
          <strong>Butuh Bantuan Cepat?</strong>
          <br />
          Konsultasi gratis via WhatsApp — langsung dengan teknisi.
        </p>
        <Link
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
          aria-label="Chat WhatsApp: +62 822-5766-0240"
        >
          💬 Chat Sekarang → +62 822-5766-0240
        </Link>
      </div>

      {totalPages > 1 && (
        <nav aria-label="Pagination artikel" className="mt-12">
          <Pagination
            currentPage={effectivePage}
            totalPages={totalPages}
            baseUrl="/artikel/page"
            usePathSegment={true}
            totalItems={totalArticles}
            itemsPerPage={ARTICLES_PER_PAGE}
            itemName="artikel"
          />
        </nav>
      )}

      <div className="blog-ads-slot mt-8 mb-4 px-4 sm:px-0">
        <Suspense
          fallback={
            <div className="h-64 bg-muted animate-pulse rounded" aria-hidden="true" />
          }
        >
          <AdSlot adSlot="5725628999" format="rectangle" />
        </Suspense>
      </div>
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const formattedDate = new Date(article.date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article
      className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-200 flex flex-col"
      itemScope
      itemType="https://schema.org/TechArticle"
    >
      <div className="mb-3 overflow-hidden rounded-md">
        <SafeImage
          src={article.thumbnail || `/og/${article.slug}.jpg`}
          fallbackSrc="/og.jpg"
          alt={article.title}
          className="w-full h-32 object-cover rounded-md transition-transform hover:scale-105"
          itemProp="image"
        />
      </div>

      {article.badge && (
        <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded mb-2 self-start">
          {article.badge}
        </span>
      )}

      <h3 className="font-semibold text-base mb-2 line-clamp-2" itemProp="headline">
        <Link
          href={`/${article.slug}`}
          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
          itemProp="url"
        >
          {article.title}
        </Link>
      </h3>

      <p
        className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-3 flex-grow"
        itemProp="description"
      >
        {article.excerpt}
      </p>

      <div className="text-xs text-gray-500 dark:text-gray-500 flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
        <time dateTime={article.date} itemProp="datePublished">
          📅 {formattedDate}
        </time>
        <span itemProp="timeRequired">⏱️ {article.readingTime} menit</span>
      </div>

      {article.tags && article.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {article.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded"
            >
              #{tag}
            </span>
          ))}
          {article.tags.length > 3 && (
            <span className="text-xs text-gray-500">
              +{article.tags.length - 3}
            </span>
          )}
        </div>
      )}
    </article>
  );
}