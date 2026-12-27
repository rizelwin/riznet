// app/(main)/jasa-website-murah-cepat-amanah/JasaWebsiteClient.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Zap, ShieldCheck, Code2, ArrowRight } from 'lucide-react';

export default function JasaWebsiteClient() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-blue-500/30">
      
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Affordable, Fast & <br />
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Trusted Web Services
              </span>
            </h1>
            <p className="mt-6 text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Looking for <strong>cheap</strong>, <strong>fast</strong>, and <strong>trusted</strong> website development? 
              At Riz.Net Official, I combine enterprise-grade technology with honest service. 
              No hidden fees, no delays—just pure value delivered by <span className="text-white font-semibold">Rizelwinhaner</span>.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <Link 
              href="/demo"
              target="_blank"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl font-semibold transition-all border border-zinc-700"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-zinc-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900 border border-white/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Zap className="w-24 h-24 text-blue-500" />
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Affordable Pricing</h3>
              <p className="text-zinc-400 leading-relaxed">
                Professional quality doesn't have to break the bank. I offer transparent, competitive pricing tailored for startups and individuals who need <strong>cheap but high-quality</strong> results.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900 border border-white/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Code2 className="w-24 h-24 text-emerald-500" />
              </div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Fast Delivery</h3>
              <p className="text-zinc-400 leading-relaxed">
                Time is money. Using modern stacks like Next.js 16 and Tailwind CSS, I ensure your website is deployed <strong>quickly</strong> without sacrificing performance or SEO standards.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900 border border-white/10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-24 h-24 text-purple-500" />
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Trusted & Honest</h3>
              <p className="text-zinc-400 leading-relaxed">
                Integrity is my core value. As <strong>Rizelwinhaner</strong>, I personally oversee every project to ensure <strong>trustworthy</strong> communication, clean code, and reliable after-sales support.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Why Choose Rizelwinhaner?</h2>
        <div className="space-y-4 text-left max-w-3xl mx-auto">
          {[
            "Direct communication with the founder (No middlemen).",
            "Enterprise-grade tech stack (Next.js, Supabase, TypeScript).",
            "Proven track record in both hardware repair and software development.",
            "Global standard security and performance optimization.",
            "Dedicated support via WhatsApp 24/7."
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
              <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0 mt-1" />
              <p className="text-zinc-300 text-lg">{item}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12">
          <Link 
            href="https://wa.me/6282257660240"
            className="inline-flex items-center justify-center px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors shadow-xl shadow-white/10"
          >
            Chat with Rizelwinhaner Now
          </Link>
        </div>
      </section>

    </div>
  );
}