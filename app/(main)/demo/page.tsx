'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  CheckCircle2, 
  Globe, 
  ShoppingCart, 
  LayoutDashboard, 
  Server, 
  ShieldCheck, 
  ExternalLink,
  Code2,
  PlayCircle
} from 'lucide-react';

const products = [
  {
    id: 'personal',
    category: 'Website',
    name: 'Personal Site',
    price: 'Gratis',
    desc: 'Perfect for personal branding and online portfolios.',
    features: ['1-page personal website', 'Free subdomain (.vercel.app)', 'Free hosting', 'Basic templates'],
    icon: <Globe className="w-6 h-6" />,
    tier: 'starter',
    demoLink: '/demo/personal-site'
  },
  {
    id: 'starter',
    category: 'Website',
    name: 'Starter Business',
    price: 'Rp 150.000/bln',
    desc: 'A cost-effective package for small businesses going digital.',
    features: ['3-5 page website', 'Custom domain setup', 'Unlimited hosting', 'WhatsApp integration'],
    icon: <Globe className="w-6 h-6" />,
    tier: 'starter',
    demoLink: '/demo/personal-site'
  },
  {
    id: 'pro',
    category: 'Website',
    name: 'Business Pro',
    price: 'Rp 350.000/bln',
    desc: 'A complete solution for growing small businesses.',
    features: ['5-10 page website', 'Premium domain included', 'Basic e-commerce store', 'Payment gateway'],
    icon: <LayoutDashboard className="w-6 h-6" />,
    tier: 'starter',
    popular: true,
    demoLink: '/demo/personal-site'
  },
  {
    id: 'webapp',
    category: 'Web App',
    name: 'Business Web App',
    price: 'Rp 750.000/bln',
    desc: 'Scalable web applications tailored for your business.',
    features: ['Custom web application', 'Database design', 'User authentication', 'Admin dashboard'],
    icon: <Code2 className="w-6 h-6" />,
    tier: 'enterprise',
    demoLink: '/demo/saas-platform'
  },
  {
    id: 'ecommerce',
    category: 'E-Commerce',
    name: 'E-Commerce Pro',
    price: 'Rp 1.250.000/bln',
    desc: 'Advanced online store features to maximize your sales.',
    features: ['Unlimited products', 'Inventory management', 'Multi-payment integration', 'Sales analytics'],
    icon: <ShoppingCart className="w-6 h-6" />,
    tier: 'enterprise',
    demoLink: '/demo/ecommerce-pro'
  },
  {
    id: 'saas',
    category: 'SaaS',
    name: 'Advanced SaaS',
    price: 'Rp 2.500.000/bln',
    desc: 'Enterprise-grade SaaS platform for startups.',
    features: ['Multi-tenant architecture', 'Subscription billing', 'Role-based access', 'API & webhooks'],
    icon: <Server className="w-6 h-6" />,
    tier: 'enterprise',
    demoLink: '/demo/saas-platform'
  },
  {
    id: 'custom',
    category: 'Enterprise',
    name: 'Custom Enterprise',
    price: 'Custom',
    desc: 'Tailor-made solutions for enterprise needs.',
    features: ['Microservices architecture', 'High availability', 'Security audit', 'Dedicated support'],
    icon: <ShieldCheck className="w-6 h-6"/>,
    tier: 'enterprise',
    demoLink: '/cart'
  },
  {
    id: 'platform',
    category: 'Enterprise',
    name: 'Enterprise Platform',
    price: 'Custom',
    desc: 'Comprehensive platform for large corporations.',
    features: ['Full-stack platform', 'Custom integrations', 'Multi-region deployment', 'Disaster recovery'],
    icon: <Server className="w-6 h-6" />,
    tier: 'enterprise',
    demoLink: '/cart'
  }
];

function CTASection() {
  return (
    <section className="py-20 border-t border-zinc-800/60 bg-zinc-950">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-br from-[#00d4aa]/10 via-cyan-500/5 to-blue-500/10 border border-[#00d4aa]/20 rounded-2xl p-12 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl shadow-[#00d4aa]/5">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Siap memulai project Anda?</h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-lg">
              Konsultasi gratis dengan tim expert kami. Dapatkan solusi terbaik untuk bisnis Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/cart">
                <button className="px-8 py-4 bg-[#00d4aa] hover:bg-[#00b894] text-black font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#00d4aa]/20">
                  Mulai Sekarang <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </Link>
              <Link href="https://wa.me/6282257660240" target="_blank">
                <button className="px-8 py-4 bg-transparent border border-zinc-600 hover:border-[#00d4aa] text-white hover:text-[#00d4aa] font-semibold rounded-xl transition-all flex items-center justify-center gap-2">
                  Jadwalkan Demo
                </button>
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

export default function DemoPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'starter' | 'enterprise'>('all');

  const filteredProducts = products.filter(p => 
    activeFilter === 'all' ? true : p.tier === activeFilter
  );

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 selection:bg-blue-500/20 font-sans">
      
      <main>
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/50 via-white to-white dark:from-blue-900/20 dark:via-zinc-950 dark:to-zinc-950" />
          
          <div className="container mx-auto px-4 text-center max-w-4xl">
            
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400">
              Shop All Products
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Temukan solusi digital yang tepat untuk bisnis Anda. Jelajahi demo website yang berfungsi penuh untuk setiap tingkatan layanan.
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'starter', label: 'Website & Bisnis Kecil (< Rp 1jt)' },
                { id: 'enterprise', label: 'Web App & Enterprise (> Rp 2jt)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                    activeFilter === tab.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="showcase" className="py-12 bg-zinc-50 dark:bg-zinc-900/30 border-y border-zinc-200 dark:border-zinc-800">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="group bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="p-6 border-b border-zinc-100 dark:border-zinc-900">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600 dark:text-blue-400">
                        {product.icon}
                      </div>
                      {product.popular && (
                        <span className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-zinc-400 mb-2">{product.category}</div>
                    <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 min-h-[40px]">
                      {product.desc}
                    </p>
                    <div className="text-2xl font-bold text-zinc-900 dark:text-white">
                      {product.price}
                    </div>
                  </div>

                  <div className="p-6 flex-1">
                    <ul className="space-y-3 mb-8">
                      {product.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                          <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {product.demoLink.startsWith('/demo') ? (
                      <Link 
                        href={product.demoLink}
                        className="w-full py-3 rounded-xl font-semibold text-sm text-center transition-colors bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 flex items-center justify-center gap-2"
                      >
                        View Live Demo <ExternalLink size={16} />
                      </Link>
                    ) : (
                      <Link 
                        href={product.demoLink}
                        className="w-full py-3 rounded-xl font-semibold text-sm text-center transition-colors border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 flex items-center justify-center gap-2"
                      >
                        Mulai Sekarang <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="comparison" className="py-20 container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Perbandingan Fitur Utama</h2>
            <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left border-collapse bg-white dark:bg-zinc-950">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
                    <th className="py-4 px-6 font-semibold text-zinc-500">Fitur</th>
                    <th className="py-4 px-6 font-bold text-blue-600">Personal / Starter</th>
                    <th className="py-4 px-6 font-bold text-purple-600">Enterprise / Web App</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-zinc-100 dark:border-zinc-900">
                    <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300 font-medium">Hosting & Domain</td>
                    <td className="py-4 px-6 text-zinc-500">Shared Hosting / Subdomain</td>
                    <td className="py-4 px-6 text-zinc-900 dark:text-zinc-100">VPS Dedicated / Custom Domain</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-900">
                    <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300 font-medium">Database</td>
                    <td className="py-4 px-6 text-zinc-500">Basic (CMS Bawaan)</td>
                    <td className="py-4 px-6 text-zinc-900 dark:text-zinc-100">Custom SQL/NoSQL Design</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-900">
                    <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300 font-medium">Support</td>
                    <td className="py-4 px-6 text-zinc-500">Email / WhatsApp</td>
                    <td className="py-4 px-6 text-zinc-900 dark:text-zinc-100">Priority SLA / Dedicated Manager</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 text-zinc-600 dark:text-zinc-300 font-medium">Keamanan</td>
                    <td className="py-4 px-6 text-zinc-500">SSL Standard</td>
                    <td className="py-4 px-6 text-zinc-900 dark:text-zinc-100">Audit, WAF, & Role-based Access</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <CTASection />

      </main>
    </div>
  );
}