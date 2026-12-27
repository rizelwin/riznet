import React from 'react';
import Link from 'next/link';
import { 
  Smartphone, 
  Laptop, 
  Code2, 
  Server, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Zap, 
  ArrowRight, 
  CheckCircle2,
  BarChart3,
  Lock,
  Activity
} from 'lucide-react';
import { Button } from '@/components/common/Button';

export const metadata = {
  title: 'Riz.Net Official | Professional Repair & Digital Solutions',
  description: 'Solusi perbaikan device berbasis AI dan pengembangan software enterprise kelas dunia. Garansi 30 hari, transparan, dan aman.',
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-[#00d4aa]/20">
      
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#00d4aa]/10 via-white to-white dark:from-[#00d4aa]/10 dark:via-zinc-950 dark:to-zinc-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/20 dark:bg-blue-500/10 blur-[120px] rounded-full -z-10" />
        
        <div className="container mx-auto px-4 text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-semibold mb-8">
            <Zap size={12} className="text-[#00d4aa] fill-[#00d4aa]" />
            <span>Teknologi Cerdas. Perbaikan Presisi.</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            Solusi Digital & <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00d4aa] to-blue-600">
              Perbaikan Device
            </span>{' '}
            Kelas Dunia.
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Dari diagnosa AI untuk smartphone Anda hingga pengembangan platform SaaS enterprise. 
            Kami menggabungkan keahlian teknis dengan standar keamanan global.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="px-8 h-12 text-base bg-[#00d4aa] hover:bg-[#00b894] text-black font-bold border-0 shadow-lg shadow-[#00d4aa]/20">
                Mulai Konsultasi Gratis <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="px-8 h-12 text-base border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900">
                Lihat Live Demo Produk
              </Button>
            </Link>
          </div>

          <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800/60 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Device Diperbaiki', value: '5,000+' },
              { label: 'Tingkat Keberhasilan', value: '98.5%' },
              { label: 'Garansi Service', value: '30 Hari' },
              { label: 'Support', value: '24/7' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-50 dark:bg-zinc-900/30 border-y border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Dua Pilar Layanan Kami</h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Kami menyediakan solusi end-to-end, mulai dari hardware fisik hingga infrastruktur digital bisnis Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="group relative p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-[#00d4aa]/50 transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00d4aa]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#00d4aa]/10 transition-colors" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#00d4aa]/10 text-[#00d4aa] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Smartphone size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Professional Device Repair</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                  Perbaikan smartphone dan laptop dengan diagnosa AI, suku cadang original, dan protokol keamanan data tingkat militer.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Diagnosa AI Gratis', 'Backup Data Aman', 'Garansi 30 Hari', 'Layanan On-Site Jakarta'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 size={16} className="text-[#00d4aa] shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="inline-flex items-center text-sm font-semibold text-[#00d4aa] hover:gap-2 transition-all">
                  Pelajari Layanan Repair <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>

            <div className="group relative p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50 transition-all duration-300 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/10 transition-colors" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Code2 size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">Digital & Software Solutions</h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                  Pengembangan website, aplikasi web, hingga platform SaaS enterprise yang scalable, aman, dan teroptimasi.
                </p>
                <ul className="space-y-3 mb-8">
                  {['Website & E-Commerce', 'Custom Web Applications', 'SaaS & Enterprise Platforms', 'Maintenance & Security'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 size={16} className="text-blue-500 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
                <Link href="/demo" className="inline-flex items-center text-sm font-semibold text-blue-500 hover:gap-2 transition-all">
                  Lihat Demo Produk <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Standar Kualitas Global</h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Kami tidak hanya memperbaiki atau membuat kode. Kami membangun kepercayaan melalui transparansi dan teknologi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="md:col-span-2 p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl hover:shadow-zinc-900/5 transition-all group">
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Activity size={24} />
              </div>
              <span className="text-xs font-mono text-zinc-400 bg-zinc-200 dark:bg-zinc-800 px-2 py-1 rounded">REAL-TIME</span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Tracking Perbaikan Real-Time</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              Pantau progres perbaikan device Anda dari diagnosa awal hingga quality control melalui dashboard atau WhatsApp, persis seperti melacak paket pengiriman.
            </p>
            <div className="h-32 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <div className="flex-1">
                <div className="h-2 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded-full mb-2" />
                <div className="h-2 w-1/2 bg-zinc-100 dark:bg-zinc-900 rounded-full" />
              </div>
              <div className="text-xs font-mono text-green-600">Status: Component Replacement (65%)</div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl hover:shadow-zinc-900/5 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Lock size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">Zero Data Breach Policy</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Data Anda adalah hak Anda. Kami menerapkan enkripsi, NDA, dan free backup sebelum setiap tindakan perbaikan atau migrasi sistem.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl hover:shadow-zinc-900/5 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">On-Site Service</h3>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
              Tidak perlu repot datang. Teknisi bersertifikat kami siap datang ke lokasi Anda di area Jakarta dan sekitarnya.
            </p>
          </div>

          <div className="md:col-span-2 p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-xl hover:shadow-zinc-900/5 transition-all group">
            <div className="flex items-start justify-between mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BarChart3 size={24} />
              </div>
              <span className="text-xs font-mono text-zinc-400 bg-zinc-200 dark:bg-zinc-800 px-2 py-1 rounded">ENTERPRISE</span>
            </div>
            <h3 className="text-2xl font-bold mb-3">Infrastruktur Digital Scalable</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Untuk klien bisnis, kami membangun arsitektur yang siap tumbuh. Mulai dari database yang teroptimasi, role-based access control, hingga integrasi API pihak ketiga yang mulus.
            </p>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS / SOCIAL PROOF */}
      <section className="py-24 bg-zinc-900 text-white border-y border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Dipercaya oleh Profesional & Bisnis</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                quote: "Prosesnya sangat transparan. Saya bisa lihat progres perbaikan laptop saya real-time. Hasilnya rapi dan garansinya jelas.",
                author: "Bng Anjai",
                role: "Content Creator"
              },
              {
                quote: "Riz.Net mengembangkan sistem internal kantor kami. Sangat profesional, kode bersih, dan dashboardnya mudah digunakan oleh tim non-teknis.",
                author: "Markonah",
                role: "Operations Manager, PT Maju Jaya"
              },
              {
                quote: "Layanan on-site-nya sangat membantu. Teknisi datang tepat waktu, ramah, dan menjelaskan masalah dengan sangat baik. Highly recommended!",
                author: "Paijo",
                role: "Pemilik UMKM"
              }
            ].map((testimonial, i) => (
              <div key={i} className="p-6 rounded-2xl bg-zinc-800/50 border border-zinc-700 hover:bg-zinc-800 transition-colors">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Zap key={star} size={16} className="fill-[#00d4aa] text-[#00d4aa]" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00d4aa] to-blue-600 flex items-center justify-center font-bold text-sm">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.author}</div>
                    <div className="text-xs text-zinc-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zinc-950 border-t border-zinc-800/60">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-[#00d4aa]/10 via-cyan-500/5 to-blue-500/10 border border-[#00d4aa]/20 rounded-3xl p-8 md:p-16 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl shadow-[#00d4aa]/5">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Siap Memulai Project Anda?</h2>
              <p className="text-zinc-400 mb-10 max-w-xl mx-auto text-lg">
                Konsultasi gratis dengan tim expert kami. Dapatkan solusi terbaik, baik untuk perbaikan device maupun transformasi digital bisnis Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="px-8 h-12 text-base bg-[#00d4aa] hover:bg-[#00b894] text-black font-bold border-0 shadow-lg shadow-[#00d4aa]/20">
                    Mulai Sekarang <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button size="lg" variant="outline" className="px-8 h-12 text-base border-zinc-600 text-white hover:bg-zinc-800 hover:border-[#00d4aa] hover:text-[#00d4aa]">
                    Jadwalkan Demo
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-zinc-500 mt-8 flex items-center justify-center gap-4">
                <span className="flex items-center gap-1"><CheckCircle2 size={12} /> Free consultation</span>
                <span className="flex items-center gap-1"><CheckCircle2 size={12} /> No credit card required</span>
                <span className="flex items-center gap-1"><CheckCircle2 size={12} /> Cancel anytime</span>
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}