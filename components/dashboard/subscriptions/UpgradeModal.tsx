'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Zap, Crown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentPlan?: string;
}

const upgradePlans = [
  {
    name: 'Business Pro',
    price: 'Rp 350.000/mo',
    features: ['5-10 pages', 'Premium domain', 'SSL included', 'E-commerce ready'],
    popular: true,
    icon: Zap,
  },
  {
    name: 'Business Web App',
    price: 'Rp 750.000/mo',
    features: ['Custom web app', 'Database', 'Admin dashboard', 'API integration'],
    popular: false,
    icon: Crown,
  },
];

export function UpgradeModal({ open, onOpenChange, currentPlan }: UpgradeModalProps) {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleUpgrade = () => {
    if (!selectedPlan) {
      toast.error('Please select a plan');
      return;
    }
    toast.success('Redirecting to checkout...');
    router.push('/subscribe');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upgrade Your Plan</DialogTitle>
          <DialogDescription>
            Choose a plan that fits your needs. Current plan: {currentPlan || 'None'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 md:grid-cols-2 py-4">
          {upgradePlans.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.name;
            return (
              <div
                key={plan.name}
                onClick={() => setSelectedPlan(plan.name)}
                className={`relative p-4 border rounded-lg cursor-pointer transition-all ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'hover:border-indigo-500/50'
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-2 right-4 bg-gradient-to-r from-indigo-500 to-purple-500">
                    Popular
                  </Badge>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-5 w-5 text-indigo-500" />
                  <h3 className="font-semibold">{plan.name}</h3>
                </div>
                <p className="text-lg font-bold mb-3">{plan.price}</p>
                <ul className="space-y-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleUpgrade} disabled={!selectedPlan}>
            Continue to Checkout
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}