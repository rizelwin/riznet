'use client';

import { useState, useEffect } from 'react';
import { CurrentPlan } from '@/components/billing/CurrentPlan';
import { PlanCard } from '@/components/billing/PlanCard';
import { UpgradeModal } from '@/components/billing/UpgradeModal';
import { Loading } from '@/components/common/Loading';
import { pricingPlans } from '@/data/pricing-plans';

export default function BillingPage() {
  const [loading, setLoading] = useState(true);
  const [currentPlan, setCurrentPlan] = useState('basic');
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading text="Loading billing dashboard..." />;

  const currentPlanData = pricingPlans.find((p) => p.id === currentPlan);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Billing Dashboard</h1>
          <p className="text-zinc-400">Kelola langganan dan pembayaran Anda</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <CurrentPlan
            />
          </div>
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Available Plans</h2>
              <div className="inline-flex items-center gap-2 p-1 bg-zinc-900 border border-zinc-800 rounded-full">
                <button
                  onClick={() => setIsYearly(false)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    !isYearly ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setIsYearly(true)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    isYearly ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pricingPlans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  isCurrent={plan.id === currentPlan}
                  isYearly={isYearly}
                  onSelect={() => setSelectedPlan(plan.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {selectedPlan && (
          <UpgradeModal
            isOpen={!!selectedPlan}
            onClose={() => setSelectedPlan(null)}
            planId={selectedPlan}
            onSuccess={() => {
              setCurrentPlan(selectedPlan);
              setSelectedPlan(null);
            }}
          />
        )}
      </div>
    </div>
  );
}