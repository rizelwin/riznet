'use client';

import { motion } from 'framer-motion';
import { Package, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { SubscriptionStatus } from './SubscriptionStatus';

interface Subscription {
  id: string;
  plan_name: string;
  plan_slug: string;
  status: string;
  current_period_end: string;
  price_idr: number;
  billing_cycle: string;
  auto_renew: boolean;
}

interface SubscriptionCardProps {
  subscription: Subscription;
}

export function SubscriptionCard({ subscription }: SubscriptionCardProps) {
  const router = useRouter();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const daysRemaining = Math.ceil(
    (new Date(subscription.current_period_end).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
          <Package className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="font-semibold">{subscription.plan_name}</h3>
          <p className="text-sm text-muted-foreground">
            {subscription.billing_cycle === 'yearly' ? 'Yearly' : 'Monthly'} • 
            {daysRemaining > 0 ? ` ${daysRemaining} days remaining` : ' Expired'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="font-semibold">{formatCurrency(subscription.price_idr)}</div>
          <SubscriptionStatus status={subscription.status} />
        </div>
        <Button variant="outline" size="sm" onClick={() => router.push('/subscribe')}>
          Upgrade
        </Button>
      </div>
    </motion.div>
  );
}