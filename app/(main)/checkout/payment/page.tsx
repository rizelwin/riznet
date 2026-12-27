'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { PaymentMethod } from '@/components/checkout/PaymentMethod';
import { createClient } from '@/lib/supabase/client';

export default function CheckoutPaymentPage() {
  const router = useRouter();
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? sessionStorage.getItem('pending_order') : null;
    if (saved) {
      try {
        setOrderData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse order data', e);
      }
    }
    setLoading(false);
  }, []);

  const handlePaymentConfirm = async (method: string) => {
    if (!orderData) return;

    try {
      const supabase = createClient();
      const orderPayload = {
        items: orderData.items,
        subtotal: orderData.subtotal,
        tax: orderData.tax,
        total: orderData.total,
        customer_info: orderData.customerData,
        payment_method: method,
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from('orders')
        .insert([orderPayload])
        .select('id, created_at')
        .single();

      const orderId = data?.id || `ORD-${Date.now().toString().slice(-6)}`;

      sessionStorage.setItem(
        'completed_order',
        JSON.stringify({ ...orderPayload, orderId })
      );
      sessionStorage.removeItem('pending_order');

      router.push(`/checkout/success?orderId=${orderId}`);
    } catch (err) {
      console.error('Error saving order:', err);
      router.push('/checkout/success');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
        <p className="text-sm text-zinc-400">Memuat rincian pembayaran...</p>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-4">
        <p className="text-zinc-400 mb-4">Tidak ada data pesanan aktif.</p>
        <Link href="/shop" className="text-emerald-400 hover:underline text-sm">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <Link
            href="/checkout"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Ubah Pesanan / Detail
          </Link>

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Metode Pembayaran</h1>
              <p className="text-sm text-zinc-400">Pilih metode transfer atau gateway pembayaran</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-zinc-500 block uppercase">Total Tagihan</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">
                Rp {Number(orderData.total || 0).toLocaleString('id-ID')}
              </span>
            </div>
          </div>

          <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">Item yang Dibeli:</h3>
            <div className="space-y-1.5">
              {orderData.items.map((item: any, i: number) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-zinc-300">{item.product.name} (x{item.quantity})</span>
                  <span className="text-zinc-400 font-mono">
                    Rp {(item.product.priceValue * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <PaymentMethod amount={orderData.total} onPaymentConfirm={handlePaymentConfirm} />

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <ShieldCheck size={16} className="text-emerald-500" />
            <span>Pembayaran aman terenkripsi 256-bit SSL</span>
          </div>
        </div>
      </section>
    </div>
  );
}
