// app/shop/product/[slug]/page.tsx
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { ProductGallery } from '@/components/shop/ProductGallery';
import { ProductReview } from '@/components/shop/ProductReview';
import { getProductBySlug, products } from '@/data/products';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com/';

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  const title = `${product.name} — Riz.Net Official`;
  const description = product.description;
  const url = `${BASE_URL}/shop/product/${slug}`;

  return {
    title,
    description,
    keywords: [
      product.name.toLowerCase(),
      'riz.net official',
      'digital solution',
      'web development',
      'jakarta',
    ],
    authors: [{ name: 'Rizelwinhaner', url: `${BASE_URL}/about` }],
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'id-ID',
      title,
      description,
      siteName: 'Riz.Net Official',
      url,
      images: [
        {
          url: `${BASE_URL}/og/${slug}.webp`,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@rizelwinhaner',
      creator: '@rizelwinhaner',
      title,
      description,
      images: [`${BASE_URL}/og/${slug}.webp`],
    },
  };
}

export default async function ShopProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const Icon = product.icon;
  const mockReviews = [
    { id: '1', author: 'Brian Elwin Haner Jr', rating: 5, date: '2026-01-15', comment: 'Excellent service! Very professional and responsive.', helpful: 12 },
    { id: '2', author: 'Zacky Vengeance', rating: 4, date: '2026-01-10', comment: 'Great product, highly recommended for businesses.', helpful: 8 },
    { id: '3', author: 'Jonathan Lewis Seward', rating: 5, date: '2026-01-05', comment: 'Worth every penny. Support team is amazing.', helpful: 15 },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Shop
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

<ProductGallery
  images={[product.gradient, 'from-blue-500 to-purple-500', 'from-pink-500 to-red-500', 'from-green-500 to-teal-500']}
  name={product.name}
  slug={product.slug}
/>

            <div>
              {product.popular && (
                <Badge variant="accent" className="mb-4">⭐ Most Popular</Badge>
              )}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">{product.name}</h1>
              <p className="text-zinc-400 mb-6">{product.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{product.priceIDR}</span>
                {product.period !== 'forever' && product.period !== 'contact us' && (
                  <span className="text-zinc-500 ml-2">{product.period}</span>
                )}
              </div>

              <div className="mb-8">
                <h3 className="text-lg font-bold text-white mb-3">What's included:</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-zinc-300">
                      <Check className="w-5 h-5 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <Link href={product.ctaUrl} className="flex-1">
                  <Button size="lg" className="w-full">
                    {product.cta} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg">
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Customer Reviews</h2>
            <ProductReview reviews={mockReviews} />
          </div>
        </div>
      </section>
    </div>
  );
}