// components/RelatedArticleCard.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function RelatedArticleCard({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  return (
    <Link
      href={`/${slug}`}
      className="block group relative overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all"
    >
      <div className="relative h-32 bg-gray-100 dark:bg-gray-800">
        <Image
          src={`/og/${slug}.jpg`}
          alt={title}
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
          {title}
        </h3>
      </div>
    </Link>
  );
}