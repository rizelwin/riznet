'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { Product } from '@/data/products';
import { Badge } from '@/components/common/Badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const IconComponent = product.icon;

  return (
    <div className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-300 flex flex-col">
      {product.popular && (
        <div className="absolute top-4 right-4 z-20">
          <div className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
            <Star className="w-3.5 h-3.5 fill-emerald-400" />
            Most Popular
          </div>
        </div>
      )}

      <div className="relative h-48 bg-zinc-950 overflow-hidden border-b border-zinc-800">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={product.popular}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
        
        <div className="absolute bottom-4 left-4 z-10">
          <div className={`p-2.5 rounded-xl bg-gradient-to-br ${product.gradient} shadow-lg`}>
            <IconComponent className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-white">
              {product.priceIDR}
            </span>
            {product.period && product.period !== 'forever' && product.period !== 'contact us' && (
              <span className="text-zinc-500 text-sm">{product.period}</span>
            )}
          </div>
          {product.period === 'forever' && (
            <span className="text-xs text-zinc-500">sekali bayar</span>
          )}
        </div>

        <ul className="space-y-2.5 mb-6 flex-1">
          {product.features.slice(0, 5).map((feature, index) => (
            <li key={index} className="flex items-start gap-2.5 text-sm text-zinc-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
          {product.features.length > 5 && (
            <li className="text-xs text-zinc-500 pl-6.5">
              +{product.features.length - 5} fitur lainnya
            </li>
          )}
        </ul>

        <Link
          href={product.ctaUrl}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
            product.popular
              ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-lg shadow-emerald-500/20'
              : 'bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700'
          }`}
        >
          {product.cta}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}