'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { cartApi, CartItem } from '@/lib/api/cart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  CreditCard, 
  ArrowLeft,
  Package,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Lock,
  Clock
} from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';
import { PRICING_PLANS } from '@/lib/constants/pricing';

export default function CartClient() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    loadCart();
  }, [user]);

  const loadCart = async () => {
    try {
      setLoading(true);
      if (user) {
        const items = await cartApi.getCart();
        setCartItems(items);
      } else {
        const localCart = localStorage.getItem('cart');
        if (localCart) {
          setCartItems(JSON.parse(localCart));
        }
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
      toast.error('Gagal memuat keranjang');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    try {
      if (newQuantity < 1) return;
      
      if (user) {
        await cartApi.updateQuantity(itemId, newQuantity);
      }
      
      setCartItems(items =>
        items.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        )
      );
      
      if (!user) {
        const updatedItems = cartItems.map(item =>
          item.id === itemId ? { ...item, quantity: newQuantity } : item
        );
        localStorage.setItem('cart', JSON.stringify(updatedItems));
      }
    } catch (error) {
      toast.error('Gagal memperbarui jumlah');
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      if (user) {
        await cartApi.removeFromCart(itemId);
      }
      
      setCartItems(items => items.filter(item => item.id !== itemId));
      
      if (!user) {
        const updatedItems = cartItems.filter(item => item.id !== itemId);
        localStorage.setItem('cart', JSON.stringify(updatedItems));
      }
      
      toast.success('Item dihapus dari keranjang');
    } catch (error) {
      toast.error('Gagal menghapus item');
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Silakan login untuk melanjutkan pembayaran');
      router.push('/login?redirect=/cart');
      return;
    }

    if (cartItems.length === 0) {
      toast.error('Keranjang Anda kosong');
      return;
    }

    try {
      setCheckoutLoading(true);
      const order = await cartApi.checkout();
      
      if (order.payment_url) {
        window.location.href = order.payment_url;
      } else {
        router.push(`/orders/${order.id}`);
      }
    } catch (error: any) {
      toast.error(error.message || 'Pembayaran gagal');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.billing_cycle === 'yearly' 
        ? item.price_idr * 10 
        : item.price_idr;
      return total + (price * item.quantity);
    }, 0);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getPlanDetails = (slug: string) => {
    return PRICING_PLANS.find(plan => plan.slug === slug);
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <Skeleton className="h-12 w-64 mb-8" />
          <div className="grid gap-6">
            {[1, 2].map(i => (
              <Skeleton key={i} className="h-48 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
              className="rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Keranjang Belanja
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                {cartItems.length} {cartItems.length === 1 ? 'layanan dipilih' : 'layanan dipilih'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-zinc-500 bg-white dark:bg-zinc-900 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            <span>Pembayaran Aman & Terenkripsi</span>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <Card className="text-center py-20 border-dashed border-2 bg-transparent">
            <CardContent className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                <Package className="h-10 w-10 text-zinc-400" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Keranjang Anda Kosong</h2>
              <p className="text-zinc-500 mb-8 max-w-md">
                Mulai bangun solusi digital bisnis Anda. Pilih paket yang sesuai dengan kebutuhan Anda.
              </p>
              <Button onClick={() => router.push('/demo')} size="lg" className="rounded-full px-8">
                Lihat Paket Layanan
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-7 space-y-4">
              {cartItems.map(item => {
                const planDetails = getPlanDetails(item.plan_slug);
                
                return (
                  <Card key={item.id} className="overflow-hidden border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row">
                      {planDetails?.image ? (
                        <div className="relative w-full sm:w-56 h-48 sm:h-auto bg-zinc-100 dark:bg-zinc-900">
                          <Image
                            src={planDetails.image}
                            alt={item.plan_name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-full sm:w-56 h-32 sm:h-auto bg-blue-600 flex items-center justify-center text-white">
                          <Zap className="h-12 w-12 opacity-50" />
                        </div>
                      )}
                      
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                                {item.plan_name}
                              </h3>
                              <Badge variant="secondary" className="mt-2 font-medium">
                                {item.billing_cycle === 'yearly' ? 'Tagihan Tahunan' : 'Tagihan Bulanan'}
                              </Badge>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.id)}
                              className="text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 -mr-2 -mt-2"
                              title="Hapus item"
                            >
                              <Trash2 className="h-5 w-5" />
                            </Button>
                          </div>

                          <ul className="space-y-2 mt-4">
                            {item.features.slice(0, 3).map((feature, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                            {item.features.length > 3 && (
                              <li className="text-sm text-zinc-500 pl-6">
                                Dan {item.features.length - 3} fitur lainnya...
                              </li>
                            )}
                          </ul>
                        </div>

                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                          <div className="flex items-center gap-3 bg-zinc-100 dark:bg-zinc-900 rounded-lg p-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-md hover:bg-white dark:hover:bg-zinc-800"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-6 text-center font-semibold text-sm">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-md hover:bg-white dark:hover:bg-zinc-800"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                              {formatCurrency(item.price_idr * item.quantity)}
                            </div>
                            <div className="text-xs text-zinc-500">
                              {formatCurrency(item.price_idr)} / periode
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
              
              <Button 
                variant="link" 
                onClick={() => router.push('/demo')}
                className="text-zinc-500 hover:text-blue-600 px-0"
              >
                <ArrowLeft className="h-4 w-4 mr-2" /> Kembali ke halaman demo
              </Button>
            </div>

            <div className="lg:col-span-5">
              <Card className="sticky top-24 border-zinc-200 dark:border-zinc-800 shadow-lg bg-white dark:bg-zinc-950">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    Ringkasan Pesanan
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-zinc-600 dark:text-zinc-400">
                          {item.plan_name} <span className="text-zinc-400">x{item.quantity}</span>
                        </span>
                        <span className="font-medium">{formatCurrency(item.price_idr * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Separator className="bg-zinc-100 dark:bg-zinc-800" />
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-zinc-500">
                      <span>Subtotal</span>
                      <span>{formatCurrency(calculateTotal())}</span>
                    </div>
                    <div className="flex justify-between text-zinc-500">
                      <span>Pajak Layanan (11%)</span>
                      <span>{formatCurrency(calculateTotal() * 0.11)}</span>
                    </div>
                  </div>
                  
                  <Separator className="bg-zinc-100 dark:bg-zinc-800" />
                  
                  <div className="flex justify-between items-end">
                    <span className="text-base font-semibold text-zinc-900 dark:text-zinc-50">Total Tagihan</span>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {formatCurrency(calculateTotal() * 1.11)}
                    </span>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-4 space-y-3 mt-6 border border-blue-100 dark:border-blue-900/30">
                    <div className="flex items-center gap-3 text-sm text-blue-700 dark:text-blue-300">
                      <ShieldCheck className="h-5 w-5 shrink-0" />
                      <span className="font-medium">Garansi 30 Hari Uang Kembali</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-blue-700 dark:text-blue-300">
                      <Zap className="h-5 w-5 shrink-0" />
                      <span>Aktivasi layanan instan setelah pembayaran</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-blue-700 dark:text-blue-300">
                      <Lock className="h-5 w-5 shrink-0" />
                      <span>Transaksi aman & terenkripsi SSL</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-3 pt-2 pb-6">
                  <Button
                    className="w-full h-12 text-base font-semibold shadow-lg shadow-blue-600/20"
                    size="lg"
                    onClick={handleCheckout}
                    disabled={checkoutLoading || cartItems.length === 0}
                  >
                    {checkoutLoading ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" /> Memproses...
                      </>
                    ) : (
                      'Checkout Sekarang'
                    )}
                  </Button>
                  <p className="text-xs text-center text-zinc-400 mt-2">
                    Dengan melanjutkan, Anda menyetujui Syarat & Ketentuan kami.
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}