// app/shop/category/[slug]/shop-category-client.tsx
'use client';

import { ProductGrid } from '@/components/shop/ProductGrid';
import { products, categories } from '@/data/products';
import { liveProjects } from '@/data/data-live-projects'; 

export function ShopCategoryClient({ slug }: { slug: string }) {
  const category = categories.find((c) => c.slug === slug);
  const filtered = products.filter((p) => p.category === slug);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2 text-white">{category?.name || 'Category'}</h1>
          <p className="text-zinc-400 mb-8">{filtered.length} products available</p>
          <ProductGrid products={filtered} />
        </div>
      </section>
    </div>
  );
}