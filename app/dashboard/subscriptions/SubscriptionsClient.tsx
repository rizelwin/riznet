'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  Package, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  CreditCard,
  Calendar,
  Zap,
  ArrowRight,
  Shield,
  Crown
} from 'lucide-react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { PageHeader } from '../_components/layout/PageHeader';

interface Subscription {
  id: string;
  plan_id: string;
  status: string;
  current_period_start: string;
  current_period_end: string;
  auto_renew: boolean;
  created_at: string;
  subscription_plans?: {
    name: string;
    slug: string;
    price_idr: number;
    features: string[];
  };
}

export function SubscriptionsClient() {
  const router = useRouter();
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) loadSubscriptions();
  }, [user]);

  const loadSubscriptions = async () => {
    try {
      setLoading(true);
      const supabase = getSupabaseBrowserClient();
      
      const { data, error } = await supabase
        .from('user_subscriptions')
        .select(`
          *,
          subscription_plans (
            name,
            slug,
            price_idr,
            features
          )
        `)
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSubscriptions(data || []);
    } catch (error) {
      console.error('Failed to load subscriptions:', error);
      toast.error('Failed to load subscriptions');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Aktif
          </Badge>
        );
      case 'past_due':
        return (
          <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
            <AlertCircle className="h-3 w-3 mr-1" />
            Jatuh Tempo
          </Badge>
        );
      case 'cancelled':
        return (
          <Badge className="bg-red-500/10 text-red-600 border-red-500/20">
            Dibatalkan
          </Badge>
        );
      case 'expired':
        return (
          <Badge className="bg-gray-500/10 text-gray-600 border-gray-500/20">
            <Clock className="h-3 w-3 mr-1" />
            Kadaluarsa
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getDaysRemaining = (endDate: string) => {
    const end = new Date(endDate).getTime();
    const now = Date.now();
    const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    return diff;
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <Skeleton className="h-12 w-64 mb-8" />
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <PageHeader
        title="Langganan Saya"
        description="Kelola paket langganan aktif dan riwayat billing Anda"
        icon={<Package className="h-6 w-6 text-indigo-500" />}
        actions={
          <Button onClick={() => router.push('/subscribe')}>
            <Zap className="h-4 w-4 mr-2" />
            Upgrade Plan
          </Button>
        }
      />

      {subscriptions.length === 0 ? (
        <Card className="text-center py-16">
          <CardContent>
            <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Belum Ada Langganan</h3>
            <p className="text-muted-foreground mb-6">
              Mulai berlangganan untuk mendapatkan akses ke fitur premium
            </p>
            <Button onClick={() => router.push('/subscribe')} size="lg">
              Lihat Paket Langganan
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {subscriptions.map((sub, i) => {
            const daysRemaining = getDaysRemaining(sub.current_period_end);
            const isExpiringSoon = daysRemaining > 0 && daysRemaining <= 7;
            
            return (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className={`overflow-hidden ${isExpiringSoon ? 'border-yellow-500/50' : ''}`}>
                  <div className="flex flex-col md:flex-row">
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                            <Package className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">
                              {sub.subscription_plans?.name || 'Unknown Plan'}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {sub.auto_renew ? 'Auto-renew aktif' : 'Manual renewal'}
                            </p>
                          </div>
                        </div>
                        {getStatusBadge(sub.status)}
                      </div>

                      {sub.subscription_plans?.features && (
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-muted-foreground mb-2">
                            FITUR TERMASUK:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {sub.subscription_plans.features.slice(0, 4).map((feature, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                <CheckCircle2 className="h-3 w-3 mr-1 text-green-500" />
                                {feature}
                              </Badge>
                            ))}
                            {sub.subscription_plans.features.length > 4 && (
                              <Badge variant="outline" className="text-xs">
                                +{sub.subscription_plans.features.length - 4} lainnya
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                          <p className="text-xs text-muted-foreground">Periode Saat Ini</p>
                          <p className="text-sm font-medium flex items-center gap-1 mt-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(sub.current_period_start).toLocaleDateString('id-ID')} - {new Date(sub.current_period_end).toLocaleDateString('id-ID')}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Sisa Waktu</p>
                          <p className={`text-sm font-medium mt-1 ${
                            daysRemaining <= 0 ? 'text-red-600' : 
                            isExpiringSoon ? 'text-yellow-600' : 'text-green-600'
                          }`}>
                            {daysRemaining > 0 ? `${daysRemaining} hari lagi` : 'Kadaluarsa'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="md:w-64 p-6 bg-muted/30 flex flex-col justify-between border-t md:border-t-0 md:border-l">
                      <div className="mb-4">
                        <p className="text-xs text-muted-foreground mb-1">Harga</p>
                        <p className="text-2xl font-bold">
                          {formatCurrency(sub.subscription_plans?.price_idr || 0)}
                        </p>
                        <p className="text-xs text-muted-foreground">/bulan</p>
                      </div>
                      <div className="space-y-2">
                        <Button 
                          className="w-full" 
                          onClick={() => router.push('/subscribe')}
                        >
                          Upgrade Plan
                        </Button>
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => router.push('/dashboard/billing')}
                        >
                          <CreditCard className="h-4 w-4 mr-2" />
                          Lihat Invoice
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
