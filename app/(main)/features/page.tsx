'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import {
  Shield, Zap, BarChart3, Plug, Headphones, Cpu, Lock, Globe,
  ArrowRight, Check, Sparkles, TrendingUp, Users, Cloud,
  Facebook, Twitter, Instagram, Youtube
} from 'lucide-react';

export default function FeaturesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'security' | 'performance' | 'analytics'>('all');

  const features = [
    {
      id: 'security',
      category: 'security',
      icon: Shield,
      title: 'Keamanan Tingkat Enterprise',
      description: 'Enkripsi AES-256, 2FA, dan compliance SOC 2 Type II untuk melindungi data Anda.',
      highlights: ['AES-256 Encryption', 'Two-Factor Auth', 'SOC 2 Compliant', 'GDPR Ready'],
    },
    {
      id: 'performance',
      category: 'performance',
      icon: Zap,
      title: 'Performa Ultra Cepat',
      description: 'Infrastruktur global dengan latency <50ms dan uptime 99.99% guaranteed.',
      highlights: ['Global CDN', '<50ms Latency', '99.99% Uptime', 'Auto Scaling'],
    },
    {
      id: 'analytics',
      category: 'analytics',
      icon: BarChart3,
      title: 'Analytics Real-time',
      description: 'Dashboard analytics powerful dengan insights bisnis yang actionable.',
      highlights: ['Real-time Data', 'Custom Reports', 'BI Integration', 'AI Insights'],
    },
    {
      id: 'integrations',
      category: 'performance',
      icon: Plug,
      title: '500+ Integrasi',
      description: 'Terhubung dengan tools favorit Anda seperti Slack, Discord, WhatsApp, dan lainnya.',
      highlights: ['Slack & Discord', 'WhatsApp API', 'Google Workspace', 'Custom Webhooks'],
    },
    {
      id: 'support',
      category: 'security',
      icon: Headphones,
      title: 'Support 24/7 Dedicated',
      description: 'Tim support profesional siap membantu kapan saja dengan response time <1 jam.',
      highlights: ['24/7 Available', '<1h Response', 'Dedicated Manager', 'Multi-channel'],
    },
    {
      id: 'ai',
      category: 'analytics',
      icon: Sparkles,
      title: 'AI-Powered Automation',
      description: 'Otomatisasi workflow dengan kecerdasan buatan untuk efisiensi maksimal.',
      highlights: ['Smart Automation', 'Predictive Analytics', 'Natural Language', 'Auto Insights'],
    },
    {
      id: 'collaboration',
      category: 'performance',
      icon: Users,
      title: 'Kolaborasi Tim',
      description: 'Fitur kolaborasi real-time untuk tim dengan role-based access control.',
      highlights: ['Real-time Sync', 'Role-based Access', 'Comments & Mentions', 'Version History'],
    },
    {
      id: 'cloud',
      category: 'security',
      icon: Cloud,
      title: 'Cloud Infrastructure',
      description: 'Infrastruktur cloud modern dengan backup otomatis dan disaster recovery.',
      highlights: ['Auto Backup', 'Disaster Recovery', 'Multi-region', 'Hybrid Cloud'],
    },
    {
      id: 'api',
      category: 'performance',
      icon: Cpu,
      title: 'Developer-Friendly API',
      description: 'RESTful & GraphQL API dengan dokumentasi lengkap dan SDK multi-bahasa.',
      highlights: ['REST & GraphQL', 'SDKs Available', 'Webhooks', 'Rate Limiting'],
    },
  ];

  const filteredFeatures = activeTab === 'all'
    ? features
    : features.filter((f) => f.category === activeTab);

  const stats = [
    { label: 'Active Users', value: '50K+', icon: Users },
    { label: 'Uptime SLA', value: '99.99%', icon: TrendingUp },
    { label: 'Countries', value: '45+', icon: Globe },
    { label: 'Integrations', value: '500+', icon: Plug },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Fitur Unggulan untuk
            <br />
            Bisnis Modern Anda
          </h1>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-10 text-lg">
            Dibangun dengan teknologi terdepan untuk memberikan performa, keamanan,
            dan skalabilitas tingkat enterprise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg">Coba Gratis 14 Hari <ArrowRight className="w-5 h-5 ml-2" /></Button>
            <Button variant="outline" size="lg">Lihat Demo</Button>
          </div>
        </div>
      </section>

      <section className="py-12 border-y border-zinc-800/60 bg-zinc-900/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <stat.icon className="w-8 h-8 text-[#00d4aa] mx-auto mb-3" />
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Semua yang Anda Butuhkan</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Jelajahi fitur lengkap yang dirancang untuk mendukung setiap aspek bisnis Anda
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-1 p-1.5 bg-zinc-900 border border-zinc-800 rounded-full">
              {(['all', 'security', 'performance', 'analytics'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                    activeTab === tab ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'Semua' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredFeatures.map((feature) => (
              <Card
                key={feature.id}
                variant="glass"
                className="p-6 hover:border-[#00d4aa]/30 transition-all duration-300 group"
              >
                <feature.icon className="w-10 h-10 text-[#00d4aa] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-400 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800/60 bg-zinc-900/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="accent" className="mb-4">🏢 Enterprise Grade</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Dibangun untuk Skala Enterprise
              </h2>
              <p className="text-zinc-400 mb-6">
                Infrastruktur kami dirancang untuk menangani jutaan request per detik dengan
                keandalan tingkat bank. Cocok untuk startup hingga korporasi besar.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Multi-region deployment dengan failover otomatis',
                  'Dedicated infrastructure untuk plan Enterprise',
                  'Custom SLA hingga 99.999% uptime',
                  'On-premise deployment option',
                  'Compliance: SOC 2, ISO 27001, GDPR, HIPAA',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-300">
                    <div className="w-5 h-5 rounded-full bg-[#00d4aa]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#00d4aa]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg">
                Hubungi Sales <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/20 to-transparent blur-3xl" />
              <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-zinc-500 ml-2">System Status</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'API Gateway', status: 'Operational', color: 'green' },
                    { name: 'Database Cluster', status: 'Operational', color: 'green' },
                    { name: 'CDN Network', status: 'Operational', color: 'green' },
                    { name: 'Auth Service', status: 'Operational', color: 'green' },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-zinc-950/50 rounded-lg">
                      <span className="text-sm text-zinc-300">{s.name}</span>
                      <Badge variant="success">{s.status}</Badge>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-[#00d4aa]/10 border border-[#00d4aa]/20 rounded-lg">
                  <p className="text-xs text-[#00d4aa]">
                    ✓ Uptime 99.99% • Last incident: 127 days ago
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-zinc-800/60">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-[#00d4aa]/10 via-cyan-500/5 to-blue-500/10 border border-[#00d4aa]/20 rounded-2xl p-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Siap Merasakan Fitur Lengkap?</h2>
            <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-lg">
              Mulai gratis 14 hari. Tidak perlu kartu kredit. Upgrade kapan saja.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8">Mulai Gratis <ArrowRight className="w-5 h-5 ml-2" /></Button>
              <Button variant="outline" size="lg" className="px-8">Jadwalkan Demo</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}