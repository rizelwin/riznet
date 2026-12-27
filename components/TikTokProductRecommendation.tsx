// components/TikTokProductRecommendation.tsx

'use client';

import { useState } from 'react';
import { ShoppingBag, Star, ExternalLink, TrendingUp } from 'lucide-react';
import type { TikTokProduct } from '@/data/tiktok-products';
import type { MatchResult } from '@/lib/tiktok-affiliate';

interface TikTokProductRecommendationProps {
  matches: MatchResult[];
  articleTitle: string;
}

export function TikTokProductRecommendation({ 
  matches, 
  articleTitle 
}: TikTokProductRecommendationProps) {
  const [clickedProducts, setClickedProducts] = useState<Set<string>>(new Set());

  if (matches.length === 0) return null;

  const handleProductClick = (productId: string, affiliateLink: string) => {
    setClickedProducts(prev => new Set(prev).add(productId));
    
    if (typeof window !== 'undefined') {
      window.gtag?.('event', 'tiktok_affiliate_click', {
        product_id: productId,
        article_title: articleTitle,
        link: affiliateLink,
      });
    }
    
    window.open(affiliateLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="my-8 p-6 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-2xl border border-purple-200 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg">
          <ShoppingBag className="h-5 w-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Produk Rekomendasi TikTok Shop
          </h3>
          <p className="text-sm text-gray-600">
            Solusi terbaik untuk masalah yang dibahas di artikel ini
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1 text-xs text-pink-600 font-semibold">
          <TrendingUp className="h-3 w-3" />
          Sponsored
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map(({ product, score, matchedKeywords }) => (
          <ProductCard
            key={product.id}
            product={product}
            score={score}
            matchedKeywords={matchedKeywords}
            isClicked={clickedProducts.has(product.id)}
            onClick={() => handleProductClick(product.id, product.affiliateLink)}
          />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-purple-200">
        <p className="text-xs text-gray-500 text-center">
          * Link afiliasi TikTok Shop. Kami mendapat komisi kecil jika Anda membeli melalui link ini, 
          tanpa biaya tambahan untuk Anda.
        </p>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: TikTokProduct;
  score: number;
  matchedKeywords: string[];
  isClicked: boolean;
  onClick: () => void;
}

function ProductCard({ product, score, matchedKeywords, isClicked, onClick }: ProductCardProps) {
  return (
    <div 
      className={`group relative bg-white rounded-xl p-4 border-2 transition-all cursor-pointer hover:shadow-xl hover:-translate-y-1 ${
        isClicked 
          ? 'border-green-400 bg-green-50' 
          : 'border-purple-100 hover:border-purple-300'
      }`}
      onClick={onClick}
    >
      {score >= 10 && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs px-2 py-1 rounded-full font-bold shadow-md">
          Best Match
        </div>
      )}

      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/placeholder.webp';
          }}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-gray-900 text-sm line-clamp-2 group-hover:text-purple-600 transition-colors">
            {product.name}
          </h4>
        </div>

        {product.rating && (
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-gray-600">{product.rating}</span>
            {product.sold && (
              <span className="text-xs text-gray-400">• {product.sold} terjual</span>
            )}
          </div>
        )}

        <div className="text-lg font-bold text-pink-600">
          {product.price}
        </div>

        {matchedKeywords.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {matchedKeywords.slice(0, 2).map(keyword => (
              <span 
                key={keyword}
                className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}

        <button className="w-full mt-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:from-pink-600 hover:to-purple-700 transition-all">
          <span>{isClicked ? 'Sudah Diklik' : 'Beli di TikTok'}</span>
          <ExternalLink className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}