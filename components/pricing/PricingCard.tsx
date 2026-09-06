'use client';

import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { PopularBadge } from './PopularBadge';
import type { PricingPlan } from '@/data/pricing-plans';
import { formatPrice } from '@/data/pricing-plans';

interface PricingCardProps {
  plan: PricingPlan;
  isYearly: boolean;
  onSelect: (planId: string) => void;
}

export function PricingCard({ plan, isYearly, onSelect }: PricingCardProps) {
  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  const period = plan.monthlyPrice === 0 ? '' : isYearly ? '/tahun' : '/bulan';

  return (
    <Card
      variant="glass"
      className={`relative p-6 flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        plan.popular ? 'ring-2 ring-[#00d4aa]/50 shadow-xl shadow-[#00d4aa]/10' : ''
      }`}
    >
      {plan.popular && <PopularBadge />}
      <div className="mb-4">
        <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
        <p className="text-sm text-zinc-400">{plan.description}</p>
      </div>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{formatPrice(price)}</span>
        {period && <span className="text-zinc-500 text-sm ml-1">{period}</span>}
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
            <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button
        variant={plan.popular ? 'primary' : 'secondary'}
        size="lg"
        className="w-full"
        onClick={() => onSelect(plan.id)}
      >
        {plan.cta}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </Card>
  );
}