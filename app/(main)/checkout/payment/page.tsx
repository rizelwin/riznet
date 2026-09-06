'use client';

import { useRouter } from 'next/navigation';
import { PaymentMethod } from '@/components/checkout/PaymentMethod';
import { products } from '@/data/products';

export default function CheckoutPaymentPage() {
  const router = useRouter();
  const subtotal = products[2].priceValue + products[3].priceValue;
  const tax = subtotal * 0.11;
  const total = subtotal + tax;

  const handlePaymentConfirm = (method: string) => {
    router.push('/checkout/success');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-3xl font-bold text-white mb-8">Payment</h1>
          <PaymentMethod amount={total} onPaymentConfirm={handlePaymentConfirm} />
        </div>
      </section>
    </div>
  );
}