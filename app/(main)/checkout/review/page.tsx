'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';

export default function CheckoutReviewPage() {
  const router = useRouter();
  const [orderData, setOrderData] = useState<any>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem('pending_order');
    if (saved) {
      try {
        setOrderData(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  if (!orderData) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-4">
        <p className="text-zinc-400 mb-4">Tidak ada data order untuk ditinjau.</p>
        <Link href="/shop" className="text-emerald-400 hover:underline text-sm">
          Kembali ke Toko
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link
          href="/checkout"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors mb-6"
        >
          <ArrowLeft size={16} /> Ubah Rincian
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Review Pesanan</h1>
        <p className="text-zinc-400 text-sm mb-8">Pastikan semua informasi dan item pesanan sudah tepat sebelum pembayaran.</p>

        <Card variant="glass" className="p-6 sm:p-8 bg-zinc-900/60 border border-zinc-800 rounded-2xl space-y-6">
          <div>
            <h2 className="text-sm uppercase tracking-wider text-zinc-400 font-semibold mb-4">Item Pesanan</h2>
            <div className="divide-y divide-zinc-800">
              {orderData.items.map((item: any, i: number) => (
                <div key={i} className="py-3 flex justify-between items-center text-sm">
                  <div>
                    <p className="font-semibold text-white">{item.product.name}</p>
                    <p className="text-xs text-zinc-500">Jumlah: {item.quantity}</p>
                  </div>
                  <span className="font-mono text-zinc-200">
                    Rp {(item.product.priceValue * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-zinc-400">
              <span>Subtotal</span>
              <span className="font-mono">Rp {orderData.subtotal.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-zinc-400">
              <span>PPN (11%)</span>
              <span className="font-mono">Rp {orderData.tax.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-zinc-800">
              <span>Total Tagihan</span>
              <span className="font-mono text-emerald-400">Rp {orderData.total.toLocaleString('id-ID')}</span>
            </div>
          </div>

          <Button 
            size="lg" 
            onClick={() => router.push('/checkout/payment')}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" /> Lanjut ke Pembayaran
          </Button>
        </Card>
      </div>
    </div>
  );
}
