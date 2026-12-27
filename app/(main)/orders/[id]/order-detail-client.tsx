// app/orders/[id]/order-detail-client.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Package } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface Order {
  id: string;
  status: string;
  payment_method: string;
  payment_status: string;
  total_amount: number;
  created_at: string;
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    price: number;
  }>;
}

export function OrderDetailClient({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const supabase = getSupabaseBrowserClient();

        const { data, error } = await supabase
          .from('orders')
          .select(`*, items:order_items(*)`)
          .eq('id', orderId)
          .single();

        if (error) throw error;
        setOrder(data);
      } catch (err: any) {
        console.error('Failed to fetch order:', err);
        setError('Order tidak ditemukan');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <div className="flex items-center justify-center py-20">
          <p className="text-zinc-400">Memuat detail order...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <div className="flex flex-col items-center justify-center py-20">
          <p className="text-xl text-white mb-2">Order tidak ditemukan</p>
          <p className="text-zinc-400 mb-6">{error || 'Order yang kamu cari tidak ada.'}</p>
          <Link href="/orders">
            <Button variant="outline">Kembali ke Daftar Order</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/orders" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Orders
          </Link>

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white">Order {order.id.slice(0, 8)}</h1>
              <p className="text-zinc-400 mt-1">
                Placed on {new Date(order.created_at).toLocaleDateString('id-ID')}
              </p>
            </div>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" /> Download Invoice
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card variant="glass" className="p-6">
              <p className="text-sm text-zinc-400 mb-1">Status</p>
              <Badge variant="success">{order.status}</Badge>
            </Card>
            <Card variant="glass" className="p-6">
              <p className="text-sm text-zinc-400 mb-1">Payment</p>
              <p className="font-semibold text-white">
                {order.payment_method} - {order.payment_status}
              </p>
            </Card>
            <Card variant="glass" className="p-6">
              <p className="text-sm text-zinc-400 mb-1">Total</p>
              <p className="text-2xl font-bold text-[#00d4aa]">
                Rp {order.total_amount?.toLocaleString('id-ID')}
              </p>
            </Card>
          </div>

          <Card variant="glass" className="p-6">
            <CardHeader className="p-0 mb-4 border-none bg-transparent">
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              {order.items?.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-3 bg-zinc-950/50 rounded-lg">
                  <Package className="w-10 h-10 text-[#00d4aa]" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-white">Rp {item.price?.toLocaleString('id-ID')}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}