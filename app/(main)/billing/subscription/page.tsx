'use client';

import { useState } from 'react';
import { CurrentPlan } from '@/components/billing/CurrentPlan';
import { CancelSubscription } from '@/components/billing/CancelSubscription';
import { Button } from '@/components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { AlertTriangle } from 'lucide-react';

export default function SubscriptionPage() {
  const [cancelOpen, setCancelOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Kelola Langganan</h1>
          <p className="text-zinc-400">Atur status langganan Anda</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CurrentPlan
          />
          <Card variant="glass">
            <CardHeader>
              <CardTitle>Informasi Langganan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-zinc-400">Billing Cycle</span>
                <span className="text-white">Monthly</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Next Billing</span>
                <span className="text-white">Feb 15, 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Payment Method</span>
                <span className="text-white">OVO</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card variant="glass" className="border-red-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="w-5 h-5" />
              Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-400 mb-4">
              Membatalkan langganan akan menonaktifkan fitur premium setelah periode billing berakhir.
            </p>
            <Button variant="danger" onClick={() => setCancelOpen(true)}>
              Cancel Subscription
            </Button>
          </CardContent>
        </Card>

        <CancelSubscription
          isOpen={cancelOpen}
          onClose={() => setCancelOpen(false)}
          onSuccess={() => setCancelOpen(false)}
        />
      </div>
    </div>
  );
}