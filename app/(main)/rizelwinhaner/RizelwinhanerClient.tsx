'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Code2, Cpu, Globe, Terminal, Zap, 
  ArrowRight, ArrowUpRight, Award, MapPin, BookOpen, 
  ShieldCheck, Layers, Briefcase, CheckCircle2,
  Github, Linkedin, Twitter, Instagram, Clock, Users, Star
} from 'lucide-react';
import { RIZGATES_SEO_TAGS } from '@/lib/constants/seo-tags';

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const SocialLink = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ y: -4 }}
    className="flex items-center gap-3 px-6 py-4 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300 group"
  >
    <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
    <span className="text-sm font-medium text-zinc-300 group-hover:text-white">{label}</span>
  </motion.a>
);

const StatCard = ({ icon: Icon, value, label, delay }: { icon: any; value: string; label: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay, duration: 0.5 }}
    className="relative group"
  >
    <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-500">
      <Icon className="w-6 h-6 text-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300" />
      <div className="text-2xl md:text-3xl font-bold text-white mb-1">{value}</div>
      <div className="text-xs text-zinc-400 uppercase tracking-wider">{label}</div>
    </div>
  </motion.div>
);

const ExpertiseCard = ({ title, description, icon: Icon, gradient, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -4 }}
    className="relative group"
  >
    <div className="relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-500 h-full">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} p-2.5 mb-5 group-hover:scale-105 transition-transform duration-300`}>
        <Icon className="w-full h-full text-white" />
      </div>
      <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const TimelineItem = ({ year, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay, duration: 0.5 }}
    className="relative pl-8 md:pl-12 pb-12 border-l border-white/10 last:pb-0"
  >
    <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-blue-500 border-4 border-[#050505]" />
    <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-2">{year}</div>
    <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
    <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
  </motion.div>
);

export default function RizelwinhanerClient() {

  return (
    <main className="w-full min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-blue-500/30 overflow-x-hidden relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
          className="absolute inset-0 will-change-transform"
        >
          <div className="absolute top-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-blue-600/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50rem] h-[50rem] bg-emerald-600/10 rounded-full blur-[150px]" />
          <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[40rem] h-[40rem] bg-purple-600/5 rounded-full blur-[150px]" />
        </motion.div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="min-h-screen flex items-center py-20 md:py-32"
        >
          <div className="w-full">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
              </motion.div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[0.95]">
                <span className="block text-white">Meet the Mind</span>
                <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                  Behind the Machine
                </span>
              </h1>

              <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">
                I am <span className="text-white font-medium">Riz Elwinhaner</span>, a tech architect operating at the intersection of hardware engineering and software development, building <span className="text-white font-medium">Riz.Net Official</span> to deliver enterprise-grade digital solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="lg:col-span-4"
              >
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
                    <Image
                      src="/profiles.webp" 
                      alt="Riz Elwinhaner"
                      fill
                      className="object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                      priority
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-[#050505] p-1.5 rounded-xl border border-white/10 shadow-xl">
                    <div className="bg-blue-600 rounded-lg p-2.5">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="lg:col-span-8 grid grid-cols-2 gap-4"
              >
                <StatCard icon={Clock} value="5+" label="Years Experience" delay={0.7} />
                <StatCard icon={Users} value="50+" label="Global Clients" delay={0.8} />
                <StatCard icon={Star} value="99%" label="Client Satisfaction" delay={0.9} />
                <StatCard icon={Zap} value="24/7" label="Support Available" delay={1.0} />
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link 
                href="/portfolio"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-lg shadow-white/5"
              >
                <Briefcase className="w-5 h-5 text-zinc-600" />
                <span>View Portfolio</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </Link>
              
              <Link 
                href="https://wa.me/6282257660240?text=Hello%20Rizelwinhaner,%20I%20am%20interested%20in%20your%20enterprise%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#128C7E] transition-all duration-300 shadow-lg shadow-[#25D366]/10"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Contact Me</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
              <div className="flex flex-col items-center gap-2 text-zinc-600">
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-5 h-8 rounded-full border border-zinc-700 flex items-start justify-center p-1.5"
                >
                  <div className="w-1 h-1.5 rounded-full bg-zinc-500" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <section className="py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                From the Tech <span className="text-blue-400">Trenches</span> to the Code <span className="text-purple-400">Editor</span>
              </h2>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
                By day, I operate in Jakarta, managing complex hardware diagnostics, micro-soldering, and rescuing critical systems for clients who require immediate resolution. However, my core expertise lies in the architecture of scalable web applications.
              </p>
              <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
                Engineering is my primary discipline. Whether debugging a complex Next.js race condition or tracing a short circuit on a motherboard, the methodology remains identical: <span className="text-emerald-400 font-medium">identify the root cause, engineer a resilient solution, and deploy with precision.</span>
              </p>
              <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
                I prioritize clean architecture, eliminate technical debt, and build systems designed for long-term scalability and performance.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 md:py-32 border-y border-white/[0.06]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Areas of Expertise</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base">
              Bridging the gap between hardware engineering and software architecture with enterprise-grade solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ExpertiseCard 
              title="Full-Stack Development"
              description="Building scalable web applications with Next.js, TypeScript, and modern architectures. From MVP to enterprise-scale platforms."
              icon={Code2}
              gradient="from-blue-500 to-cyan-500"
              delay={0.1}
            />
            <ExpertiseCard 
              title="Hardware Engineering"
              description="Expert-level repair and diagnostics for smartphones, laptops, and PCs. Micro-soldering, data recovery, and component-level troubleshooting."
              icon={Cpu}
              gradient="from-emerald-500 to-teal-500"
              delay={0.2}
            />
            <ExpertiseCard 
              title="Cloud Architecture"
              description="Designing and deploying scalable cloud infrastructure on AWS, GCP, and Azure. DevOps, CI/CD, and infrastructure as code."
              icon={Globe}
              gradient="from-purple-500 to-indigo-500"
              delay={0.3}
            />
            <ExpertiseCard 
              title="Cybersecurity"
              description="Security audits, penetration testing, and implementing best practices to protect digital assets and user data."
              icon={ShieldCheck}
              gradient="from-pink-500 to-rose-500"
              delay={0.4}
            />
            <ExpertiseCard 
              title="Technical Writing"
              description="Creating in-depth tutorials and documentation that empower developers and technicians worldwide."
              icon={BookOpen}
              gradient="from-amber-500 to-orange-500"
              delay={0.5}
            />
            <ExpertiseCard 
              title="Enterprise Solutions"
              description="End-to-end digital transformation for businesses. From strategy to execution, delivering measurable ROI."
              icon={Briefcase}
              gradient="from-red-500 to-pink-500"
              delay={0.6}
            />
          </div>
        </section>

        <section className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Enterprise Projects</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base mb-12">
              Architectures designed for scale, security, and unparalleled performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { title: 'Global SaaS Analytics', metric: '99.99% Uptime', gradient: 'from-blue-500 to-indigo-500' },
              { title: 'E-Commerce Ecosystem', metric: '300% ROI Increase', gradient: 'from-emerald-500 to-teal-500' },
              { title: 'Cybersecurity Platform', metric: 'Zero-Day Detection', gradient: 'from-pink-500 to-rose-500' },
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-500"
              >
                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${project.gradient} rounded-t-2xl opacity-60 group-hover:opacity-100 transition-opacity`} />
                <h3 className="text-lg font-bold text-white mb-3">{project.title}</h3>
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  {project.metric}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Link 
              href="/portfolio"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-lg shadow-white/5"
            >
              <Layers className="w-5 h-5 text-zinc-600" />
              <span>View All Projects</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </section>

        <section className="py-24 md:py-32 border-y border-white/[0.06]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Arsenal</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base">
              Comprehensive technology stack mastered to deliver world-class results.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            {RIZGATES_SEO_TAGS.visible.map((tag, index) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.02 }}
                className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-300 text-sm font-medium hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-300 cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </section>

        <section className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Journey & Milestones</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base">
              The strategic path that shaped my technical expertise.
            </p>
          </motion.div>

          <div className="max-w-3xl">
            <TimelineItem 
              year="2021"
              title="Founded Riz.Net Official"
              description="Initiated the venture to provide enterprise-grade tech solutions and specialized repair services in Indonesia."
              delay={0.1}
            />
            <TimelineItem 
              year="2022"
              title="ATEI Certification"
              description="Earned professional certification from Asosiasi Teknisi Elektronika Indonesia, validating advanced hardware expertise."
              delay={0.2}
            />
            <TimelineItem 
              year="2023"
              title="Global Expansion"
              description="Expanded service offerings internationally, serving clients across 15+ countries with scalable digital solutions."
              delay={0.3}
            />
            <TimelineItem 
              year="2024"
              title="50+ Enterprise Clients"
              description="Reached the milestone of serving over 50 global clients with Fortune 500-level system architectures."
              delay={0.4}
            />
            <TimelineItem 
              year="2025-2026"
              title="AI & Cloud Innovation"
              description="Pioneering AI-powered solutions and cloud-native architectures for next-generation enterprise applications."
              delay={0.5}
            />
          </div>
        </section>

        <section className="py-24 md:py-32 border-y border-white/[0.06]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Client Testimonials</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base">
              Trusted by industry leaders and technical directors worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: 'Alex Rivera',
                role: 'Chief Technology Officer',
                company: 'Nexus Dynamics',
                location: 'Germany',
                text: 'Rizelwinhaner does not just write code; he architects comprehensive solutions. Our platform performance improved by 400% after his optimization. Highly reliable.',
                avatar: 'AR',
              },
              {
                name: 'Sarah Chen',
                role: 'Founder & CEO',
                company: 'Quantum Leap',
                location: 'Singapore',
                text: 'The depth of technical expertise is unmatched. From cloud architecture to cybersecurity, the delivered solution exceeded all enterprise expectations.',
                avatar: 'SC',
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-base text-zinc-300 leading-relaxed mb-8">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                    <div className="text-xs text-zinc-400">{testimonial.role}, {testimonial.company}</div>
                    <div className="text-[10px] text-zinc-500 mt-0.5 uppercase tracking-wider">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Professional Network</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-base mb-12">
              Connect for technical discussions, enterprise collaborations, and industry insights.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-24">
            <SocialLink href="https://github.com/rizelwinhaner" icon={Github} label="GitHub" />
            <SocialLink href="https://linkedin.com/company/riznet-official" icon={Linkedin} label="LinkedIn" />
            <SocialLink href="https://twitter.com/rizelwinhaner" icon={Twitter} label="Twitter" />
            <SocialLink href="https://instagram.com/rizelwinhaner" icon={Instagram} label="Instagram" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-12 md:p-20 text-center"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready to Build Something<br/>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Extraordinary?
                </span>
              </h2>
              <p className="text-base md:text-lg text-zinc-400 mb-12 max-w-2xl mx-auto">
                Whether you require enterprise web development, advanced hardware repair, or complete digital transformation, let us architect your success.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/portfolio"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-lg shadow-white/5"
                >
                  <Briefcase className="w-5 h-5 text-zinc-600" />
                  <span>View Portfolio</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </Link>
                
                <Link 
                  href="https://wa.me/6282257660240"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#128C7E] transition-all duration-300 shadow-lg shadow-[#25D366]/10"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Start a Project</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

      </div>
    </main>
  );
}