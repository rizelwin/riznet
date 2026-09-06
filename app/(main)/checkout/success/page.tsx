'use client';

import Link from 'next/link';
import { CheckCircle2, Download, Home } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card variant="glass" className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-400" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Order Successful!</h1>
            <p className="text-zinc-400 mb-8">
              Terima kasih! Pesanan Anda telah berhasil diproses.
              <br />
              Invoice akan dikirim ke email Anda.
            </p>
            <div className="p-4 bg-zinc-950/50 rounded-lg mb-6">
              <p className="text-xs text-zinc-500 mb-1">Order ID</p>
              <p className="font-mono text-lg text-[#00d4aa] font-bold">ORD-2026-001234</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" /> Download Invoice
              </Button>
              <Link href="/">
                <Button>
                  <Home className="w-4 h-4 mr-2" /> Back to Home
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}