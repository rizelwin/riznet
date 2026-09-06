'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { products } from '@/data/products';

export default function ShopSearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = useMemo(() => {
    if (!query) return [];
    return products.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-2">
            Search Results for "{query}"
          </h1>
          <p className="text-zinc-400 mb-8">{results.length} products found</p>
          <ProductGrid products={results} />
        </div>
      </section>
    </div>
  );
}