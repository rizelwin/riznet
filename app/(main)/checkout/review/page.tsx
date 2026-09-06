'use client';

import { Button } from '@/components/common/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Check } from 'lucide-react';

export default function CheckoutReviewPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl font-bold text-white mb-8">Review Order</h1>
          <Card variant="glass" className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
            <p className="text-zinc-400 mb-6">Please review your order before confirming</p>
            <Button size="lg" className="w-full">
              <Check className="w-4 h-4 mr-2" /> Confirm Order
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}