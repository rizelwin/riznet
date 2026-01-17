// components/RelatedArticles.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function RelatedArticles({
  articles,
}: {
  articles: {
    title: string;
    slug: string;
    og_image?: string;
  }[];
}) {
  if (!articles || articles.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold mb-4 text-center text-primary dark:text-blue-200">
        Artikel Terkait
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.map((item, i) => (
          <Link
            key={i}
            href={`/${item.slug}`}
            className="block group relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all"
          >
            <div className="relative h-32 bg-gray-100 dark:bg-gray-800">
              <Image
                src={item.og_image || `/og/${item.slug}.jpg`}
                alt={item.title}
                fill
                className="object-cover object-center transition-transform group-hover:scale-105"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/og/default.jpg';
                }}
              />
            </div>

            <div className="p-4">
              <h3 className="font-bold text-primary group-hover:text-primary-dark line-clamp-2">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}