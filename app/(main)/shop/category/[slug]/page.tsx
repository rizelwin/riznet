// app/shop/category/[slug]/page.tsx
import { ShopCategoryClient } from './shop-category-client';
import { categories } from '@/data/products';

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function ShopCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  
  return <ShopCategoryClient slug={slug} />;
}