'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { PricingHero } from '@/components/pricing/PricingHero';
import { BillingToggle } from '@/components/pricing/BillingToggle';
import { PricingGrid } from '@/components/pricing/PricingGrid';
import { FeatureComparison } from '@/components/pricing/FeatureComparison';
import { PricingFAQ } from '@/components/pricing/PricingFAQ';
import { PricingCTA } from '@/components/pricing/PricingCTA';
import { UpgradeModal } from '@/components/billing/UpgradeModal';

export default function PricingPage() {
  const router = useRouter();
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSelectPlan = (planId: string) => {
    if (planId === 'basic') {
      router.push('/billing/subscription');
    } else {
      setSelectedPlan(planId);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <PricingHero />
      <BillingToggle isYearly={isYearly} onToggle={setIsYearly} />
      <PricingGrid isYearly={isYearly} onSelectPlan={handleSelectPlan} />
      <FeatureComparison />
      <PricingFAQ />
      <PricingCTA />

      {selectedPlan && (
        <UpgradeModal
          isOpen={!!selectedPlan}
          onClose={() => setSelectedPlan(null)}
          planId={selectedPlan}
          onSuccess={() => router.push('/billing/subscription')}
        />
      )}
    </div>
  );
}