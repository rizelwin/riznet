'use client';

import { useState, useMemo } from 'react';
import { Badge } from '@/components/common/Badge';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { ProductFilter } from '@/components/shop/ProductFilter';
import { ProductSearch } from '@/components/shop/ProductSearch';
import { products } from '@/data/products';

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case 'price-high':
        result.sort((a, b) => b.priceValue - a.priceValue);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return result;
  }, [search, category, sortBy]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              Shop All Products
            </h1>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Temukan solusi digital yang tepat untuk bisnis Anda
            </p>
          </div>

          <ProductSearch value={search} onChange={setSearch} />
          <ProductFilter
            activeCategory={category}
            onCategoryChange={setCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
          <ProductGrid products={filtered} />
        </div>
      </section>
    </div>
  );
}