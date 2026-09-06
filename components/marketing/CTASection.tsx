'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/common/Button';

export function CTASection() {
  return (
    <section className="py-20 border-t border-zinc-800/60">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-[#00d4aa]/10 via-cyan-500/5 to-blue-500/10 border border-[#00d4aa]/20 rounded-2xl p-12 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl shadow-[#00d4aa]/5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white dark:text-white">
              Siap memulai project Anda?
            </h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-lg">
              Konsultasi gratis dengan tim expert kami. Dapatkan solusi terbaik untuk bisnis Anda.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="px-8 bg-[#00d4aa] hover:bg-[#00b894] text-black font-semibold border-0">
                Mulai Sekarang <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Link href="/demo" passHref>
                <Button variant="outline" size="lg" className="px-8 border-[#00d4aa]/50 text-[#00d4aa] hover:bg-[#00d4aa]/10">
                  Jadwalkan Demo
                </Button>
              </Link>
            </div>

            <p className="text-xs text-zinc-500 mt-6">
              Free consultation • No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
    );
}