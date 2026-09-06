'use client';

import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const Icon = product.icon;

  return (
    <Card
      variant="glass"
      className={`relative p-6 flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        product.popular ? 'ring-2 ring-[#00d4aa]/50 shadow-xl shadow-[#00d4aa]/10' : ''
      }`}
    >
      {product.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge variant="accent" className="px-4 py-1 font-bold">⭐ Most Popular</Badge>
        </div>
      )}

      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-4 shadow-lg`}>
        <Icon className="w-7 h-7 text-white" />
      </div>

      <h3 className="text-xl font-bold text-white mb-1">{product.name}</h3>
      <p className="text-sm text-zinc-400 mb-4">{product.description}</p>

      <div className="mb-6">
        <span className="text-3xl font-bold text-white">{product.priceIDR}</span>
        {product.period !== 'forever' && product.period !== 'contact us' && (
          <span className="text-zinc-500 text-sm ml-1">{product.period}</span>
        )}
      </div>

      <ul className="space-y-2 mb-6 flex-1">
        {product.features.slice(0, 5).map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
            <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
        {product.features.length > 5 && (
          <li className="text-xs text-zinc-500 pl-6">
            +{product.features.length - 5} more features
          </li>
        )}
      </ul>

      <Link href={`/shop/product/${product.slug}`}>
        <Button
          variant={product.popular ? 'primary' : 'secondary'}
          className="w-full"
          size="lg"
        >
          {product.cta} <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </Card>
  );
}