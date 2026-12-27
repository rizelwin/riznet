// lib/api/affiliate.ts

import { revalidateTag } from 'next/cache';
import { TIKTOK_PRODUCTS, type TikTokProduct } from '@/data/tiktok-products';

export interface RawTikTokProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  currency: string;
  image: string;
  images?: string[];
  url: string;
  rating?: number;
  soldCount?: number | string;
  discount?: number;
}

export interface TikTokShopResponse {
  status: string;
  data: {
    products?: RawTikTokProduct[];
    seller?: {
      name: string;
      handle: string;
      avatar?: string;
    };
  };
}

export interface FormattedAffiliateProduct {
  id: string;
  name: string;
  price: number | string;
  originalPrice?: number | string;
  currency: string;
  image: string;
  url: string;
  rating?: number;
  sold?: string;
  discount?: number;
  source: 'tiktok' | 'tokopedia';
  brand?: string;
  category?: string;
}

export async function getAllAffiliateProducts(): Promise<FormattedAffiliateProduct[]> {
  const [staticProducts, dynamicProducts] = await Promise.all([
    getStaticTokopediaProducts(),
    getDynamicTikTokShopProducts(),
  ]);

  return [...dynamicProducts, ...staticProducts].sort((a, b) => {
    if (a.source === 'tiktok' && b.source === 'tokopedia') return -1;
    if (a.source === 'tokopedia' && b.source === 'tiktok') return 1;
    return 0;
  });
}


async function getStaticTokopediaProducts(): Promise<FormattedAffiliateProduct[]> {
  return TIKTOK_PRODUCTS
    .sort((a, b) => b.priority - a.priority)
    .map((product) => ({
      id: product.id,
      name: product.name,
      price: product.price,
      currency: 'IDR',
      image: product.image,
      url: product.affiliateLink,
      rating: product.rating,
      sold: product.sold,
      source: 'tokopedia',
      brand: product.brand,
      category: product.category,
    }));
}


async function getDynamicTikTokShopProducts(): Promise<FormattedAffiliateProduct[]> {
  const sellers = [
    { handle: 'addison.rae', region: 'US' },
    { handle: 'charlidamelio', region: 'US' },
  ];

  const results = await Promise.all(
    sellers.map((seller) => fetchTikTokShopProducts(seller.handle, seller.region))
  );

  return results
    .filter((data): data is TikTokShopResponse => data !== null)
    .flatMap((data) => 
      (data.data.products || []).map((product) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        currency: product.currency,
        image: product.image || '/images/default-product.webp',
        url: product.url,
        rating: typeof product.rating === 'number' ? product.rating : undefined,
        sold: formatSoldCount(product.soldCount),
        discount: product.discount,
        source: 'tiktok' as const,
      }))
    );
}

export async function fetchTikTokShopProducts(
  handle: string,
  region: string = 'US'
): Promise<TikTokShopResponse | null> {
  const rapidApiKey = process.env.RAPIDAPI_KEY;
  
  if (!rapidApiKey) {
    console.warn('[Affiliate API] RAPIDAPI_KEY tidak ada, skip TikTok Shop fetch');
    return null;
  }

  const host = 'tiktok-shop-api-product-search-seller-data-reviews.p.rapidapi.com';
  const url = `https://${host}/shop/showcase?region=${region}&handle=${encodeURIComponent(handle)}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-host': host,
        'x-rapidapi-key': rapidApiKey,
      },
      next: { revalidate: 86400 }, 
    });

    if (!response.ok) {
      if (response.status === 429) {
        console.warn(`[Affiliate API] Rate limit exceeded: ${handle}`);
      } else if (response.status === 401) {
        console.error('[Affiliate API] Invalid API Key');
      }
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`[Affiliate API] Network error: ${handle}`, error);
    return null;
  }
}


export async function revalidateTikTokShopCache(handle: string): Promise<void> {
  (revalidateTag as any)(`tiktok-shop-${handle}`);
}


export function formatPriceIDR(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function convertUsdToIdr(usdAmount: number): string {
  const KURS_USD_IDR = 15500; 
  return formatPriceIDR(Math.round(usdAmount * KURS_USD_IDR));
}

export function calculateDiscountPercentage(
  originalPrice: number,
  salePrice: number
): number {
  if (!originalPrice || originalPrice <= 0 || !salePrice) return 0;
  const discount = ((originalPrice - salePrice) / originalPrice) * 100;
  return Math.max(0, Math.round(discount));
}

function formatSoldCount(soldCount?: number | string): string | undefined {
  if (!soldCount) return undefined;
  if (typeof soldCount === 'string') return soldCount;
  if (soldCount >= 1000) {
    return `${(soldCount / 1000).toFixed(1)}k+`;
  }
  return soldCount.toString();
}