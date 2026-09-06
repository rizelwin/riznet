'use client';

import { Check } from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import type { PricingPlan } from '@/data/pricing-plans';
import { formatPrice } from '@/data/pricing-plans';

interface PlanCardProps {
  plan: PricingPlan;
  isCurrent: boolean;
  isYearly: boolean;
  onSelect: () => void;
}

export function PlanCard({ plan, isCurrent, isYearly, onSelect }: PlanCardProps) {
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <Card variant="glass" className={`p-6 ${plan.popular ? 'ring-2 ring-[#00d4aa]/50' : ''}`}>
      <CardContent className="p-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">{plan.name}</h3>
          {plan.popular && (
            <span className="text-xs bg-[#00d4aa]/10 text-[#00d4aa] px-2 py-0.5 rounded-full border border-[#00d4aa]/20">
              Popular
            </span>
          )}
        </div>
        <p className="text-2xl font-bold text-white mb-1">{formatPrice(price)}</p>
        <p className="text-xs text-zinc-500 mb-4">{isYearly ? '/tahun' : '/bulan'}</p>
        <ul className="space-y-2 mb-6">
          {plan.features.slice(0, 5).map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
              <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <Button
          variant={plan.popular ? 'primary' : 'secondary'}
          className="w-full"
          disabled={isCurrent}
          onClick={onSelect}
        >
          {isCurrent ? 'Current Plan' : `Upgrade to ${plan.name}`}
        </Button>
      </CardContent>
    </Card>
  );
}