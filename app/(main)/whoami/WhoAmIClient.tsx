// app/whoami/WhoAmIClient.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Code2, Cpu, Globe, Terminal, Zap, 
  ArrowRight, Award, MapPin, BookOpen, 
  ShieldCheck, Layers, Briefcase 
} from 'lucide-react';
import { RIZGATES_SEO_TAGS } from '@/lib/constants/seo-tags';

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function WhoAmIClient() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-blue-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50rem] h-[50rem] bg-emerald-600/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Meet the Mind <br/>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Behind the Machine
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 max-w-4xl mx-auto leading-relaxed font-light">
            Yo, what’s good? I’m <span className="text-white font-semibold">Riz Elwinhaner</span>, but most folks in the dev and repair community know me as <span className="text-emerald-400 font-semibold">Rizgates</span>. 
            At 24, I operate right at the intersection of silicon and software, building <span className="text-white font-medium">Riz.Net Official</span> from the ground up to be the gold standard in Indonesia.
          </p>
        </motion.section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
                <Image
                  src="/profiles.webp" 
                  alt="Riz Elwinhaner - Rizgates"
                  fill
                  className="object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#0a0a0a] p-1.5 rounded-2xl border border-white/10 shadow-xl">
                <div className="bg-blue-600 rounded-xl p-3">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center hover:bg-white/10 transition-colors">
                <div className="text-3xl font-bold text-white mb-1">24</div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Years Young</div>
              </div>
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center hover:bg-white/10 transition-colors">
                <div className="text-3xl font-bold text-white mb-1">ID</div>
                <div className="text-xs text-zinc-400 uppercase tracking-wider font-medium">Based in Jakarta</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-8 space-y-10"
          >
            <article className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                <Briefcase className="w-8 h-8 text-blue-400" />
                From the Tech Trenches to the Code Editor
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                By day, I’m in the trenches here in Jakarta, getting my hands dirty with logic boards, micro-soldering, and rescuing bricked devices for clients who need their tech back online <span className="text-white italic">yesterday</span>. But my true passion? It lies in the architecture of the web. 
              </p>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Coding isn’t just a hobby for me; it’s my second language. Whether I’m debugging a complex Next.js race condition or tracing a short circuit on a fried motherboard, the mindset is exactly the same: <span className="text-emerald-400 font-semibold italic">find the root cause, engineer a bulletproof solution, and ship it.</span> I believe in cutting through the noise, avoiding spaghetti code (and sloppy repairs), and building things that actually scale and last.
              </p>
            </article>

            <article className="space-y-6 pt-6 border-t border-white/10">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-purple-400" />
                Sharing the Knowledge, No-BS
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed">
                I don’t just fix problems; I document them. I write in-depth, no-BS guides and tutorials covering everything from low-level hardware diagnostics to modern web development stacks. My goal is to empower fellow devs, technicians, and tech enthusiasts to level up their skills and truly understand what’s happening under the hood.
              </p>
              
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4">
                <Link 
                  href="/author/rizelwinhaner"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all duration-300 hover:scale-105 shadow-lg shadow-white/5"
                >
                  Read My Articles
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                <Link 
                  href="https://wa.me/6282257660240?text=Hey%20Rizgates,%20I%20checked%20out%20your%20profile%20and%20I'd%20love%20to%20connect!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#128C7E] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#25D366]/20"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  Let's Chat on WhatsApp
                </Link>
              </div>
            </article>
          </motion.div>
        </section>

        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Arsenal</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              A seamless blend of hardware mastery and software engineering. These are the domains I operate in daily to deliver world-class results.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            {RIZGATES_SEO_TAGS.visible.map((tag, index) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-sm font-medium hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-300 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-zinc-900/50 backdrop-blur-xl p-8 md:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
                  <Globe className="w-3 h-3" /> Live Project
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">Riz.Net Official</h3>
                <p className="text-zinc-400 max-w-xl leading-relaxed">
                  My flagship platform. A hub for premium tech repair services, cutting-edge tutorials, and enterprise-grade digital solutions. Built with obsessive attention to performance, security, and user experience.
                </p>
              </div>
              
              <Link 
                href="https://riznetofficial.com"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-all duration-300 hover:scale-105 shadow-xl shadow-white/5"
              >
                Visit the Website
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center border-t border-white/10 pt-16"
        >
          <p className="text-zinc-400 mb-6 text-lg">Ready to build something awesome or need a device rescued?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span>Jakarta, Indonesia</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Always coding, always learning.</span>
            </div>
          </div>
          <p className="mt-12 text-xs text-zinc-600">
            © {new Date().getFullYear()} Riz Elwinhaner (Rizgates). All rights reserved.
          </p>
        </motion.section>
      </main>
    </div>
  );
}