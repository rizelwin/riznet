// app/(main)/checkout/page.tsx
'use client';

import { Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ShoppingBag, Globe } from 'lucide-react';

import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { products, type Product } from '@/data/products';
import { liveProjects, type LiveProject } from '@/data/data-live-projects';

function mapLiveProjectToProduct(lp: LiveProject): Product {
  const baseProduct = products.find((p) => p.id === lp.productId);

  return {
    id: lp.id,
    name: lp.name,
    price: lp.price,
    priceIDR: lp.price,
    priceValue: lp.priceValue || 0,
    period: 'one-time',
    description: lp.description,
    image: lp.image || '/placeholder.png',
    features: lp.features || baseProduct?.features || [],
    cta: 'Pesan Sekarang',
    ctaUrl: `/checkout?plan=${lp.slug}`,
    gradient: baseProduct?.gradient || 'from-emerald-500 to-teal-500',
    icon: baseProduct?.icon || Globe,
    slug: lp.slug,
    category: lp.category ? lp.category.toLowerCase().replace(/\s+/g, '-') : 'project',
  };
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const planParam = searchParams.get('plan') || searchParams.get('productId') || searchParams.get('slug');

  const items: { product: Product; quantity: number }[] = useMemo(() => {
    if (!planParam) {
      const defaultProduct = products.find((p) => p.id === 'business-pro') || products[0];
      return [{ product: defaultProduct, quantity: 1 }];
    }

    const matchedProduct = products.find(
      (p) => p.id === planParam || p.slug === planParam
    );
    if (matchedProduct) {
      return [{ product: matchedProduct, quantity: 1 }];
    }

    const matchedLiveProject = liveProjects.find(
      (lp) => lp.productId === planParam || lp.slug === planParam || lp.id === planParam
    );
    if (matchedLiveProject) {
      return [{ product: mapLiveProjectToProduct(matchedLiveProject), quantity: 1 }];
    }

    return [{ product: products[0], quantity: 1 }];
  }, [planParam]);

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.product.priceValue || 0) * item.quantity, 0);
  }, [items]);

  const tax = useMemo(() => (subtotal > 0 ? Math.round(subtotal * 0.11) : 0), [subtotal]);
  const total = subtotal + tax;

  const handleSubmit = (formData: any) => {
    if (typeof window !== 'undefined') {
      const orderPayload = {
        items,
        subtotal,
        tax,
        total,
        customerData: formData,
        createdAt: new Date().toISOString(),
      };
      sessionStorage.setItem('pending_order', JSON.stringify(orderPayload));
    }
    router.push('/checkout/payment');
  };

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-7xl">
      <div className="mb-8">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors mb-4"
        >
          <ArrowLeft size={16} /> Kembali Belanja
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <ShoppingBag size={20} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Checkout Pemesanan</h1>
            <p className="text-sm text-zinc-400">Konfirmasi detail pesanan dan selesaikan transaksi Anda</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
          <CheckoutForm onSubmit={handleSubmit} />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <OrderSummary
            items={items}
            subtotal={subtotal}
            discount={0}
            tax={tax}
            total={total}
          />
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Suspense
        fallback={
          <div className="min-h-[60vh] flex items-center justify-center text-zinc-400 text-sm">
            Memuat ringkasan pesanan...
          </div>
        }
      >
        <CheckoutContent />
      </Suspense>
    </div>
  );
}
