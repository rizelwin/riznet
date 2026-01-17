// app/artikel/page.tsx
import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdSlot } from "@/components/ad-slot";
import { SafeImage } from "@/components/safe-image";
import { getAllArticles } from "@/lib/articles";
import { ArticleSearch } from "@/components/ArticleSearch";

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

export const metadata: Metadata = {
  title: "Technical Articles & Guides | Riz.Net",
  description:
    "HP, laptop, and PC repair guides by certified technicians. 1,000+ practical articles — no clickbait, based on real cases in Jakarta.",
  openGraph: {
    title: "Technical Articles & Guides | Riz.Net",
    description: "Honest technical solutions from experienced technicians — repair, optimization, security, and daily tips.",
    url: "https://riznet-official.vercel.app/artikel",
    siteName: "Riz.Net Official",
    locale: "id-ID",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Technical Articles by Riz.Net",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Articles & Guides | Riz.Net",
    description: "HP & laptop repair guides by certified technicians — 100% based on real cases in Jakarta.",
  },
};

function getCurrentPage(searchParams: { [key: string]: string | string[] | undefined }): number {
  const page = searchParams.page;
  if (!page) return 1;
  const num = Array.isArray(page) ? parseInt(page[0], 10) : parseInt(page, 10);
  return isNaN(num) || num < 1 ? 1 : num;
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ArticlesIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;
  const query = typeof resolvedSearchParams.q === 'string' ? resolvedSearchParams.q : '';
  const category = typeof resolvedSearchParams.category === 'string' ? resolvedSearchParams.category : '';
  const currentPage = getCurrentPage(resolvedSearchParams);

  const allArticles = getAllArticles(query, category);

  const totalArticles = allArticles.length;
  const articlesPerPage = 6;
  const totalPages = Math.ceil(totalArticles / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = allArticles.slice(startIndex, startIndex + articlesPerPage);

  const waText = "I need consultation for phone/laptop repair";
  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(waText)}`;

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold text-center mb-4">Technical Articles & Guides</h1>
      <p className="text-lg text-center max-w-3xl mx-auto mb-8">
        Comprehensive guides based on servicing thousands of devices.  
        All articles written by certified technicians — <strong>practical, accurate, and clickbait-free</strong>.
      </p>

      <ArticleSearch/>

      <div className="blog-ads-slot mb-10 px-4 sm:px-0">
        <Suspense fallback={<div className="h-24 bg-muted animate-pulse rounded"/>}>
          <AdSlot adSlot="5725628999" format="horizontal"/>
        </Suspense>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-center mb-6">Recent Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-0">
          {currentArticles.length > 0 ? (
            currentArticles.map((article) => (
              <div
                key={article.id || article.slug}
                className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition-shadow"
              >
                <div className="mb-3">
                  <SafeImage
                    src={article.thumbnail || `/og/${article.slug}.jpg`}
                    fallbackSrc="/og.jpg"
                    alt={article.title}
                    className="w-full h-24 object-cover rounded-md"
                  />
                </div>
                <h3 className="font-semibold text-base mb-2 line-clamp-2">
                  <Link
                    href={`/${article.slug}`}
                    className="text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="text-xs text-gray-600 mb-2 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="text-xs text-gray-500">
                  {new Date(article.date).toLocaleDateString("id-ID")} •{" "}
                  {article.readingTime} min read
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8 text-gray-500">
              No articles found matching your search.
            </div>
          )}
        </div>
      </div>

      <div className="whatsapp-cta mt-12 text-center bg-blue-50 py-6 rounded-lg">
        <p className="mb-3 text-lg font-medium">
          <strong>Need Help Fast?</strong> Free consultation via WhatsApp — directly with our technician.
        </p>
        <Link
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
        >
          Chat Now → +62 822-5766-0240
        </Link>
        <p className="mt-2 text-sm text-gray-600">
          Don’t have WhatsApp?{" "}
          <a
            href="https://www.whatsapp.com/download"
            target="_blank"
            className="text-blue-600 underline hover:text-blue-800"
            rel="noopener noreferrer"
          >
            Download here
          </a>
        </p>
      </div>

      {totalPages > 1 && (
        <div className="pagination mt-10 flex flex-wrap justify-center gap-1 bg-blue-900 text-white p-3 rounded-lg">
          {currentPage > 1 ? (
            <Link
              href={`/artikel?page=${currentPage - 1}&q=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`}
              className="px-4 py-2 rounded hover:bg-blue-800 transition-colors"
            >
              Previous
            </Link>
          ) : (
            <span className="px-4 py-2 rounded opacity-50 cursor-not-allowed">Previous</span>
          )}

          {[...Array(Math.min(6, totalPages))].map((_, i) => {
            const pageNum = i + 1;
            return (
              <Link
                key={pageNum}
                href={`/artikel?page=${pageNum}&q=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`}
                className={`px-4 py-2 rounded transition-colors ${
                  pageNum === currentPage
                    ? "bg-blue-600"
                    : "hover:bg-blue-800"
                }`}
              >
                {pageNum}
              </Link>
            );
          })}

          {currentPage < totalPages ? (
            <Link
              href={`/artikel?page=${currentPage + 1}&q=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`}
              className="px-4 py-2 rounded hover:bg-blue-800 transition-colors"
            >
              Next →
            </Link>
          ) : (
            <span className="px-4 py-2 rounded opacity-75 cursor-not-allowed">Next →</span>
          )}
        </div>
      )}

      <div className="blog-ads-slot mt-8 mb-4 px-4 sm:px-0">
        <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded"/>}>
          <AdSlot adSlot="5725628999" format="rectangle"/>
        </Suspense>
      </div>
    </div>
  );
}