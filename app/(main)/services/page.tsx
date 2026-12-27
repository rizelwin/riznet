import { Metadata } from 'next';
import Link from 'next/link';
import {
  Code2, Smartphone, Laptop, HardDrive, Cpu, Radio,
  ShieldCheck, Zap, Clock, CheckCircle2, ArrowRight,
  ExternalLink, Layers, Terminal, Sparkles, Server,
  Lock, Wrench, HelpCircle, FileCheck, PhoneCall
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://riznetofficial.com';

export const metadata: Metadata = {
  title: 'Enterprise Services & Engineering Solutions | Riz.Net Official',
  description:
    'Solusi terpadu software engineering, high-performance web development, perbaikan perangkat keras presisi, custom workstation, dan pemulihan data bersertifikat di Jakarta.',
  keywords: [
    'software engineering Jakarta',
    'web development enterprise',
    'Next.js developer Indonesia',
    'logic board repair Jakarta',
    'custom workstation AI rig',
    'data recovery Jakarta Pusat',
    'motherboard microsoldering',
    'audio amplifier service'
  ].join(', '),
  authors: [{ name: 'Rizelwinhaner' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: `${BASE_URL}/services`,
    languages: {
      'id-ID': `${BASE_URL}/services`,
      'en-US': `${BASE_URL}/services`,
      'x-default': `${BASE_URL}/services`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Riz.Net Official',
    title: 'Enterprise Services & Engineering Solutions • Riz.Net',
    description:
      'Solusi rekayasa perangkat lunak dan perangkat keras kelas industri. Transparan, bergaransi resmi, dan didukung teknisi serta software engineer berpengalaman.',
    images: [
      {
        url: `${BASE_URL}/assets/foto1.webp`,
        width: 1200,
        height: 630,
        type: 'image/webp',
        alt: 'Riz.Net Engineering Workshop & Services',
      },
    ],
    url: `${BASE_URL}/services`,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rizelwinhaner',
    creator: '@rizelwinhaner',
    title: 'Enterprise Services • Riz.Net Official',
    description: 'Web development, hardware diagnostics, custom PC workstations, and IC-level micro-soldering.',
    images: [`${BASE_URL}/assets/foto1.webp`],
  },
};

const WEB_SERVICES = [
  {
    title: 'Modern Web Architecture & Next.js',
    desc: 'Pengembangan web berskala besar dengan Next.js App Router, React Server Components, TypeScript, dan Tailwind CSS untuk skor Core Web Vitals 95+.',
    tags: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Turbopack'],
    sla: 'Delivery 2–4 Minggu',
  },
  {
    title: 'Cloud & Database Infrastructure',
    desc: 'Perancangan arsitektur database Supabase, Neon PostgreSQL, arsitektur Row Level Security (RLS), edge caching, dan serverless backend yang hemat biaya & aman.',
    tags: ['PostgreSQL', 'Supabase', 'Neon', 'Edge Functions'],
    sla: '99.9% Uptime Design',
  },
  {
    title: 'Enterprise APIs & Integrasi Pembayaran',
    desc: 'Integrasi payment gateway (Midtrans, Xendit, QRIS dinamis), WhatsApp Notification Bot, autentikasi multi-tenant, dan otentikasi biometrik.',
    tags: ['Payment Gateways', 'Webhooks', 'REST / GraphQL', 'OAuth 2.0'],
    sla: 'PCI-DSS Compliant',
  },
  {
    title: 'Web Performance & Security Auditing',
    desc: 'Pembersihan bot, proteksi DDoS, hardening HTTP security headers, sanitasi input terhadap XSS/SQLi, dan audit SEO teknis menyeluruh.',
    tags: ['OWASP Top 10', 'CSP Hardening', 'SEO Optimization'],
    sla: 'Laporan Audit Komprehensif',
  },
];

const HARDWARE_SERVICES = [
  {
    icon: Smartphone,
    title: 'Logic Board & Smartphone Engineering',
    category: 'Hardware Repair',
    items: [
      'Original OLED / Retina Display Replacement',
      'High-capacity Battery Replacement with BMS Transplant',
      'IC Power Management (PMIC) & Charging Chip Repair',
      'Water damage ultrasonic bath & bootloader rescue',
    ],
    turnaround: '1–3 Jam (Fast-Track)',
    badge: 'Express Service',
  },
  {
    icon: Laptop,
    title: 'Laptop & Mac Logic Board Rework',
    category: 'Component Level',
    items: [
      'BGA Reballing / Chipset & GPU Refurbishment',
      'Thermal paste renewal with Arctic MX-6 & Thermal Grizzly',
      'Short circuit detection via Infrared Thermal Camera',
      'Keyboard, structural hinge, and USB-C port microsoldering',
    ],
    turnaround: '2–4 Jam / 1 Hari',
    badge: 'Microsoldering Lab',
  },
  {
    icon: Cpu,
    title: 'Enterprise Custom Workstations & AI Rigs',
    category: 'Custom Engineering',
    items: [
      'Multi-GPU AI Deep Learning & 3D Render Rigs',
      'Custom liquid cooling loop & high-airflow chassis design',
      'Full load benchmarking (Cinebench, FurMark, MemTest86)',
      'Cable management & BIOS voltage stability optimization',
    ],
    turnaround: '1–2 Hari Kerja',
    badge: 'Benchmarked & Tested',
  },
  {
    icon: HardDrive,
    title: 'Forensic Data Recovery & Storage',
    category: 'Critical Recovery',
    items: [
      'Damaged NVMe / SATA SSD chip-off data retrieval',
      'Mechanical HDD clicking sound & motor head alignment',
      'Accidentally formatted partition & ransomware rollback',
      'Confidentiality & Non-Disclosure Agreement (NDA) guarantee',
    ],
    turnaround: '2–5 Hari Kerja',
    badge: 'Cleanroom Safe',
  },
  {
    icon: Radio,
    title: 'Audio Electronics & Precision Amplifiers',
    category: 'Audio Engineering',
    items: [
      'Modification and restore for Hi-Fi & Car Audio systems',
      'Toroidal transformer & final transistor matching',
      'Harmonic noise & ground loop hum elimination',
      'Custom acoustic crossover and speaker protection circuits',
    ],
    turnaround: '2–4 Hari Kerja',
    badge: 'Acoustic Tuned',
  },
  {
    icon: Server,
    title: 'Preventive IT Maintenance & OS Deployment',
    category: 'Maintenance',
    items: [
      'Clean OS setup: Enterprise Windows 11, Ubuntu, Proxmox',
      'Automated nightly backup system & cloud sync setup',
      'Deep dust removal & fan bearing lubrication',
      'Driver integrity auditing and hardware diagnostic certification',
    ],
    turnaround: '1–2 Jam',
    badge: 'Same-day Ready',
  },
];

const SLA_FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Garansi Servis 30–90 Hari',
    desc: 'Semua penggantian suku cadang dan perbaikan logic board disertai garansi resmi tanpa syarat tersembunyi.',
  },
  {
    icon: Clock,
    title: 'Express Turnaround',
    desc: 'Diagnosa awal 10–15 menit. Lebih dari 85% perbaikan standar diselesaikan pada hari yang sama.',
  },
  {
    icon: Lock,
    title: 'Kerahasiaan Data & NDA',
    desc: 'Data pribadi dan repository kode klien dijaga ketat dengan protokol isolasi tanpa akses tanpa izin.',
  },
  {
    icon: Terminal,
    title: 'Engineering Grade Parts',
    desc: 'Hanya menggunakan komponen grade OEM orisinal, IC berspesifikasi pabrik, dan thermal paste premium.',
  },
];

export default function ServicesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Riz.Net Official',
    url: BASE_URL,
    logo: `${BASE_URL}/icon.svg`,
    description: 'Enterprise Web Development, Logic Board Microsoldering & Device Engineering in Jakarta.',
    telephone: '+6282257660240',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Melati No.10, Gambir',
      addressLocality: 'Central Jakarta',
      addressRegion: 'DKI Jakarta',
      postalCode: '10110',
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.175392,
      longitude: 106.827153,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Riz.Net Engineering & Repair Offerings',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Enterprise Web Application Development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smartphone & Tablet Motherboard Repair' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Laptop & PC Component Level Diagnostics' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom AI & High-Performance Workstations' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Forensic Data Recovery & Storage' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Precision Audio Amplifier Calibration' } },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 selection:bg-[#00d4aa]/20 selection:text-[#00d4aa]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="border-b border-slate-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md sticky top-0 z-30">
      </div>

      <main className="container mx-auto px-4 sm:px-6 py-12 max-w-7xl">
        <section className="text-center max-w-4xl mx-auto pt-6 pb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 dark:text-white">
            Solusi Rekayasa Digital &amp; Perangkat Keras Presisi
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Dari pembangunan arsitektur aplikasi web modern berskala enterprise hingga perbaikan logic board tingkat mikrosoldering, kami menghadirkan standar mutu teknik kelas dunia dengan transparansi penuh.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-[#00d4aa] dark:hover:bg-[#00b894] dark:text-zinc-950 font-semibold text-sm transition-all shadow-md hover:shadow-lg"
            >
              <FileCheck className="w-4 h-4" />
              Ambil Antrean Servis (QR Code)
            </Link>
            <Link
              href="https://wa.me/6282257660240?text=Halo%20Riz.Net%2C%20saya%20ingin%20konsultasi%20layanan%20engineering%20%26%20servis."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 font-semibold text-sm transition-all"
            >
              <PhoneCall className="w-4 h-4 text-emerald-500" />
              Konsultasi WhatsApp Langsung
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-white/60 dark:bg-zinc-900/40 border border-slate-200 dark:border-zinc-800/80 backdrop-blur-sm">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white">99.4%</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Success Diagnostic Rate</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white">&lt; 8 Min</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Average Response Time</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white">30–90 Hari</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Garansi Hardware Resmi</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white">100%</div>
              <div className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">Data Privacy Protocol</div>
            </div>
          </div>
        </section>

        <div className="ads-wrapper my-8 max-w-4xl mx-auto">
        </div>

        <section className="mb-20 scroll-mt-20" id="software-engineering">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-slate-200 dark:border-zinc-800">
            <div>
              <Badge variant="outline" className="mb-2 text-blue-600 dark:text-blue-400 border-blue-500/20 bg-blue-500/5">
                <Code2 className="w-3.5 h-3.5 mr-1.5" /> Pillar I • Digital Engineering
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Web Development &amp; Cloud Architecture
              </h2>
            </div>
            <p className="mt-2 md:mt-0 text-sm text-slate-500 dark:text-zinc-400 max-w-md">
              Membangun aplikasi digital berkinerja tinggi, aman, dan siap scale-up untuk startup, UKM, hingga kebutuhan enterprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WEB_SERVICES.map((item, idx) => (
              <Card
                key={idx}
                className="group border border-slate-200/90 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 rounded-2xl shadow-sm hover:shadow-md"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-semibold text-blue-600 dark:text-blue-400 tracking-wider">
                      MODULE 0{idx + 1}
                    </span>
                    <Badge variant="secondary" className="text-[11px] font-medium bg-slate-100 dark:bg-zinc-800">
                      {item.sla}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800/60 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800/70 text-slate-600 dark:text-zinc-400 border border-slate-200/60 dark:border-zinc-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-transparent border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Punya ide proyek atau butuh upgrade aplikasi lama?</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-0.5">
                Kami siap memberikan audit arsitektur kode dan estimasi teknis gratis.
              </p>
            </div>
            <Link
              href="https://wa.me/6282257660240?text=Halo%2C%20saya%20ingin%20diskusi%20tentang%20proyek%20pembuatan%20website%2Faplikasi."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold transition-colors flex items-center gap-1.5 flex-shrink-0"
            >
              Diskusi Arsitektur Web <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <section className="mb-20 scroll-mt-20" id="hardware-engineering">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-slate-200 dark:border-zinc-800">
            <div>
              <Badge variant="outline" className="mb-2 text-emerald-600 dark:text-[#00d4aa] border-emerald-500/20 bg-emerald-500/5">
                <Wrench className="w-3.5 h-3.5 mr-1.5" /> Pillar II • Hardware &amp; Micro-soldering
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                Hardware Diagnostics &amp; Electronics Repair
              </h2>
            </div>
            <p className="mt-2 md:mt-0 text-sm text-slate-500 dark:text-zinc-400 max-w-md">
              Peralatan uji presisi osiloskop, stasiun rework BGA, dan thermal imaging untuk perbaikan komponen tingkat IC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HARDWARE_SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Card
                  key={idx}
                  className="group relative flex flex-col justify-between border border-slate-200/90 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 hover:border-emerald-500/40 dark:hover:border-[#00d4aa]/40 transition-all duration-300 rounded-2xl shadow-sm hover:shadow-md"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/10 dark:bg-[#00d4aa]/10 text-emerald-600 dark:text-[#00d4aa] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge className="text-[10px] bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border-none font-medium">
                        {srv.badge}
                      </Badge>
                    </div>

                    <h3 className="text-base font-bold text-slate-950 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-[#00d4aa] transition-colors">
                      {srv.title}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-zinc-500 font-medium mb-3">
                      {srv.category}
                    </div>

                    <ul className="space-y-2 mt-4 text-xs text-slate-600 dark:text-zinc-400">
                      {srv.items.map((it, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-[#00d4aa] flex-shrink-0 mt-0.5" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <div className="p-4 px-6 bg-slate-50 dark:bg-zinc-950/60 border-t border-slate-100 dark:border-zinc-800/80 rounded-b-2xl flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-zinc-400 font-mono">Turnaround:</span>
                    <span className="font-semibold text-slate-800 dark:text-zinc-200">{srv.turnaround}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <div className="ads-wrapper my-8 max-w-4xl mx-auto">
        </div>

        <section className="mb-20">
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white dark:bg-zinc-900 border border-slate-800 dark:border-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-2xl mb-8">
              <Badge className="mb-3 bg-white/10 text-white border-white/20 text-xs">
                Quality Assurance
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Standar Pelayanan &amp; Komitmen Garansi Resmi
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Kami menerapkan prosedur operasional standar (SOP) berbasis ketelitian industri untuk menjamin keawetan perangkat dan keandalan kode Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SLA_FEATURES.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div key={idx} className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <Icon className="w-6 h-6 text-[#00d4aa] mb-3" />
                    <h3 className="text-sm font-bold text-white mb-1">{feat.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
              Alur Pengerjaan Transparan 4 Langkah
            </h2>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mt-2">
              Tanpa biaya terselubung. Anda selalu mengetahui estimasi harga sebelum kami memulai eksekusi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                title: 'Booking & Tiket QR',
                desc: 'Ambil nomor antrean online melalui formulir kami atau hubungi WhatsApp untuk diagnosa awal.',
              },
              {
                step: '02',
                title: 'Inspeksi & Diagnosa',
                desc: 'Pemeriksaan mikroskopik, uji beban voltase, dan konfirmasi rincian biaya kepada pemilik.',
              },
              {
                step: '03',
                title: 'Eksekusi Presisi',
                desc: 'Pengerjaan penggantian suku cadang orisinal, soldering logic board, atau penulisan kode.',
              },
              {
                step: '04',
                title: 'QA Test & Serah Terima',
                desc: 'Pengujian stres termal dan fungsional penuh sebelum diterbitkan nota garansi digital.',
              },
            ].map((st, sIdx) => (
              <div
                key={sIdx}
                className="p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 relative"
              >
                <div className="text-3xl font-black text-slate-300 dark:text-zinc-700 font-mono mb-2">
                  {st.step}
                </div>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white mb-1.5">{st.title}</h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Pertanyaan Umum (FAQ)</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1">
              Informasi seputar lama pengerjaan, jangkauan servis, dan klaim garansi.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                q: 'Berapa lama perbaikan logic board atau ganti layar LCD selesai?',
                a: 'Untuk pergantian layar, baterai, dan pembersihan sistem biasanya selesai dalam 1–3 jam dan bisa ditunggu di workshop kami. Perbaikan logic board atau IC membutuhkan 1–2 hari kerja untuk pengetesan ketahanan.',
              },
              {
                q: 'Apakah bisa melayani pembuatan website atau sistem custom perusahaan?',
                a: 'Bisa. Kami mengembangkan web aplikasi berbasis Next.js, API backend, sistem inventori, e-commerce ber-QRIS otomatis, hingga dashboard internal dengan skalabilitas cloud penuh.',
              },
              {
                q: 'Bagaimana cara klaim garansi jika terjadi kendala kembali?',
                a: 'Cukup tunjukkan nomor antrean digital atau nomor WhatsApp yang terdaftar. Jika kendala berulang pada komponen yang sama selama masa garansi (30–90 hari), perbaikan dilakukan tanpa biaya tambahan.',
              },
              {
                q: 'Apakah menerima servis kirim dari luar kota Jakarta?',
                a: 'Ya, kami melayani kiriman dari seluruh Indonesia melalui JNE, J&T, SiCepat, atau kurir instan (Grab/Gojek) untuk wilayah Jadetabek dengan dokumentasi video unboxing resmi.',
              },
            ].map((faq, fIdx) => (
              <div
                key={fIdx}
                className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800"
              >
                <h3 className="text-sm font-bold text-slate-950 dark:text-white flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 text-white text-center relative overflow-hidden shadow-2xl">
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Siap Mengoptimalkan Perangkat &amp; Aplikasi Anda?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-emerald-100 max-w-xl mx-auto leading-relaxed">
              Dapatkan konsultasi teknis gratis, estimasi biaya di awal, dan nomor antrean digital langsung ke perangkat Anda.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-bold text-sm transition-all shadow-md"
              >
                Ambil Tiket Antrean Sekarang <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="https://wa.me/6282257660240?text=Halo%20Riz.Net%2C%20saya%20ingin%20konsultasi%20layanan%20servis%20sekarang."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm transition-all"
              >
                Hubungi via WhatsApp (24/7)
              </Link>
            </div>

            <div className="mt-6 text-xs text-emerald-200/80 font-medium">
              Workshop: Jl. Melati No.10, Gambir, Jakarta Pusat • Hotline: +62 822-5766-0240
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
