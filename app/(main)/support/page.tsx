'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import {
  Search, MessageSquare, Book, Users,
  ArrowRight, CheckCircle2, Clock, ExternalLink,
  FileText, HelpCircle, TrendingUp, Zap, Shield, Award,
  Headphones, Video, Star, Sparkles, Globe, Lock, Server, 
  Database, Activity, Wifi, BarChart3, Code2, Terminal,
  PlayCircle, Download, BookOpen, Settings, Bug, Rocket, 
  Target, Heart, Eye, ChevronRight, Mail
} from 'lucide-react';

const ADSTERRA_LINK = 'https://www.profitableratecpmnetwork.com/sqqgssdf?key=6b8870f07f0bfe2f8799e51207c44eaf';
const getAdsterraLink = (url: string) => `${ADSTERRA_LINK}&redirect=${encodeURIComponent(url)}`;

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const GmailIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73l-5.85 4.548a.825.825 0 01-1.388 0L5.45 11.73v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.45 4.646l1.949 1.518 3.91 3.046a.824.824 0 001.382 0l3.91-3.046 1.949-1.518 1.523-1.153C21.691 2.279 24 3.434 24 5.457z"/>
  </svg>
);

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const helpCategories = [
    {
      icon: Book,
      title: 'Dokumentasi',
      description: 'Panduan lengkap penggunaan fitur dan API',
      count: '250+ artikel',
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
      link: '/docs',
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: HelpCircle,
      title: 'FAQ',
      description: 'Jawaban untuk pertanyaan yang sering diajukan',
      count: '100+ FAQ',
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
      link: '/faq',
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Bergabung dengan komunitas pengguna Riz.Net',
      count: '10K+ members',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      link: '/community',
      gradient: 'from-emerald-500/20 to-teal-500/20',
    },
    {
      icon: FileText,
      title: 'Tutorials',
      description: 'Video dan tutorial step-by-step',
      count: '80+ tutorials',
      color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
      link: '/tutorials',
      gradient: 'from-orange-500/20 to-red-500/20',
    },
    {
      icon: Code2,
      title: 'API Reference',
      description: 'Dokumentasi lengkap untuk developer',
      count: '50+ endpoints',
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      link: '/docs/api',
      gradient: 'from-cyan-500/20 to-blue-500/20',
    },
    {
      icon: Bug,
      title: 'Troubleshooting',
      description: 'Solusi untuk masalah umum',
      count: '150+ solusi',
      color: 'text-red-400 bg-red-500/10 border-red-500/20',
      link: '/troubleshooting',
      gradient: 'from-red-500/20 to-pink-500/20',
    },
  ];

  const contactMethods = [
    {
      icon: MessageSquare,
      title: 'AI Live Chat',
      description: 'Chat langsung dengan asisten AI kami',
      detail: 'Response time: < 5 detik',
      action: 'Mulai Chat',
      available: '24/7',
      color: 'from-indigo-500 to-purple-500',
      badge: 'Tercepat',
      popular: true,
      href: '/help',
    },
    {
      icon: WhatsAppIcon,
      title: 'WhatsApp',
      description: 'Hubungi tim support manusia',
      detail: '+62 822-5766-0240',
      action: 'Chat WhatsApp',
      available: '24/7',
      color: 'from-[#25D366] to-[#128C7E]',
      badge: 'Populer',
      popular: true,
      href: getAdsterraLink('https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%20need%20support'),
    },
    {
      icon: GmailIcon,
      title: 'Email Support',
      description: 'Kirim email untuk pertanyaan detail',
      detail: 'rizelwinhaner@gmail.com',
      action: 'Kirim Email',
      available: '24/7',
      color: 'from-red-500 to-orange-500',
      badge: 'Detail',
      popular: false,
      href: getAdsterraLink('mailto:rizelwinhaner@gmail.com'),
    },
    {
      icon: Video,
      title: 'Video Call',
      description: 'Konsultasi langsung via video call',
      detail: 'Jadwalkan sesi 30 menit',
      action: 'Book Session',
      available: 'Sen-Jum, 10:00-17:00',
      color: 'from-pink-500 to-rose-500',
      badge: 'Premium',
      popular: false,
      href: '/contact',
    },
  ];

  const popularArticles = [
    { title: 'Cara reset password akun', views: '12.5K', category: 'Account', icon: Lock },
    { title: 'Panduan upgrade ke plan Pro', views: '9.8K', category: 'Billing', icon: Rocket },
    { title: 'Setup integrasi WhatsApp', views: '8.2K', category: 'Integration', icon: MessageSquare },
    { title: 'Cara export data analytics', views: '7.1K', category: 'Analytics', icon: BarChart3 },
    { title: 'Troubleshooting API errors', views: '6.5K', category: 'Developer', icon: Terminal },
    { title: 'Mengatur role-based access', views: '5.9K', category: 'Security', icon: Shield },
  ];

  const systemStatus = [
    { name: 'API Gateway', status: 'operational', uptime: '99.99%', icon: Server },
    { name: 'Web Application', status: 'operational', uptime: '99.98%', icon: Globe },
    { name: 'Database', status: 'operational', uptime: '100%', icon: Database },
    { name: 'CDN', status: 'operational', uptime: '99.99%', icon: Wifi },
    { name: 'Email Service', status: 'operational', uptime: '99.95%', icon: Mail },
    { name: 'WhatsApp Integration', status: 'operational', uptime: '99.97%', icon: MessageSquare },
  ];

  const quickActions = [
    { icon: Download, label: 'Download App', link: '/downloads' },
    { icon: Settings, label: 'Account Settings', link: '/settings' },
    { icon: BookOpen, label: 'Read Docs', link: '/docs' },
    { icon: PlayCircle, label: 'Watch Tutorials', link: '/tutorials' },
  ];

  const stats = [
    { label: 'Response Time', value: '< 5 min', icon: Zap, color: 'text-yellow-400' },
    { label: 'Resolution Rate', value: '98.5%', icon: Target, color: 'text-emerald-400' },
    { label: 'Customer Satisfaction', value: '4.9/5', icon: Star, color: 'text-blue-400' },
    { label: 'Support Available', value: '24/7', icon: Heart, color: 'text-red-400' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-purple-600/10 rounded-full blur-[120px] opacity-50" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>
      
      <main className="relative z-10">
        <section className="relative pt-24 pb-20 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">

              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-tight tracking-tight">
                Bagaimana kami bisa <br /> membantu Anda?
              </h1>
              
              <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                Temukan jawaban, hubungi tim support, atau jelajahi dokumentasi lengkap kami. 
                Kami siap membantu kapan saja.
              </p>

              <div className="max-w-3xl mx-auto relative mb-8 group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                <div className="relative bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-xl group-focus-within:border-blue-500/50 transition-colors">
                  <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari artikel, tutorial, atau FAQ..."
                    className="w-full pl-16 pr-40 py-5 bg-transparent text-white placeholder-zinc-500 focus:outline-none text-lg"
                  />
                  <Button className="absolute right-3 top-1/2 -translate-y-1/2 px-6 bg-white text-black hover:bg-zinc-200 border-0">
                    <Search className="w-4 h-4 mr-2" />
                    Cari
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
                <span className="text-sm text-zinc-500 font-medium">Populer:</span>
                {['Reset password', 'Upgrade plan', 'API docs', 'WhatsApp integration'].map((tag) => (
                  <button 
                    key={tag} 
                    className="px-4 py-1.5 text-sm text-zinc-400 bg-white/5 border border-white/5 hover:text-white hover:border-white/20 hover:bg-white/10 rounded-full transition-all duration-300"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                {stats.map((stat, idx) => (
                  <div key={idx} className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-5 backdrop-blur-sm hover:border-zinc-700 transition-colors">
                    <stat.icon className={`w-6 h-6 ${stat.color} mb-3 mx-auto`} />
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-6 border-y border-zinc-800/60 bg-zinc-900/30 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {quickActions.map((action, idx) => (
                <Link key={idx} href={action.link}>
                  <Button variant="outline" size="sm" className="gap-2 px-5 bg-transparent border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white hover:border-zinc-700">
                    <action.icon className="w-4 h-4" />
                    {action.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Jelajahi Sumber Daya</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                Temukan panduan, tutorial, dan dokumentasi lengkap untuk membantu Anda
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {helpCategories.map((cat, idx) => (
                <Link key={idx} href={cat.link}>
                  <Card variant="glass" className="p-6 border-zinc-800/50 hover:border-zinc-700 transition-all duration-300 group cursor-pointer h-full relative overflow-hidden bg-zinc-900/40">
                    <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    <div className="relative z-10">
                      <div className={`w-14 h-14 rounded-xl ${cat.color} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                        <cat.icon className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">{cat.title}</h3>
                      <p className="text-sm text-zinc-400 mb-6 leading-relaxed">{cat.description}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <p className="text-sm text-zinc-300 font-medium">{cat.count}</p>
                        <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-zinc-800/60 bg-zinc-900/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="accent" className="mb-4 px-4 py-1.5 bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Headphones className="w-4 h-4 mr-2" />
                Hubungi Kami
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Pilih Channel Komunikasi</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                Tim support kami siap membantu Anda melalui berbagai channel
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {contactMethods.map((method, idx) => (
                <Link key={idx} href={method.href} className="block h-full">
                  <Card variant="glass" className="p-6 h-full border-zinc-800/50 hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group bg-zinc-900/40">
                    {method.popular && (
                      <div className="absolute top-4 right-4">
                        <Badge className="text-xs bg-white/10 text-white border-white/10">
                          <Star className="w-3 h-3 mr-1 text-yellow-400 fill-yellow-400" />
                          {method.badge}
                        </Badge>
                      </div>
                    )}
                    
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-5 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300`}>
                      {typeof method.icon === 'function' && method.icon.name === 'WhatsAppIcon' ? (
                        <WhatsAppIcon className="w-7 h-7 text-white" />
                      ) : typeof method.icon === 'function' && method.icon.name === 'GmailIcon' ? (
                        <GmailIcon className="w-7 h-7 text-white" />
                      ) : (
                        <method.icon className="w-7 h-7 text-white" />
                      )}
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mb-2">{method.title}</h3>
                    <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{method.description}</p>
                    
                    <div className="space-y-3 mb-6">
                      <p className="text-sm font-mono text-zinc-300 bg-zinc-950/50 p-2 rounded border border-zinc-800/50">{method.detail}</p>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-zinc-500" />
                        <span className="text-xs text-zinc-500">{method.available}</span>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700" size="sm">
                      {method.action}
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-zinc-800/60">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div>
                <Badge variant="accent" className="mb-3 px-3 py-1 bg-purple-500/10 text-purple-400 border-purple-500/20">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Trending
                </Badge>
                <h2 className="text-3xl font-bold mb-2 text-white">Artikel Populer</h2>
                <p className="text-zinc-400">Artikel yang paling banyak dibaca minggu ini</p>
              </div>
              <Button variant="outline" size="sm" className="border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white">
                Lihat Semua 
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularArticles.map((article, idx) => (
                <Link key={idx} href="#" className="group">
                  <Card variant="glass" className="p-5 border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900/60 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className="text-xs bg-zinc-800 text-zinc-300 border-zinc-700">{article.category}</Badge>
                          <div className="flex items-center gap-1 text-xs text-zinc-500">
                            <Eye className="w-3 h-3" />
                            <span>{article.views} views</span>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <article.icon className="w-5 h-5 text-zinc-500 mt-0.5 flex-shrink-0 group-hover:text-blue-400 transition-colors" />
                          <h3 className="font-semibold text-zinc-200 group-hover:text-white transition-colors leading-snug">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-zinc-700 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-zinc-800/60 bg-zinc-900/20">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
              <Badge variant="success" className="mb-4 px-4 py-1.5 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                <Activity className="w-4 h-4 mr-2" />
                System Status
              </Badge>
              <h2 className="text-3xl font-bold mb-4 text-white">Status Sistem Real-time</h2>
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                <div className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <span className="text-emerald-400 font-semibold text-sm">All Systems Operational</span>
              </div>
            </div>
            
            <Card variant="glass" className="overflow-hidden border-zinc-800/50 bg-zinc-900/40">
              <div className="divide-y divide-zinc-800/50">
                {systemStatus.map((service, idx) => (
                  <div key={idx} className="flex items-center justify-between p-5 hover:bg-zinc-800/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center">
                        <service.icon className="w-5 h-5 text-zinc-400" />
                      </div>
                      <div>
                        <span className="font-medium text-zinc-200 block text-sm">{service.name}</span>
                        <span className="text-xs text-zinc-500">Last checked: just now</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <span className="text-sm font-mono text-zinc-300 block">{service.uptime}</span>
                        <span className="text-xs text-zinc-500">uptime</span>
                      </div>
                      <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs font-medium">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Operational
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5 border-t border-zinc-800/50 bg-zinc-950/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-zinc-500" />
                  <span className="text-sm text-zinc-400">Last updated: 2 menit yang lalu</span>
                </div>
                <Button variant="outline" size="sm" className="border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white">
                  Status Page 
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </Card>
          </div>
        </section>

        <section className="py-24 border-t border-zinc-800/60">
          <div className="container mx-auto px-4">
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent rounded-3xl blur-2xl opacity-50" />
              
              <div className="relative bg-zinc-900/80 border border-zinc-800 rounded-3xl p-8 md:p-12 text-center overflow-hidden backdrop-blur-xl">
                <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
                
                <div className="relative z-10">
                  
                  <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">
                    Tim Support Kami Siap Membantu
                  </h2>
                  
                  <p className="text-zinc-400 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                    Jangan ragu untuk menghubungi kami. Kami berkomitmen memberikan solusi terbaik 
                    dengan response time tercepat dan kepuasan pelanggan tertinggi.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href={getAdsterraLink('https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%20need%20support')}>
                      <Button size="lg" className="px-8 bg-[#25D366] hover:bg-[#128C7E] text-white border-0 w-full sm:w-auto">
                        <WhatsAppIcon className="w-5 h-5 mr-2" />
                        Chat WhatsApp
                      </Button>
                    </Link>
                    <Link href="/help">
                      <Button variant="outline" size="lg" className="px-8 border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white w-full sm:w-auto">
                        <MessageSquare className="w-5 h-5 mr-2" />
                        AI Live Chat
                      </Button>
                    </Link>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-zinc-500">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Response &lt; 5 menit</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Support 24/7</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Expert Team</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}