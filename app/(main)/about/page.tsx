import { AdSlot } from "@/components/ad-slot";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Shield,
  Award,
  Clock,
  Users,
  Zap,
  Eye,
  Heart,
  CheckCircle2,
  Building2,
  Target,
  Lightbulb,
  Lock,
  Globe,
  Phone,
  MapPin,
  TrendingUp,
  Wrench,
  Cpu,
  Smartphone,
  Laptop,
  Database,
  Server,
  Calendar,
  Star,
  ArrowRight,
  BadgeCheck,
  FileCheck,
  UserCheck,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  MessageSquare,
  AtSign,
} from "lucide-react";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://riznetofficial.com/";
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

export const metadata: Metadata = {
  title: "About Riz.Net Official — Jakarta's Premier Certified Tech Repair Company",
  description:
    "ATEI-certified technology service provider since 2021. Professional phone, laptop & PC repair in Jakarta with 30-day warranty, transparent pricing, and 24/7 support.",
  keywords: [
    "about Riz.Net",
    "ATEI technician Jakarta",
    "phone repair Jakarta",
    "laptop repair center",
    "Rizelwinhaner",
    "on-site tech service Jakarta",
    "certified electronics repair Indonesia",
  ],
  openGraph: {
    title: "About Us • Riz.Net Official — Certified Tech Repair Company",
    description: "Reliable repair for phones, laptops & PCs by certified technicians. Fast, secure & backed by warranty.",
    url: `${BASE_URL}/about`,
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og/ft1.webp`,
        width: 1200,
        height: 630,
        alt: "Riz.Net Official — Professional Electronics Repair in Jakarta",
      },
    ],
    siteName: "Riz.Net Official",
    locale: "en_US",
  },
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
};

const COMPANY_STATS = [
  { value: "5,000+", label: "Devices Repaired", icon: Smartphone, color: "text-blue-400", bg: "bg-blue-500/10" },
  { value: "4.9/5", label: "Customer Rating", icon: Star, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { value: "5+ Years", label: "Experience", icon: Calendar, color: "text-purple-400", bg: "bg-purple-500/10" },
  { value: "24/7", label: "Support", icon: Clock, color: "text-pink-400", bg: "bg-pink-500/10" },
];

const CORE_VALUES = [
  {
    title: "Fast & Accurate",
    description: "Diagnose issues in under 15 minutes. 90% of repairs completed within 1-2 hours using precision tools.",
    icon: Zap,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Secure & Guaranteed",
    description: "Genuine parts, encrypted data handling, and a 30-day official warranty on every service.",
    icon: ShieldCheck,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Tech Education",
    description: "We teach you how to care for your devices long-term through articles, tips, and personalized guidance.",
    icon: Lightbulb,
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    title: "Honest & Transparent",
    description: "Clear cost estimates before any work begins. No hidden charges, no surprise fees.",
    icon: FileCheck,
    gradient: "from-pink-500 to-rose-500",
  },
];

const SERVICES_OFFERED = [
  { icon: Smartphone, title: "Smartphone Repair", desc: "Screen, battery, motherboard, water damage" },
  { icon: Laptop, title: "Laptop Service", desc: "Hardware repair, OS installation, upgrades" },
  { icon: Cpu, title: "PC & Desktop", desc: "Assembly, troubleshooting, component replacement" },
  { icon: Database, title: "Data Recovery", desc: "Encrypted drive recovery, backup solutions" },
  { icon: Server, title: "Network Setup", desc: "Home & office network configuration" },
  { icon: Wrench, title: "Electronics Repair", desc: "Audio amplifiers, PCB-level diagnostics" },
];

const TIMELINE = [
  { year: "2021", title: "Founded", desc: "Riz.Net launched as a freelance electronics repair service in Jakarta." },
  { year: "2022", title: "ATEI Certification", desc: "Became a certified member of Asosiasi Teknisi Elektronika Indonesia." },
  { year: "2023", title: "Expanded Services", desc: "Added laptop repair, data recovery, and on-site services." },
  { year: "2024", title: "Digital Platform", desc: "Launched Riz.Net Official website with online booking." },
  { year: "2025", title: "AI Integration", desc: "Introduced AI-powered diagnostics and consultation." },
  { year: "2026", title: "Enterprise Solutions", desc: "Expanded to B2B tech support and corporate device management." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[120px] opacity-50 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-purple-600/20 rounded-full blur-[120px] opacity-50 animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[30rem] h-[30rem] bg-emerald-600/10 rounded-full blur-[100px] opacity-30" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        <section className="text-center mb-24 relative">          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Redefining <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Technology Care
            </span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            Jakarta's premier certified technology repair company. We deliver fast, secure, and transparent solutions for smartphones, laptops, and PCs.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-12">
             <a 
               href={getAdsterraLink('https://wa.me/6282257660240')}
               target="_blank"
               rel="noopener noreferrer nofollow"
               className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(37,211,102,0.4)]"
             >
               <WhatsAppIcon className="w-5 h-5" />
               Chat on WhatsApp
               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </a>
             <Link 
               href="/services"
               className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20"
             >
               View Services
             </Link>
          </div>
        </section>

        <section className="mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {COMPANY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${stat.bg} blur-2xl`} />
                  <div className="relative z-10">
                    <Icon className={`w-8 h-8 mb-4 ${stat.color}`} />
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 rounded-3xl bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px] -mr-20 -mt-20 transition-all duration-700 group-hover:bg-blue-500/30" />
              <h2 className="text-3xl font-bold mb-6 text-white relative z-10">Who We Are</h2>
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed relative z-10">
                <p>
                  <strong className="text-white">Riz.Net Official</strong> (CV Rizelwinhaner Teknologi) is your trusted technology partner in Jakarta. Since 2021, we've helped over <span className="text-emerald-400 font-semibold">5,000+ customers</span> across Jakarta and Greater Depok.
                </p>
                <p>
                  We believe technology should be <span className="text-purple-400 font-semibold">reliable, affordable, and transparent</span>. Every service we offer reflects this principle: no hidden fees, official warranties, and support from ATEI-certified technicians.
                </p>
                <div className="pt-4 flex gap-4">
                   <div className="flex items-center gap-2 text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                      <BadgeCheck className="w-4 h-4 text-blue-400" /> ATEI Certified
                   </div>
                   <div className="flex items-center gap-2 text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" /> 30-Day Warranty
                   </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/10 p-8 backdrop-blur-xl flex flex-col justify-between group hover:border-indigo-500/30 transition-colors">
              <div>
                <Target className="w-10 h-10 text-indigo-400 mb-6" />
                <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To deliver fast, secure, and affordable technical solutions — while empowering users through clear, accessible digital education.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                 <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-emerald-400" /> Vision
                 </h3>
                 <p className="text-sm text-gray-400">
                   To become Indonesia's most trusted technology service provider recognized for transparency.
                 </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Core Values</h2>
            <p className="text-lg text-gray-400">The principles that guide every service we deliver</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <div
                  key={i}
                  className="group relative rounded-3xl bg-white/5 border border-white/10 p-8 backdrop-blur-xl hover:bg-white/[0.07] transition-all duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`} />
                  <div className="relative z-10 flex items-start gap-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} p-3 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-white">{value.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-24">
           <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white">What We Do</h2>
              <Link href="/services" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 font-medium group">
                 View All Services <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES_OFFERED.map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className="group rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300 cursor-default"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-400">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-24 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Journey</h2>
            <p className="text-lg text-gray-400">Five years of growth, innovation, and trusted service</p>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 md:-translate-x-1/2 opacity-30" />
            
            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex items-start gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#0a0a0a] md:-translate-x-1/2 mt-1.5 shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10" />
                  
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-blue-400 mb-2">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                  
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-24">
          <div className="rounded-3xl bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] -mr-20 -mt-20" />
             
             <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                   <h2 className="text-3xl font-bold text-white mb-4">Commitment to Trust</h2>
                   <p className="text-gray-400 mb-8">
                     As a Google AdSense publisher and certified tech partner, Riz.Net Official fully complies with global privacy and transparency standards.
                   </p>
                   <div className="space-y-4">
                      {[
                        "Google Privacy Policy Compliant",
                        "No False Claims or Fake Warranties",
                        "Transparent Cookie Usage",
                        "Zero Data Selling Policy"
                      ].map((item, idx) => (
                         <div key={idx} className="flex items-center gap-3 text-gray-300">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                            <span>{item}</span>
                         </div>
                      ))}
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <a href={getAdsterraLink('https://policies.google.com/privacy')} target="_blank" rel="noopener noreferrer nofollow" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                      <Shield className="w-8 h-8 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                      <div className="text-sm font-bold text-white">Privacy Policy</div>
                      <div className="text-xs text-gray-500">Google Standards</div>
                   </a>
                   <a href={getAdsterraLink('https://policies.google.com/technologies/ads')} target="_blank" rel="noopener noreferrer nofollow" className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                      <Award className="w-8 h-8 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                      <div className="text-sm font-bold text-white">Ads Policy</div>
                      <div className="text-xs text-gray-500">Transparency</div>
                   </a>
                </div>
             </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 p-8 md:p-16 text-center shadow-2xl shadow-blue-900/20">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Fix Your Device?</h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Our certified technician is available 24/7 in Jakarta. Average response time: 8 minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={getAdsterraLink('https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20inquire%20about%20your%20services.')}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/30"
                >
                  <WhatsAppIcon className="w-6 h-6" />
                  WhatsApp Now
                </a>
                <a
                  href={getAdsterraLink('mailto:rizelwinhaner@gmail.com')}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full backdrop-blur-md transition-all duration-300"
                >
                  <GmailIcon className="w-6 h-6" />
                  Email Us
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Jl. Melati No.10, Jakarta Pusat</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>Serving Jakarta & Depok</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Riz.Net Official",
              "legalName": "CV Rizelwinhaner Teknologi",
              "url": BASE_URL,
              "logo": `${BASE_URL}/logo.webp`,
              "foundingDate": "2021",
              "description": "Professional phone, laptop & PC repair service in Jakarta. ATEI-certified technician, 30-day warranty, no hidden fees.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jl. Melati No.10",
                "addressLocality": "Central Jakarta",
                "addressRegion": "DKI Jakarta",
                "postalCode": "10110",
                "addressCountry": "ID",
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "Customer Service",
                "telephone": "+6282257660240",
                "email": "rizelwinhaner@gmail.com",
                "areaServed": "ID",
                "availableLanguage": ["English", "Indonesian"],
              },
              "sameAs": [
                "https://wa.me/6282257660240",
                "https://www.instagram.com/rizelwinhaner",
                "https://www.tiktok.com/@rizelwinhaner",
              ],
            }),
          }}
        />
      </main>
    </div>
  );
}