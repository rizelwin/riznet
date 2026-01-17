// app/(main)/artikel/page/[pageNumber]/page.tsx
import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdSlot } from "@/components/ad-slot";
import { SafeImage } from "@/components/safe-image";
import { Search, Filter } from "lucide-react";
import { getAllArticles } from "@/lib/articles";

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

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function getCurrentPage(pageParam: string | string[] | undefined): number {
  if (!pageParam) return 1;
  const num = Array.isArray(pageParam) ? parseInt(pageParam[0], 10) : parseInt(pageParam, 10);
  return isNaN(num) || num < 1 ? 1 : num;
}

export async function generateMetadata({
  params,
}: {
  params: { pageNumber: string };
}): Promise<Metadata> {
  const currentPage = getCurrentPage(params.pageNumber);
  const articles = getAllArticles();
  const totalArticles = articles.length;
  const totalPages = Math.ceil(totalArticles / 6);

  return {
    title: `Artikel Teknis - Halaman ${currentPage} | Riz.Net`,
    description: `Halaman ${currentPage} dari panduan perbaikan HP, laptop, dan PC oleh teknisi bersertifikat ATEI di Jakarta.`,
  };
}

export default async function ArticlesPage({ params }: { params: { pageNumber: string } }) {
  const currentPage = getCurrentPage(params.pageNumber);
  const articles = getAllArticles();

  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalArticles = sortedArticles.length;
  const articlesPerPage = 6;
  const totalPages = Math.ceil(totalArticles / articlesPerPage);

  if (currentPage > totalPages) {
    return (
      <div className="container py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Halaman Tidak Ditemukan</h1>
        <Link href="/artikel" className="text-blue-600 hover:underline">
          Kembali ke Daftar Artikel
        </Link>
      </div>
    );
  }

  const startIndex = (currentPage - 1) * articlesPerPage;
  const currentArticles = sortedArticles.slice(startIndex, startIndex + articlesPerPage);

  const waText = "Butuh konsultasi perbaikan HP/laptop?";
  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(waText)}`;

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold text-center mb-4">Artikel Teknis & Panduan</h1>
      <p className="text-lg text-center max-w-3xl mx-auto mb-8">
        Panduan praktis berdasarkan 1.200+ kasus nyata di Jakarta.  
        Ditulis oleh teknisi bersertifikat — <strong>tanpa clickbait, langsung ke solusi</strong>.
      </p>

      {/* Grid Artikel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 sm:px-0">
        {currentArticles.map((article) => (
          <div
            key={article.slug}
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
              <Link href={`/${article.slug}`} className="text-blue-600 hover:text-blue-800 hover:underline">
                {article.title}
              </Link>
            </h3>
            <p className="text-xs text-gray-600 mb-2 line-clamp-3">{article.excerpt}</p>
            <div className="text-xs text-gray-500">
              {new Date(article.date).toLocaleDateString("id-ID")} • {article.readingTime} menit baca
            </div>
          </div>
        ))}
      </div>

      <div className="whatsapp-cta mt-12 text-center bg-blue-50 py-6 rounded-lg">
        <p className="mb-3 text-lg font-medium">
          <strong>Butuh Bantuan Cepat?</strong> Konsultasi gratis via WhatsApp — langsung dengan teknisi.
        </p>
        <Link
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
        >
          Chat Sekarang → +62 822-5766-0240
        </Link>
      </div>


      <div className="pagination mt-10 flex flex-wrap justify-center gap-1 bg-blue-900 text-white p-3 rounded-lg">
        {currentPage > 1 ? (
          <Link href={`/artikel/page/${currentPage - 1}`} className="px-4 py-2 rounded hover:bg-blue-800">
            Sebelumnya
          </Link>
        ) : (
          <span className="px-4 py-2 rounded opacity-50 cursor-not-allowed">Sebelumnya</span>
        )}

        {[...Array(Math.min(6, totalPages))].map((_, i) => {
          const pageNum = i + 1;
          return (
            <Link
              key={pageNum}
              href={`/artikel/page/${pageNum}`}
              className={`px-4 py-2 rounded ${pageNum === currentPage ? "bg-blue-600" : "hover:bg-blue-800"}`}
            >
              {pageNum}
            </Link>
          );
        })}

        {currentPage < totalPages ? (
          <Link href={`/artikel/page/${currentPage + 1}`} className="px-4 py-2 rounded hover:bg-blue-800">
            Berikutnya →
          </Link>
        ) : (
          <span className="px-4 py-2 rounded opacity-75 cursor-not-allowed">Berikutnya →</span>
        )}
      </div>

      <div className="blog-ads-slot mt-8 mb-4 px-4 sm:px-0">
        <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded"/>}>
          <AdSlot adSlot="5725628999" format="rectangle"/>
        </Suspense>
      </div>
    </div>
  );
}