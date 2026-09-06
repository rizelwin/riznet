'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import {
  ArrowRight, Search, Code2, Webhook, MessageSquare, Mail,
  Calendar, FileText, Database, Shield, Zap, Check, ExternalLink
} from 'lucide-react';

export default function IntegrationPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const integrations = [
    { name: 'Slack', category: 'communication', icon: MessageSquare, color: 'bg-purple-500/20 text-purple-400', description: 'Notifikasi real-time ke channel Slack' },
    { name: 'Discord', category: 'communication', icon: MessageSquare, color: 'bg-indigo-500/20 text-indigo-400', description: 'Integrasi bot Discord untuk tim' },
    { name: 'WhatsApp Business', category: 'communication', icon: MessageSquare, color: 'bg-green-500/20 text-green-400', description: 'Kirim notifikasi via WhatsApp' },
    { name: 'Email (SMTP)', category: 'communication', icon: Mail, color: 'bg-blue-500/20 text-blue-400', description: 'Kirim email transactional' },
    { name: 'Google Calendar', category: 'productivity', icon: Calendar, color: 'bg-yellow-500/20 text-yellow-400', description: 'Sinkronisasi event & reminder' },
    { name: 'Google Workspace', category: 'productivity', icon: FileText, color: 'bg-red-500/20 text-red-400', description: 'Integrasi Gmail, Drive, Docs' },
    { name: 'Notion', category: 'productivity', icon: FileText, color: 'bg-zinc-500/20 text-zinc-300', description: 'Sync data ke workspace Notion' },
    { name: 'Zapier', category: 'automation', icon: Zap, color: 'bg-orange-500/20 text-orange-400', description: '5000+ apps via Zapier' },
    { name: 'Make (Integromat)', category: 'automation', icon: Zap, color: 'bg-violet-500/20 text-violet-400', description: 'Workflow automation advanced' },
    { name: 'Webhooks', category: 'automation', icon: Webhook, color: 'bg-cyan-500/20 text-cyan-400', description: 'Custom webhook endpoints' },
    { name: 'PostgreSQL', category: 'database', icon: Database, color: 'bg-blue-500/20 text-blue-400', description: 'Direct database connection' },
    { name: 'MongoDB', category: 'database', icon: Database, color: 'bg-green-500/20 text-green-400', description: 'NoSQL database integration' },
    { name: 'MySQL', category: 'database', icon: Database, color: 'bg-sky-500/20 text-sky-400', description: 'MySQL/MariaDB support' },
    { name: 'REST API', category: 'developer', icon: Code2, color: 'bg-emerald-500/20 text-emerald-400', description: 'RESTful API endpoints' },
    { name: 'GraphQL', category: 'developer', icon: Code2, color: 'bg-pink-500/20 text-pink-400', description: 'GraphQL API & playground' },
    { name: 'OAuth 2.0', category: 'developer', icon: Shield, color: 'bg-amber-500/20 text-amber-400', description: 'Secure authentication' },
  ];

  const categories = [
    { id: 'all', label: 'Semua', count: integrations.length },
    { id: 'communication', label: 'Communication', count: integrations.filter(i => i.category === 'communication').length },
    { id: 'productivity', label: 'Productivity', count: integrations.filter(i => i.category === 'productivity').length },
    { id: 'automation', label: 'Automation', count: integrations.filter(i => i.category === 'automation').length },
    { id: 'database', label: 'Database', count: integrations.filter(i => i.category === 'database').length },
    { id: 'developer', label: 'Developer', count: integrations.filter(i => i.category === 'developer').length },
  ];

  const filtered = integrations.filter((i) => {
    const matchSearch = i.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = activeCategory === 'all' || i.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const steps = [
    { num: '01', title: 'Pilih Integrasi', desc: 'Pilih dari 500+ integrasi yang tersedia' },
    { num: '02', title: 'Authorize', desc: 'Hubungkan akun dengan satu klik OAuth' },
    { num: '03', title: 'Konfigurasi', desc: 'Atur workflow sesuai kebutuhan Anda' },
    { num: '04', title: 'Go Live', desc: 'Integrasi aktif dan berjalan otomatis' },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Terhubung dengan Tools
            <br />
            Favorit Anda
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
            Integrasikan Riz.Net dengan 500+ aplikasi populer. Otomatisasi workflow,
            tingkatkan produktivitas, tanpa coding.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari integrasi..."
              className="w-full pl-12 pr-4 py-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
            />
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#00d4aa] text-black'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                {cat.label} <span className="opacity-60">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-zinc-500">Tidak ada integrasi ditemukan</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
              {filtered.map((integration, idx) => (
                <Card
                  key={idx}
                  variant="glass"
                  className="p-5 hover:border-[#00d4aa]/30 transition-all duration-300 group cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${integration.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <integration.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-white truncate">{integration.name}</h3>
                        <ExternalLink className="w-4 h-4 text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="text-xs text-zinc-400 line-clamp-2">{integration.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800/60 bg-zinc-900/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Cara Kerja Integrasi</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Setup integrasi hanya dalam 4 langkah sederhana
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-6 h-full">
                  <div className="text-5xl font-bold text-[#00d4aa]/20 mb-4">{step.num}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-zinc-400">{step.desc}</p>
                </div>
                {idx < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 text-zinc-700" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800/60">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="accent" className="mb-4">👨‍💻 For Developers</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                API yang Developer-Friendly
              </h2>
              <p className="text-zinc-400 mb-6">
                Dokumentasi lengkap, SDK multi-bahasa, dan sandbox environment untuk testing.
                Bangun integrasi custom dengan mudah.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'RESTful & GraphQL API endpoints',
                  'SDK untuk JavaScript, Python, PHP, Go',
                  'Interactive API playground',
                  'Webhooks dengan retry mechanism',
                  'Rate limiting yang fleksibel',
                  'Sandbox environment untuk testing',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-300">
                    <Check className="w-5 h-5 text-[#00d4aa] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-3">
                <Button size="lg">Baca Dokumentasi</Button>
                <Button variant="outline" size="lg">API Reference</Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/20 to-transparent blur-3xl" />
              <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 font-mono text-sm shadow-2xl">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-zinc-800">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-zinc-500 ml-2">api-example.js</span>
                </div>
                <pre className="text-xs overflow-x-auto">
                  <code className="text-zinc-300">
{`import { RizNet } from '@riznet/sdk';

const client = new RizNet({
  apiKey: process.env.RIZNET_KEY
});

const integration = await client.integrations.create({
  name: 'My Custom App',
  type: 'webhook',
  events: ['user.created', 'payment.success']
});

console.log(integration.webhook_url);
// → https://api.riz.net/wh/abc123`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800/60">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-[#00d4aa]/10 via-cyan-500/5 to-blue-500/10 border border-[#00d4aa]/20 rounded-2xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Mengotomasi Workflow?</h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-lg">
              Hubungkan tools favorit Anda dan tingkatkan produktivitas tim hingga 10x lipat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">Mulai Integrasi <ArrowRight className="w-5 h-5 ml-2" /></Button>
              <Button variant="outline" size="lg" className="px-8">Lihat Semua Integrasi</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}