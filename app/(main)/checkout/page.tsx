'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { CheckoutForm } from '@/components/checkout/CheckoutForm';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { products } from '@/data/products';

export default function CheckoutPage() {
  const router = useRouter();
  const [items] = useState([
    { product: products[2], quantity: 1 },
    { product: products[3], quantity: 1 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.product.priceValue * item.quantity, 0);
  const tax = subtotal * 0.11;
  const total = subtotal + tax;

  const handleSubmit = (data: any) => {
    router.push('/checkout/payment');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CheckoutForm onSubmit={handleSubmit} />
            </div>
            <div>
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
      </section>
    </div>
  );
}