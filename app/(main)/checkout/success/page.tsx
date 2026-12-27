// app/(main)/checkout/success/page.tsx
'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Download, Home, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { createClient } from '@/lib/supabase/client';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    async function fetchOrder() {
      if (orderId) {
        try {
          const supabase = createClient();
          const { data, error } = await supabase
            .from('orders')
            .select('*')
            .eq('id', orderId)
            .single();

          if (data && !error) {
            setOrder(data);
            return;
          }
        } catch (err) {
          console.error('Error fetching order from database:', err);
        }
      }

      if (typeof window !== 'undefined') {
        const saved = sessionStorage.getItem('completed_order');
        if (saved) {
          try {
            setOrder(JSON.parse(saved));
          } catch (e) {
            console.error('Failed to parse completed_order:', e);
          }
        }
      }
    }

    fetchOrder();
  }, [orderId]);

  return (
    <div className="container mx-auto px-4 max-w-2xl">
      <Card variant="glass" className="p-8 sm:p-12 text-center bg-zinc-900/60 border border-zinc-800 rounded-3xl">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </div>
        
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Pesanan Berhasil Diterima!</h1>
        <p className="text-zinc-400 text-sm sm:text-base mb-6 leading-relaxed">
          Terima kasih atas pesanan Anda. Konfirmasi dan faktur pembayaran resmi telah diproses.
        </p>

        <div className="p-5 bg-zinc-950/70 border border-zinc-800/80 rounded-2xl mb-8 text-left space-y-3">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <div>
              <p className="text-xs text-zinc-500">Order ID</p>
              <p className="font-mono text-base text-emerald-400 font-bold">
                {order?.orderId || order?.id || orderId || 'ORD-2026-PENDING'}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-zinc-500">Status</p>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {order?.status || 'Confirmed'}
              </span>
            </div>
          </div>

          {order?.items && (
            <div className="pt-2">
              <p className="text-xs text-zinc-500 mb-2">Item Pesanan:</p>
              {order.items.map((it: any, idx: number) => (
                <div key={idx} className="flex justify-between text-sm py-1">
                  <span className="text-zinc-300">{it.product.name} (x{it.quantity})</span>
                  <span className="text-zinc-200 font-mono">
                    Rp {(it.product.priceValue * it.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
              <div className="border-t border-zinc-800 mt-3 pt-3 flex justify-between font-bold text-sm">
                <span className="text-white">Total Tagihan:</span>
                <span className="text-emerald-400 font-mono">
                  Rp {Number(order.total || 0).toLocaleString('id-ID')}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button 
            variant="outline" 
            onClick={() => window.print()}
            className="flex items-center justify-center"
          >
            <Download className="w-4 h-4 mr-2" /> Cetak / Unduh Invoice
          </Button>
          <Link href="/shop">
            <Button className="w-full flex items-center justify-center bg-emerald-500 hover:bg-emerald-400 text-black font-semibold">
              <ShoppingBag className="w-4 h-4 mr-2" /> Katalog Lainnya
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full flex items-center justify-center">
              <Home className="w-4 h-4 mr-2" /> Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-16 sm:py-24">
      <Suspense fallback={<div className="text-center text-zinc-400 text-sm">Memuat bukti pembayaran...</div>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
