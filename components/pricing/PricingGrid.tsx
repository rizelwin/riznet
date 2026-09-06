'use client';

import { PricingCard } from './PricingCard';
import { pricingPlans } from '@/data/pricing-plans';

interface PricingGridProps {
  isYearly: boolean;
  onSelectPlan: (planId: string) => void;
}

export function PricingGrid({ isYearly, onSelectPlan }: PricingGridProps) {
  return (
    <section className="pb-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isYearly={isYearly}
              onSelect={onSelectPlan}
            />
          ))}
        </div>
      </div>
    </section>
  );
}