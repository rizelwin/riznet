'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';

export function PricingCTA() {
  return (
    <section className="py-20 border-t border-zinc-800/60">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-[#00d4aa]/10 via-cyan-500/5 to-blue-500/10 border border-[#00d4aa]/20 rounded-2xl p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap untuk memulai?</h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-lg">
              Bergabunglah dengan ribuan profesional yang mempercayai Riz.Net Official.
              Mulai gratis hari ini!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">
                Mulai Gratis Sekarang <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Hubungi Sales
              </Button>
            </div>
            <p className="text-xs text-zinc-500 mt-6">
              Tidak perlu kartu kredit • Free trial 14 hari • Batalkan kapan saja
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}