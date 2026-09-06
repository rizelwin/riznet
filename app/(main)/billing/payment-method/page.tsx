'use client';

import { PaymentMethod } from '@/components/billing/PaymentMethod';

export default function PaymentMethodPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Metode Pembayaran</h1>
          <p className="text-zinc-400">Kelola metode pembayaran yang tersedia</p>
        </div>
        <PaymentMethod />
      </div>
    </div>
  );
}