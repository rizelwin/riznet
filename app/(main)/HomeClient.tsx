// app/(main)/page.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import SmartLink from '@/components/SmartLink';
import { useState, useEffect, Suspense } from 'react';
import { 
  Code2, Shield, Cloud, Database, Smartphone, Brain, 
  Server, Zap, Palette, Cpu, ChevronRight, Star,
  Globe, Award, Users, MessageCircle, ExternalLink,
  Laptop, Monitor, Radio, HardDrive, Wrench, Target,
  Eye, Heart, Lightbulb, TrendingUp, CheckCircle2,
  Clock, Calendar, ArrowUpRight, MapPin, Phone, Mail,
  Quote, BadgeCheck, AlertCircle
} from 'lucide-react';
import { reviewActions } from '@/lib/api/reviews';
import type { Review } from '@/lib/api/reviews';
import AdUnit from '@/components/ads/AdUnit';

interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  tags?: string[];
  thumbnail?: string;
  readingTime?: number;
  author?: string;
  category?: string;
  badge?: string;
}

interface HomeClientProps {
  topArticles: Article[];
  latestNews: Article[];
}

const bilingualContent = {
  en: {
    vision: 'To become the leading technology company in Southeast Asia that delivers international-class electronics repair and web development solutions with global quality standards.',
    mission: [
      'Provide professional electronics repair services with ATEI-certified technicians and industrial-grade equipment',
      'Develop enterprise-grade web solutions using modern technologies like Next.js, React, and Supabase',
      'Deliver the best customer experience with full transparency, 30-day warranty, and 24/7 support',
      'Promote sustainable technology adoption through environmentally friendly and ethical repair practices',
      'Build Indonesia\'s developer ecosystem through high-quality educational content and global community'
    ],
    values: [
      { icon: Shield, title: 'Integrity', desc: 'Full transparency in every service and communication' },
      { icon: Award, title: 'Excellence', desc: 'Highest quality standards with professional certification' },
      { icon: Heart, title: 'Customer-First', desc: 'Customer satisfaction is our top priority' },
      { icon: Lightbulb, title: 'Innovation', desc: 'Continuously innovating with the latest technology' }
    ],
    sectionTitles: {
      vision: 'Our Vision',
      mission: 'Our Mission',
      services: 'Our Services',
      testimonials: 'What Our Clients Say',
      articles: 'Latest Articles & News',
      cta: 'Ready to Get Started?'
    }
  },
  id: {
    vision: 'Menjadi perusahaan teknologi terdepan di Asia Tenggara yang menghadirkan solusi perbaikan elektronik dan web development berkelas internasional dengan standar kualitas global.',
    mission: [
      'Menyediakan layanan perbaikan elektronik profesional dengan teknisi bersertifikasi ATEI dan peralatan industri-grade',
      'Mengembangkan solusi web enterprise-grade menggunakan teknologi modern seperti Next.js, React, dan Supabase',
      'Memberikan pengalaman pelanggan terbaik dengan transparansi penuh, garansi 30 hari, dan support 24/7',
      'Mendorong adopsi teknologi berkelanjutan melalui praktik repair yang ramah lingkungan dan etis',
      'Membangun ekosistem developer Indonesia melalui konten edukasi berkualitas tinggi dan komunitas global'
    ],
    values: [
      { icon: Shield, title: 'Integritas', desc: 'Transparansi penuh dalam setiap layanan dan komunikasi' },
      { icon: Award, title: 'Keunggulan', desc: 'Standar kualitas tertinggi dengan sertifikasi profesional' },
      { icon: Heart, title: 'Pelanggan Utama', desc: 'Kepuasan pelanggan adalah prioritas utama kami' },
      { icon: Lightbulb, title: 'Inovasi', desc: 'Terus berinovasi dengan teknologi terkini' }
    ],
    sectionTitles: {
      vision: 'Visi Kami',
      mission: 'Misi Kami',
      services: 'Layanan Kami',
      testimonials: 'Apa Kata Klien Kami',
      articles: 'Artikel & Berita Terbaru',
      cta: 'Siap untuk Memulai?'
    }
  }
};

const localServices = [
  {
    icon: Smartphone,
    title: 'Service HP & Smartphone',
    description: 'Perbaikan profesional untuk semua merek smartphone dengan sparepart OEM asli dan garansi 30 hari.',
    devices: ['iPhone', 'Samsung', 'Xiaomi', 'OPPO', 'Vivo', 'Realme', 'Huawei'],
    features: ['Ganti LCD & Touchscreen', 'Ganti Baterai', 'Perbaikan IC Power', 'Unlock & Flashing'],
    price: 'Mulai Rp 150.000',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Laptop,
    title: 'Service Laptop',
    description: 'Diagnosa dan perbaikan laptop semua merek dengan teknisi berpengalaman dan peralatan ESD-safe.',
    devices: ['ASUS', 'Lenovo', 'Dell', 'HP', 'Acer', 'MacBook', 'MSI'],
    features: ['Ganti Keyboard', 'Upgrade SSD/RAM', 'Perbaikan Motherboard', 'Thermal Paste Replacement'],
    price: 'Mulai Rp 200.000',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Monitor,
    title: 'Service PC & Desktop',
    description: 'Rakit PC custom, upgrade hardware, dan perbaikan komputer desktop untuk gaming dan workstation.',
    devices: ['Custom PC Build', 'Gaming PC', 'Workstation', 'All-in-One PC'],
    features: ['Rakit PC Custom', 'Upgrade GPU/CPU', 'Install OS & Driver', 'Data Recovery'],
    price: 'Mulai Rp 100.000',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    icon: Radio,
    title: 'Service Amplifier & Audio',
    description: 'Perbaikan amplifier, mixer audio, speaker aktif, dan peralatan sound system profesional.',
    devices: ['Amplifier', 'Mixer Audio', 'Speaker Aktif', 'Power Amplifier'],
    features: ['Ganti Transistor', 'Perbaikan Power Supply', 'Ganti Potensio', 'Rewiring & Cleaning'],
    price: 'Mulai Rp 150.000',
    color: 'from-orange-500 to-red-500'
  },
  {
    icon: HardDrive,
    title: 'Data Recovery',
    description: 'Pemulihan data dari hardisk rusak, SSD corrupt, memory card, dan flash drive dengan tingkat keberhasilan tinggi.',
    devices: ['HDD', 'SSD', 'Memory Card', 'USB Flash Drive'],
    features: ['Logical Recovery', 'Physical Recovery', 'RAID Recovery', 'Encrypted Data'],
    price: 'Mulai Rp 300.000',
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Pembuatan website profesional dan aplikasi web enterprise dengan teknologi modern dan scalable.',
    devices: ['Company Profile', 'E-Commerce', 'Web App', 'Landing Page'],
    features: ['Next.js & React', 'Supabase Backend', 'SEO Optimization', 'Mobile Responsive'],
    price: 'Mulai Rp 500.000',
    color: 'from-violet-500 to-purple-500'
  }
];

const internationalTestimonials = [
  {
    name: 'lolot',
    role: 'gabut person',
    company: 'not a company',
    location: 'idk',
    rating: 5,
    text: 'josjis',
    color: 'from-blue-500 to-cyan-500'
  },
];

const stats = [
  { icon: Users, value: '1,200+', label: 'Devices Repaired' },
  { icon: Globe, value: '45+', label: 'Countries Served' },
  { icon: Code2, value: '1,500+', label: 'Articles Published' },
  { icon: Award, value: '4.9/5', label: 'Customer Rating' }
];

export default function HomeClient({ topArticles, latestNews }: HomeClientProps) {
  const [language, setLanguage] = useState<'en' | 'id'>('id');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviewError, setReviewError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);
        setReviewError(null);
        
        console.log('Fetching reviews...');
        const result = await reviewActions.getPublicReviews({ limit: 6, sort: 'newest' });
        
        console.log('Review Result:', result);

        if (result && result.data && Array.isArray(result.data) && result.data.length > 0) {
          const sortedReviews = result.data
            .sort((a: Review, b: Review) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, 6);
          setReviews(sortedReviews);
        } else {
          console.warn('No reviews found in DB, using fallback data.');
          setReviews([]); 
        }
      } catch (error: any) {
        console.error('Error fetching reviews:', error);
        setReviewError(error.message || 'Failed to load reviews');
        setReviews([]);
      } finally {
        setLoadingReviews(false);
      }
    };
    
    fetchReviews();
  }, []);

  const t = bilingualContent[language];

  return (
    <main className="min-h-screen bg-background text-foreground pb-20">
      
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <div className="relative inline-block">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl shadow-blue-500/30 mx-auto">
                  <Image src="/assets/logo.webp" alt="Rizelwinhaner" fill className="object-cover" sizes="160px" priority />
                </div>
              </div>
            </motion.div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6">
              <Shield className="w-4 h-4 text-emerald-400"/>
              <span> 30-Day Warranty </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Enterprise-Grade{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                Electronics Repair
              </span>{' '}
              & Web Solutions
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Precision diagnostics and repair for smartphones, laptops, amplifiers, and PCs. Backed by genuine OEM parts, transparent pricing, and industry-leading security protocols.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href="/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-3 group"
              >
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 bg-white">
                  <Image src="/profiles.webp" alt="Rizelwinhaner - ATEI Certified Technician" fill className="object-cover" sizes="48px" priority />
                </div>
                <span>Book a Repair</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
              </Link>
              
              <Link 
                href="/artikel"
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 transition-all flex items-center justify-center gap-2 group"
              >
                Read Tech Guides
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              <button onClick={() => setLanguage('id')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${language === 'id' ? 'bg-white/20 text-white' : 'text-slate-400 hover:text-white'}`}>Indonesia</button>
              <button onClick={() => setLanguage('en')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${language === 'en' ? 'bg-white/20 text-white' : 'text-slate-400 hover:text-white'}`}>English</button>
            </div>
          </motion.div>

          <motion.div 
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                <stat.icon className="w-6 h-6 text-blue-400 mx-auto mb-2"/>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="w-full bg-zinc-50 dark:bg-zinc-900/20 border-y border-zinc-200 dark:border-zinc-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center overflow-hidden">
          <Suspense fallback={<div className="h-24 w-full max-w-[728px] bg-muted animate-pulse rounded-lg" />}>
            <AdUnit type="BANNER_728x90" className="w-full max-w-[728px]" />
          </Suspense>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.section className="py-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Vision & Mission</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <motion.div className="relative p-8 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <Eye className="w-12 h-12 text-blue-500 mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-4">{t.sectionTitles.vision}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{t.vision}</p>
              </div>
            </motion.div>

            <motion.div className="relative p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
              <div className="relative">
                <TrendingUp className="w-12 h-12 text-emerald-500 mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-4">{t.sectionTitles.mission}</h3>
                <ul className="space-y-3">
                  {t.mission.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5"/>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.values.map((value, i) => (
              <motion.div key={i} className="p-6 rounded-xl bg-card border border-border hover:border-blue-500/50 transition-all" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <value.icon className="w-10 h-10 text-blue-500 mb-3" />
                <h4 className="text-lg font-bold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className="py-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{t.sectionTitles.services}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Comprehensive electronics repair and web development solutions for individuals and businesses</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localServices.map((service, i) => (
              <motion.div key={i} className="group relative p-6 rounded-2xl bg-card border border-border hover:border-blue-500/50 hover:shadow-xl transition-all overflow-hidden" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                <div className="relative">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <service.icon className="w-7 h-7 text-white"/>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Supported Devices</div>
                    <div className="flex flex-wrap gap-1">
                      {service.devices.slice(0, 4).map((device, j) => (
                        <span key={j} className="text-xs px-2 py-1 rounded bg-muted/50 text-foreground">{device}</span>
                      ))}
                      {service.devices.length > 4 && <span className="text-xs px-2 py-1 rounded bg-muted/50 text-foreground">+{service.devices.length - 4} more</span>}
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Key Features</div>
                    <ul className="space-y-1">
                      {service.features.slice(0, 3).map((feature, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0"/>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="text-sm font-bold text-foreground">{service.price}</span>
                    <Link href="https://wa.me/6282257660240" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors">
                      Book Now <ChevronRight className="w-4 h-4"/>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <div className="my-12 p-4 bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <Suspense fallback={<div className="h-64 w-full bg-muted animate-pulse rounded-xl"/>}>
            <AdUnit type="NATIVE_BANNER" className="w-full" />
          </Suspense>
        </div>

        <motion.section className="py-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Ulasan Pelanggan Lokal</h2>
            <p className="text-lg text-muted-foreground">Feedback langsung dari pelanggan service HP, laptop, dan elektronik</p>
          </div>

          {loadingReviews ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-6 rounded-2xl bg-card border border-border animate-pulse">
                  <div className="flex gap-1 mb-4">{[...Array(5)].map((_, j) => <div key={j} className="w-5 h-5 bg-muted rounded"></div>)}</div>
                  <div className="h-20 bg-muted rounded mb-4"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-muted"></div>
                    <div className="flex-1"><div className="h-4 bg-muted rounded mb-2"></div><div className="h-3 bg-muted rounded w-2/3"></div></div>
                  </div>
                </div>
              ))}
            </div>
          ) : reviewError ? (
             <div className="text-center py-12 border border-dashed border-red-200 dark:border-red-900/50 rounded-2xl bg-red-50/50 dark:bg-red-900/10">
              <AlertCircle size={48} className="mx-auto mb-4 text-red-500"/>
              <p className="text-foreground font-semibold text-lg">Gagal memuat ulasan</p>
              <p className="text-muted-foreground text-sm mt-2">{reviewError}</p>
            </div>
          ) : reviews.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {internationalTestimonials.slice(0, 3).map((testimonial, i) => (
                 <motion.div key={i} className="group relative p-6 rounded-2xl bg-card border border-border hover:border-blue-500/50 hover:shadow-xl transition-all" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                   <div className="flex gap-1 mb-4">
                     {[...Array(testimonial.rating)].map((_, j) => <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                   </div>
                   <p className="text-foreground leading-relaxed mb-6">"{testimonial.text}"</p>
                   <div className="flex items-center gap-4">
                     <div className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-lg shadow-lg overflow-hidden`}>
                     </div>
                     <div className="flex-1 min-w-0">
                       <div className="font-bold text-foreground truncate">{testimonial.name}</div>
                       <div className="text-sm text-muted-foreground truncate">{testimonial.role}</div>
                       <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                         <MapPin className="w-3 h-3"/>
                         <span className="truncate">{testimonial.location}</span>
                       </div>
                     </div>
                   </div>
                   <div className="absolute top-4 right-4 text-6xl text-muted-foreground/10 font-serif">"</div>
                 </motion.div>
               ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review, i) => (
                <motion.div key={review.id} className="group relative p-6 rounded-2xl bg-card border border-border hover:border-emerald-500/50 hover:shadow-xl transition-all" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className={`w-5 h-5 ${j < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}`} />)}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6 line-clamp-4">"{review.comment}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {(review.user_name || 'P').charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground truncate">{review.user_name || 'Pelanggan'}</span>
                        {review.is_verified && <BadgeCheck className="w-4 h-4 text-emerald-500 flex-shrink-0"/>}
                      </div>
                      {review.device_type && <div className="text-sm text-muted-foreground">{review.device_type}</div>}
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3"/>
                        {new Date(review.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 text-6xl text-muted-foreground/10 font-serif">"</div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link href="/reviews" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 font-medium transition-all border border-emerald-500/20">
              Lihat Semua Ulasan <ArrowUpRight className="w-4 h-4"/>
            </Link>
          </div>
        </motion.section>

        <motion.section className="py-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Trusted by Developers Worldwide</h2>
            <p className="text-lg text-muted-foreground">International clients from 45+ countries trust our web development expertise</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internationalTestimonials.map((testimonial, i) => (
              <motion.div key={i} className="group relative p-6 rounded-2xl bg-card border border-border hover:border-blue-500/50 hover:shadow-xl transition-all" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-foreground leading-relaxed mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-lg shadow-lg overflow-hidden`}>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-foreground truncate">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground truncate">{testimonial.role}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3"/>
                      <span className="truncate">{testimonial.location}</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 text-6xl text-muted-foreground/10 font-serif">"</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <div className="my-12 p-4 bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex justify-center overflow-hidden">
          <Suspense fallback={<div className="h-64 w-full max-w-[300px] bg-muted animate-pulse rounded-xl"/>}>
            <AdUnit type="BANNER_300x250" className="w-full max-w-[300px] mx-auto"/>
          </Suspense>
        </div>

        <motion.section className="py-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-10 md:p-16 text-center text-white shadow-2xl">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.sectionTitles.cta}</h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">Contact us today for free diagnostics and consultation. Our ATEI-certified technicians are ready to help.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                
                <SmartLink 
                  href="https://wa.me/6282257660240?text=Halo%20Riz.Net%2C%20saya%20butuh%20bantuan"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-3 text-lg"
                >
                  <Image src="/icons/whatsapp.svg" alt="WhatsApp" width={24} height={24}/>
                  Chat on WhatsApp
                </SmartLink>

                <Link href="/artikel" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 transition-all flex items-center justify-center gap-2">
                  Read Our Articles <ArrowUpRight className="w-5 h-5"/>
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="my-12 flex justify-center overflow-hidden">
          <Suspense fallback={<div className="h-24 w-full max-w-[728px] bg-muted animate-pulse rounded-lg" />}>
            <AdUnit type="BANNER_728x90" className="w-full max-w-[728px]" />
          </Suspense>
        </div>

        {topArticles.length > 0 && (
          <motion.section className="py-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{t.sectionTitles.articles}</h2>
                <p className="text-lg text-muted-foreground">Most popular technical guides and tutorials</p>
              </div>
              <Link href="/artikel" className="hidden md:flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium">
                View All <ChevronRight className="w-5 h-5"/>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {topArticles.map((article, i) => (
                <motion.article key={article.slug} className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-blue-500/50 hover:shadow-xl transition-all" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Link href={`/${article.slug}`} className="block">
                    <div className="relative h-56 overflow-hidden bg-muted">
                      <Image src={article.thumbnail || `/og/${article.slug}.webp`} alt={article.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" priority={i < 2}/>
                      {article.badge && <span className="absolute top-4 left-4 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">{article.badge}</span>}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                        {article.tags?.slice(0, 2).map(tag => <span key={tag} className="px-2 py-1 bg-blue-500/10 text-blue-500 rounded font-medium">#{tag}</span>)}
                        {article.readingTime && <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readingTime} min read</span>}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2 group-hover:text-blue-500 transition-colors">{article.title}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{article.excerpt}</p>
                    </div>
                  </Link>
                </motion.article>
              ))}
              
              {topArticles.length >= 2 && (
                <div className="col-span-1 md:col-span-2">
                  <Suspense fallback={<div className="h-48 w-full bg-muted animate-pulse rounded-2xl"/>}>
                  </Suspense>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}