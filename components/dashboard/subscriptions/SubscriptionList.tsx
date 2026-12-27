'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SubscriptionCard } from './SubscriptionCard';
import { Package } from 'lucide-react';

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

interface SubscriptionListProps {
  subscriptions?: Subscription[];
}

export function SubscriptionList({ subscriptions = [] }: SubscriptionListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5" />
          My Subscriptions
        </CardTitle>
      </CardHeader>
      <CardContent>
        {subscriptions.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No active subscriptions</p>
          </div>
        ) : (
          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <SubscriptionCard key={sub.id} subscription={sub} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
