// app/about/page.tsx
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
  Mail,
  MessageCircle,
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
  Sparkles,
  BadgeCheck,
  FileCheck,
  UserCheck,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://riznetofficial.com/";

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
  { value: "5,000+", label: "Devices Repaired", icon: Smartphone, color: "text-blue-400", bg: "from-blue-500/20 to-cyan-500/20" },
  { value: "4.9/5", label: "Customer Rating", icon: Star, color: "text-emerald-400", bg: "from-emerald-500/20 to-teal-500/20" },
  { value: "5+", label: "Years Experience", icon: Calendar, color: "text-purple-400", bg: "from-purple-500/20 to-indigo-500/20" },
  { value: "24/7", label: "Support Available", icon: Clock, color: "text-pink-400", bg: "from-pink-500/20 to-rose-500/20" },
  { value: "30-Day", label: "Official Warranty", icon: ShieldCheck, color: "text-orange-400", bg: "from-orange-500/20 to-red-500/20" },
  { value: "8 min", label: "Avg Response Time", icon: Zap, color: "text-cyan-400", bg: "from-cyan-500/20 to-blue-500/20" },
];

const CORE_VALUES = [
  {
    title: "Fast & Accurate",
    description: "Diagnose issues in under 15 minutes. 90% of repairs completed within 1-2 hours using precision tools and proven methodologies.",
    icon: Zap,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Secure & Guaranteed",
    description: "Genuine parts, encrypted data handling, and a 30-day official warranty on every service. Your data is safe with us.",
    icon: ShieldCheck,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    title: "Tech Education",
    description: "We don't just fix devices — we teach you how to care for them long-term through articles, tips, and personalized guidance.",
    icon: Lightbulb,
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    title: "Honest & Transparent",
    description: "Clear cost estimates before any work begins. No hidden charges, no surprise fees, and no work without your explicit approval.",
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
  { year: "2023", title: "Expanded Services", desc: "Added laptop repair, data recovery, and on-site services across Jakarta & Depok." },
  { year: "2024", title: "Digital Platform", desc: "Launched Riz.Net Official website with online booking and tracking." },
  { year: "2025", title: "AI Integration", desc: "Introduced AI-powered diagnostics and consultation via WhatsApp." },
  { year: "2026", title: "Enterprise Solutions", desc: "Expanded to B2B tech support and corporate device management." },
];

const CERTIFICATIONS = [
  { icon: BadgeCheck, title: "ATEI Certified", desc: "Asosiasi Teknisi Elektronika Indonesia" },
  { icon: ShieldCheck, title: "30-Day Warranty", desc: "Official warranty on all repairs" },
  { icon: UserCheck, title: "Verified Business", desc: "Trusted by 5,000+ customers" },
  { icon: Lock, title: "Data Privacy", desc: "Encrypted storage, 7-day deletion policy" },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/20 via-background to-emerald-950/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 max-w-7xl relative">
        <AdSlot adSlot="5780382954" format="horizontal" className="mb-10" />

        <section className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Riz.Net Official
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Jakarta's premier certified technology repair company. We deliver fast, secure, and transparent
            solutions for smartphones, laptops, and PCs — backed by official warranty and 24/7 expert support.
          </p>

          <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Smartphone className="w-8 h-8 text-indigo-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Laptop className="w-8 h-8 text-emerald-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Cpu className="w-8 h-8 text-purple-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Database className="w-8 h-8 text-pink-400" />
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPANY_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-5 text-center backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bg} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-20">
          <div className="glass rounded-3xl border border-white/10 backdrop-blur-2xl overflow-hidden shadow-2xl">
            <div className="relative w-full h-64 md:h-96">
              <Image
                src="/og/ft1.webp"
                alt="Riz.Net technician repairing a smartphone with professional tools"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>
            <div className="p-8 md:p-12 max-w-4xl mx-auto text-center space-y-5">
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
                <strong className="text-indigo-400">Riz.Net Official</strong> (CV Rizelwinhaner Teknologi) is your trusted
                technology partner in Jakarta. Since 2021, we've helped over{" "}
                <strong className="text-emerald-400">5,000+ customers</strong> across Jakarta and Greater Depok with
                professional repair, maintenance, and optimization of digital devices — from smartphones to enterprise systems.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
                We believe technology should be <strong className="text-purple-400">reliable, affordable, and transparent</strong>.
                Every service we offer reflects this principle: no hidden fees, official warranties, and support from
                ATEI-certified technicians available 24/7.
              </p>
            </div>
          </div>
        </section>

        <AdSlot adSlot="5780382954" format="rectangle" className="mb-12" />

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission & Vision</h2>
            <p className="text-lg text-muted-foreground">Driving Indonesia's digital future, one device at a time</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="glass rounded-3xl border border-indigo-500/30 p-8 md:p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-300">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-colors" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-5 shadow-xl">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To deliver fast, secure, and affordable technical solutions — while empowering users through clear,
                  accessible digital education and ethical service practices.
                </p>
              </div>
            </div>
            <div className="glass rounded-3xl border border-emerald-500/30 p-8 md:p-10 backdrop-blur-2xl shadow-2xl relative overflow-hidden group hover:border-emerald-500/50 transition-all duration-300">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-colors" />
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-5 shadow-xl">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To become Indonesia's most trusted technology service provider — recognized for transparency,
                  technical excellence, and unwavering commitment to customer satisfaction.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Values</h2>
            <p className="text-lg text-muted-foreground">The principles that guide every service we deliver</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-6 md:p-8 backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.gradient} p-3 flex-shrink-0 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-foreground">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
            <p className="text-lg text-muted-foreground">Comprehensive technology services for individuals and businesses</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_OFFERED.map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-6 backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground">Five years of growth, innovation, and trusted service</p>
          </div>
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 md:-translate-x-1/2" />
            <div className="space-y-8">
              {TIMELINE.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="hidden md:block md:w-1/2" />
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-4 border-background md:-translate-x-1/2 shadow-lg shadow-indigo-500/50 mt-2" />
                  <div className="ml-16 md:ml-0 md:w-1/2 glass rounded-2xl border border-white/10 p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300">
                    <div className="text-sm font-bold text-indigo-400 mb-1">{item.year}</div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Trust</h2>
            <p className="text-lg text-muted-foreground">Recognized standards that guarantee quality service</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATIONS.map((cert, i) => {
              const Icon = cert.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-6 text-center backdrop-blur-xl hover:border-emerald-500/30 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{cert.title}</h3>
                  <p className="text-xs text-muted-foreground">{cert.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <AdSlot adSlot="5780382954" format="rectangle" className="mb-12" />

        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Commitment to Google Policies</h2>
            <p className="text-lg text-muted-foreground">Full compliance with transparency & privacy standards</p>
          </div>
          <div className="glass rounded-3xl border border-indigo-500/30 p-8 md:p-10 backdrop-blur-2xl shadow-2xl max-w-4xl mx-auto">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">
                  As a Google AdSense publisher and certified tech partner
                </h3>
                <p className="text-muted-foreground">Riz.Net Official fully complies with:</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: "Google Privacy Policy",
                  desc: "No excessive tracking; data used only for essential technical functions.",
                  url: "https://policies.google.com/privacy",
                },
                {
                  title: "Google Ads Policy",
                  desc: "No false claims, fake warranties, or misleading clickbait.",
                  url: "https://policies.google.com/technologies/ads",
                },
                {
                  title: "Cookie Usage Policy",
                  desc: "Only functional and security cookies; no third-party tracking without consent.",
                  url: "https://policies.google.com/technologies/cookies",
                },
                {
                  title: "Partner Site Data Policy",
                  desc: "We never sell or lease customer data to third parties.",
                  url: "https://policies.google.com/technologies/partner-sites",
                },
              ].map((policy, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-all">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <a
                      href={policy.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="font-semibold text-foreground hover:text-indigo-400 transition-colors inline-flex items-center gap-1.5"
                    >
                      {policy.title}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">{policy.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <p className="text-sm text-emerald-300 flex items-start gap-2">
                <BadgeCheck className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>
                  All services are fully transparent — cost estimates are provided before any repair begins.
                  No hidden fees or false warranties.
                </span>
              </p>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="glass rounded-3xl border border-white/10 p-10 md:p-16 backdrop-blur-2xl shadow-2xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-emerald-500/5 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Need help? Our certified technician is available 24/7 in Jakarta and surrounding areas.
                Average response time: 8 minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
                <a
                  href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20inquire%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp (24/7)
                </a>
                <a
                  href="mailto:rizelwinhaner@gmail.com"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105"
                >
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
                <a
                  href="tel:+6282257660240"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 glass border border-white/10 hover:border-indigo-500/30 text-foreground font-semibold rounded-xl transition-all duration-300 backdrop-blur-xl hover:scale-105"
                >
                  <Phone className="w-5 h-5 text-indigo-400" />
                  Call Now
                </a>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>Jl. Melati No.10, Jakarta Pusat, 10110</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  <span>Serving Jakarta & Depok (15km radius)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <AdSlot adSlot="2270417956" format="responsive" className="mb-8" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Riz.Net Official",
              "legalName": "CV Rizelwinhaner Teknologi",
              "url": BASE_URL,
              "logo": `${BASE_URL}/icon.svg`,
              "foundingDate": "2021",
              "description":
                "Professional phone, laptop & PC repair service in Jakarta. ATEI-certified technician, 30-day warranty, no hidden fees.",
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
                "hoursAvailable": {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "00:00",
                  "closes": "23:59",
                },
              },
              "sameAs": [
                "https://wa.me/6282257660240",
                "https://www.instagram.com/rizelwinhaner",
                "https://www.facebook.com/Mazrizzzzz",
                "https://www.youtube.com/@rizelwinhanerjr",
                "https://www.tiktok.com/@rizelwinhaner",
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "87",
              },
            }),
          }}
        />
      </div>
    </main>
  );
}