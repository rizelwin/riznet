'use client';

import { useRouter } from 'next/navigation';
import { AddressForm } from '@/components/checkout/AddressForm';

export default function CheckoutAddressPage() {
  const router = useRouter();
  const handleSubmit = (data: any) => {
    router.push('/checkout/payment');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl font-bold text-white mb-8">Shipping Address</h1>
          <AddressForm onSubmit={handleSubmit} />
        </div>
      </section>
    </div>
  );
}