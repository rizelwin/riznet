'use client';

import { Badge } from '@/components/common/Badge';

export function PricingHero() {
  return (
    <section className="py-20 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
          Pilih Plan yang Sesuai
          <br />
          Kebutuhan Anda
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
          Mulai dari gratis hingga enterprise. Semua plan termasuk fitur keamanan tingkat lanjut,
          dukungan 24 H, dan garansi uang kembali 7 hari.
        </p>
      </div>
    </section>
  );
}