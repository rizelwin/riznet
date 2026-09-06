// app/orders/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, Download } from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/common/Table';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

interface Order {
  id: string;
  created_at: string;
  total_amount: number;
  status: string;
  items_count: number;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const supabase = getSupabaseBrowserClient();

        const { data, error } = await supabase
          .from('orders')
          .select(`
            id,
            created_at,
            total_amount,
            status,
            items_count:order_items(count)
          `)
          .order('created_at', { ascending: false });

        if (error) throw error;

        const transformedOrders = (data || []).map((order: any) => ({
          id: order.id,
          created_at: order.created_at,
          total_amount: order.total_amount,
          status: order.status,
          items_count: order.items_count?.[0]?.count || 0,
        }));

        setOrders(transformedOrders);
      } catch (err: any) {
        console.error('Failed to fetch orders:', err);
        setError('Gagal memuat daftar order');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const statusVariant = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'processing': return 'warning';
      case 'cancelled': return 'danger';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-white mb-8">My Orders</h1>
            <Card variant="glass">
              <CardContent className="p-6 text-center">
                <p className="text-zinc-400">Memuat daftar order...</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-white mb-8">My Orders</h1>
            <Card variant="glass">
              <CardContent className="p-6 text-center">
                <p className="text-red-400 mb-4">{error}</p>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  Coba Lagi
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-8">My Orders</h1>
          <Card variant="glass">
            <CardContent className="p-0">
              {orders.length === 0 ? (
                <div className="p-6 text-center">
                  <p className="text-zinc-400 mb-4">Belum ada order</p>
                  <Link href="/products">
                    <Button variant="outline">Mulai Belanja</Button>
                  </Link>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-xs">{order.id}</TableCell>
                        <TableCell>{new Date(order.created_at).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell>{order.items_count} items</TableCell>
                        <TableCell className="font-semibold">Rp {order.total_amount?.toLocaleString('id-ID')}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant(order.status) as any}>{order.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Link href={`/orders/${order.id}`}>
                              <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                            </Link>
                            <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}