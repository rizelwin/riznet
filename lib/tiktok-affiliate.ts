// lib/tiktok-affiliate.ts

import { TIKTOK_PRODUCTS, type TikTokProduct } from '@/data/tiktok-products';

export type MatchResult = {
  product: TikTokProduct;
  score: number;
  matchedKeywords: string[];
};


function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}


export function matchProductsToArticle(
  articleTitle: string,
  articleContent: string,
  articleSlug: string,
  maxProducts: number = 3
): MatchResult[] {
  const normalizedTitle = normalizeText(articleTitle);
  const normalizedContent = normalizeText(articleContent);
  const normalizedSlug = normalizeText(articleSlug);
  
  const combinedText = `${normalizedTitle} ${normalizedSlug} ${normalizedContent}`;
  
  const results: MatchResult[] = [];
  
  for (const product of TIKTOK_PRODUCTS) {
    let score = 0;
    const matchedKeywords: string[] = [];
    
    for (const keyword of product.keywords) {
      const normalizedKeyword = normalizeText(keyword);
      
      if (normalizedTitle.includes(normalizedKeyword)) {
        score += 10;
        matchedKeywords.push(keyword);
      }
      else if (normalizedSlug.includes(normalizedKeyword)) {
        score += 8;
        matchedKeywords.push(keyword);
      }
      else if (normalizedContent.includes(normalizedKeyword)) {
        score += 5;
        matchedKeywords.push(keyword);
      }
    }
    
    const normalizedBrand = normalizeText(product.brand);
    if (normalizedTitle.includes(normalizedBrand) || 
        normalizedSlug.includes(normalizedBrand)) {
      score += 3;
    }
    
    if (normalizedTitle.includes(normalizeText(product.category))) {
      score += 2;
    }
    
    score += product.priority * 0.5;
    
    if (matchedKeywords.length > 0) {
      results.push({
        product,
        score,
        matchedKeywords,
      });
    }
  }
  
  results.sort((a, b) => b.score - a.score);
  
  return results.slice(0, maxProducts);
}


export function getFallbackProducts(maxProducts: number = 2): TikTokProduct[] {
  return TIKTOK_PRODUCTS
    .filter(p => p.tags.includes('universal') || p.category === 'accessories')
    .sort((a, b) => b.priority - a.priority)
    .slice(0, maxProducts);
}


export function getProductsByArticleCategory(
  category: string,
  maxProducts: number = 3
): TikTokProduct[] {
  return TIKTOK_PRODUCTS
    .filter(p => p.category === category || p.tags.includes(category))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, maxProducts);
}