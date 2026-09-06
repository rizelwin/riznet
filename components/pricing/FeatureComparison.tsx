'use client';

import { Check, X } from 'lucide-react';
import { comparisonFeatures, pricingPlans } from '@/data/pricing-plans';

export function FeatureComparison() {
  return (
    <section className="py-20 border-t border-zinc-800/60 bg-zinc-900/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Perbandingan Fitur Lengkap</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Lihat detail perbandingan fitur di setiap plan untuk membantu Anda memilih yang terbaik
          </p>
        </div>
        <div className="overflow-x-auto max-w-6xl mx-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-zinc-800">
                <th className="py-4 px-4 text-zinc-400 font-semibold text-sm">Fitur</th>
                {pricingPlans.map((p) => (
                  <th
                    key={p.id}
                    className={`py-4 px-4 text-center font-bold text-sm ${
                      p.popular ? 'text-[#00d4aa]' : 'text-white'
                    }`}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((feat, i) => (
                <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors">
                  <td className="py-4 px-4 text-zinc-300 font-medium text-sm">{feat.name}</td>
                  {(['basic', 'pro', 'business', 'enterprise'] as const).map((planKey) => {
                    const val = feat[planKey];
                    return (
                      <td key={planKey} className="py-4 px-4 text-center">
                        {typeof val === 'boolean' ? (
                          val ? (
                            <Check className="w-5 h-5 text-[#00d4aa] mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-zinc-600 mx-auto" />
                          )
                        ) : (
                          <span className="text-zinc-400 text-sm">{val as string}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}