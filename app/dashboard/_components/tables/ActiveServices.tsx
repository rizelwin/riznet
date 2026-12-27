'use client';

import { motion } from 'framer-motion';
import { Package, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

interface Subscription {
  id: string;
  plan_name: string;
  status: string;
  current_period_end: string;
  price_idr: number;
  billing_cycle: string;
}

interface ActiveServicesProps {
  subscriptions?: Subscription[];
}

export function ActiveServices({ subscriptions = [] }: ActiveServicesProps) {
  const router = useRouter();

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
          <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Aktif
          </Badge>
        );
      case 'past_due':
        return (
          <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
            <AlertCircle className="h-3 w-3 mr-1" />
            Jatuh Tempo
          </Badge>
        );
      case 'cancelled':
        return (
          <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/20">
            <AlertCircle className="h-3 w-3 mr-1" />
            Dibatalkan
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="bg-gray-500/10 text-gray-600 border-gray-500/20">
            <Clock className="h-3 w-3 mr-1" />
            {status}
          </Badge>
        );
    }
  };

  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-8">
        <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground mb-4">Belum ada langganan aktif</p>
        <Button onClick={() => router.push('/subscribe')}>
          Lihat Paket Langganan
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {subscriptions.map((sub, index) => (
        <motion.div
          key={sub.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Package className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">{sub.plan_name}</h3>
              <p className="text-sm text-muted-foreground">
                {sub.billing_cycle === 'yearly' ? 'Tahunan' : 'Bulanan'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-semibold">
                {formatCurrency(sub.price_idr)}
              </div>
              <div className="text-xs text-muted-foreground">
                Berakhir: {new Date(sub.current_period_end).toLocaleDateString('id-ID')}
              </div>
            </div>
            {getStatusBadge(sub.status)}
            <Button variant="outline" size="sm" onClick={() => router.push('/subscribe')}>
              Upgrade
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
