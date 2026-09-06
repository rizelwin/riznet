'use client';

import Link from 'next/link';
import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { ProductGrid } from '@/components/shop/ProductGrid';
import { CTASection } from '@/components/marketing/CTASection';
import { products } from '@/data/products';

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">

      <section className="py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Solusi Digital Terbaik
            <br />
            untuk Bisnis Anda
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
            Dari website personal hingga enterprise platform, kami menyediakan solusi lengkap
            dengan teknologi terdepan dan support 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg">Lihat Produk <ArrowRight className="w-5 h-5 ml-2" /></Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Konsultasi Gratis</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-zinc-800/60 bg-zinc-900/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Zap, title: 'Fast Delivery', desc: 'Setup dalam 24-48 jam' },
              { icon: Shield, title: 'Secure & Reliable', desc: '99.99% uptime guaranteed' },
              { icon: Rocket, title: 'Scalable', desc: 'Tumbuh bersama bisnis Anda' },
            ].map((feat, idx) => (
              <div key={idx} className="text-center">
                <feat.icon className="w-10 h-10 text-[#00d4aa] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-1">{feat.title}</h3>
                <p className="text-sm text-zinc-400">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Produk Unggulan</h2>
            <p className="text-zinc-400">Solusi terbaik untuk berbagai kebutuhan bisnis</p>
          </div>
          <ProductGrid products={featuredProducts} />
          <div className="text-center mt-8">
            <Link href="/shop">
              <Button variant="outline" size="lg">Lihat Semua Produk <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}