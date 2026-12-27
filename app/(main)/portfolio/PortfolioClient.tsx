'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowUpRight, CheckCircle2, Star, Zap, Globe, Shield, 
  Code2, Terminal, Cpu, Database, Cloud, Brain, Layers,
  Server, Lock, Sparkles, TrendingUp, Award, Users,
  ChevronRight, Play, Github, Linkedin, Twitter
} from 'lucide-react';


const ENTERPRISE_PROJECTS = [
  {
    id: '01',
    title: 'Global SaaS Analytics Platform',
    description: 'Real-time data processing dashboard handling 1M+ events/sec using Next.js, Kafka, and ClickHouse.',
    tags: ['Next.js', 'TypeScript', 'Kafka', 'AWS'],
    metric: '99.99% Uptime',
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    category: 'SaaS Platform',
    year: '2026',
    impact: '400% Performance Boost',
  },
  {
    id: '02',
    title: 'Enterprise E-Commerce Ecosystem',
    description: 'Headless commerce architecture with microservices, supporting multi-region deployment and 50k+ concurrent users.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    metric: '300% ROI Increase',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    category: 'E-Commerce',
    year: '2026',
    impact: '$2.5M Revenue Generated',
  },
  {
    id: '03',
    title: 'Cybersecurity Threat Intelligence',
    description: 'AI-powered vulnerability scanner and automated patching system for corporate infrastructure.',
    tags: ['Python', 'FastAPI', 'TensorFlow', 'Docker'],
    metric: 'Zero-Day Detection',
    gradient: 'from-pink-500 via-rose-500 to-red-500',
    category: 'Security',
    year: '2025',
    impact: '10K+ Threats Blocked Daily',
  },
  {
    id: '04',
    title: 'AI-Powered Customer Intelligence',
    description: 'Machine learning platform processing 10M+ customer interactions daily with real-time sentiment analysis.',
    tags: ['Python', 'PyTorch', 'Kubernetes', 'GCP'],
    metric: '95% Accuracy Rate',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    category: 'Artificial Intelligence',
    year: '2025',
    impact: '60% Cost Reduction',
  },
  {
    id: '05',
    title: 'Global Payment Infrastructure',
    description: 'Distributed payment processing system handling $50M+ monthly transactions across 45 countries.',
    tags: ['Rust', 'PostgreSQL', 'Redis', 'AWS'],
    metric: '<50ms Latency',
    gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
    category: 'FinTech',
    year: '2025',
    impact: '99.999% Reliability',
  },
  {
    id: '06',
    title: 'Smart City IoT Platform',
    description: 'Connected infrastructure managing 100K+ IoT devices with real-time monitoring and predictive maintenance.',
    tags: ['Go', 'MQTT', 'InfluxDB', 'Azure'],
    metric: '100K+ Devices',
    gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
    category: 'IoT',
    year: '2024',
    impact: '30% Energy Savings',
  },
];

const TECH_STACK = [
  { name: 'Next.js', category: 'Frontend', logo: 'nextdotjs', color: '000000' },
  { name: 'React', category: 'Frontend', logo: 'react', color: '61DAFB' },
  { name: 'Vue.js', category: 'Frontend', logo: 'vuedotjs', color: '4FC08D' },
  { name: 'Nuxt', category: 'Frontend', logo: 'nuxtdotjs', color: '00DC82' },
  { name: 'Svelte', category: 'Frontend', logo: 'svelte', color: 'FF3E00' },
  { name: 'Angular', category: 'Frontend', logo: 'angular', color: 'DD0031' },
  { name: 'Astro', category: 'Frontend', logo: 'astro', color: 'BC52EE' },
  { name: 'Remix', category: 'Frontend', logo: 'remix', color: '121212' },
  { name: 'SolidJS', category: 'Frontend', logo: 'solid', color: '2C4F7C' },
  { name: 'Qwik', category: 'Frontend', logo: 'qwik', color: 'AC7EF4' },
  
  { name: 'TanStack Start', category: 'Frontend', logo: 'tanstack', color: 'F23B3B' }, 
  { name: 'Vite', category: 'Build Tool', logo: 'vite', color: '646CFF' },
  { name: 'TanStack Query', category: 'Frontend', logo: 'tanstack', color: 'FF4154' },
  { name: 'React Router', category: 'Frontend', logo: 'reactrouter', color: 'CA4245' },
  { name: 'Tailwind CSS', category: 'Frontend', logo: 'tailwindcss', color: '06B6D4' },
  { name: 'Framer Motion', category: 'Frontend', logo: 'framer', color: '0055FF' },

  
  { name: 'Node.js', category: 'Backend', logo: 'nodedotjs', color: '339933' },
  { name: 'Bun', category: 'Backend', logo: 'bun', color: '000000' },
  { name: 'Deno', category: 'Backend', logo: 'deno', color: '000000' },
  { name: 'Python', category: 'Backend', logo: 'python', color: '3776AB' },
  { name: 'FastAPI', category: 'Backend', logo: 'fastapi', color: '009688' },
  { name: 'Django', category: 'Backend', logo: 'django', color: '092E20' },
  { name: 'Go', category: 'Backend', logo: 'go', color: '00ADD8' },
  { name: 'Rust', category: 'Backend', logo: 'rust', color: '000000' },
  { name: 'Java', category: 'Backend', logo: 'openjdk', color: '007396' },
  { name: 'Spring Boot', category: 'Backend', logo: 'springboot', color: '6DB33F' },
  { name: 'C#', category: 'Backend', logo: 'csharp', color: '239120' },
  { name: 'Laravel', category: 'Backend', logo: 'laravel', color: 'FF2D20' },
  { name: 'NestJS', category: 'Backend', logo: 'nestjs', color: 'E0234E' },
  { name: 'Express', category: 'Backend', logo: 'express', color: '000000' },
  
  { name: 'PostgreSQL', category: 'Database', logo: 'postgresql', color: '4169E1' },
  { name: 'MySQL', category: 'Database', logo: 'mysql', color: '4479A1' },
  { name: 'MongoDB', category: 'Database', logo: 'mongodb', color: '47A248' },
  { name: 'Redis', category: 'Database', logo: 'redis', color: 'DC382D' },
  { name: 'Supabase', category: 'Database', logo: 'supabase', color: '3ECF8E' },
  { name: 'Firebase', category: 'Database', logo: 'firebase', color: 'FFCA28' },
  { name: 'Prisma', category: 'Database', logo: 'prisma', color: '2D3748' },
  { name: 'Drizzle', category: 'Database', logo: 'drizzle', color: 'C5F74F' },
  { name: 'Elasticsearch', category: 'Database', logo: 'elasticsearch', color: '005571' },
  { name: 'Neo4j', category: 'Database', logo: 'neo4j', color: '008CC1' },
  { name: 'ClickHouse', category: 'Database', logo: 'clickhouse', color: 'FFCC00' },
  { name: 'InfluxDB', category: 'Database', logo: 'influxdb', color: '22ADF6' },
  
  { name: 'AWS', category: 'Cloud', logo: 'amazonaws', color: 'FF9900' },
  { name: 'Google Cloud', category: 'Cloud', logo: 'googlecloud', color: '4285F4' },
  { name: 'Azure', category: 'Cloud', logo: 'microsoftazure', color: '0078D4' },
  { name: 'Vercel', category: 'Cloud', logo: 'vercel', color: '000000' },
  { name: 'Docker', category: 'Cloud', logo: 'docker', color: '2496ED' },
  { name: 'Kubernetes', category: 'Cloud', logo: 'kubernetes', color: '326CE5' },
  { name: 'Terraform', category: 'Cloud', logo: 'terraform', color: '844FBA' },
  { name: 'GitHub Actions', category: 'Cloud', logo: 'githubactions', color: '2088FF' },
  { name: 'GitLab CI', category: 'Cloud', logo: 'gitlab', color: 'FC6D26' },
  { name: 'Prometheus', category: 'Cloud', logo: 'prometheus', color: 'E6522C' },
  { name: 'Grafana', category: 'Cloud', logo: 'grafana', color: 'F46800' },
  { name: 'Cloudflare', category: 'Cloud', logo: 'cloudflare', color: 'F38020' },
  
  { name: 'React Native', category: 'Mobile', logo: 'react', color: '61DAFB' },
  { name: 'Flutter', category: 'Mobile', logo: 'flutter', color: '02569B' },
  { name: 'Expo', category: 'Mobile', logo: 'expo', color: '000020' },
  { name: 'Capacitor', category: 'Mobile', logo: 'capacitor', color: '119EFF' },
  { name: 'Swift', category: 'Mobile', logo: 'swift', color: 'F05138' },
  { name: 'Kotlin', category: 'Mobile', logo: 'kotlin', color: '7F52FF' },
  
  { name: 'OpenAI', category: 'AI', logo: 'openai', color: '412991' },
  { name: 'TensorFlow', category: 'AI', logo: 'tensorflow', color: 'FF6F00' },
  { name: 'PyTorch', category: 'AI', logo: 'pytorch', color: 'EE4C2C' },
  { name: 'LangChain', category: 'AI', logo: 'langchain', color: '1C3C3C' },
  { name: 'Hugging Face', category: 'AI', logo: 'huggingface', color: 'FFD21E' },
  { name: 'Kali Linux', category: 'Security', logo: 'kalilinux', color: '557C94' },
  { name: 'OWASP', category: 'Security', logo: 'owasp', color: '000000' },
  { name: 'Burp Suite', category: 'Security', logo: 'burpsuite', color: 'FF6633' },
];


const GLOBAL_CLIENTS = [
  { name: 'TechCorp Global', industry: 'Technology', region: 'USA' },
  { name: 'Nexus Dynamics', industry: 'Aerospace', region: 'Germany' },
  { name: 'Quantum Leap', industry: 'FinTech', region: 'Singapore' },
  { name: 'Digital Horizon', industry: 'E-Commerce', region: 'UK' },
  { name: 'CloudScale Systems', industry: 'SaaS', region: 'Canada' },
  { name: 'InnovateLabs', industry: 'AI/ML', region: 'Japan' },
];


const AWARDS = [
  { title: 'Top 1% Developer', organization: 'GitHub Global', year: '2026' },
  { title: 'Best Enterprise Solution', organization: 'Tech Awards Asia', year: '2025' },
  { title: 'Innovation Excellence', organization: 'DevCon International', year: '2025' },
  { title: 'Security Champion', organization: 'OWASP Foundation', year: '2024' },
];

const TechBadge = ({ tech }: { tech: { name: string; logo: string; color: string } }) => {
  const [imageError, setImageError] = useState(false);
  
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.05 }}
      className="group relative flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.2] hover:bg-white/[0.06] transition-all duration-500 backdrop-blur-sm cursor-default"
    >
      <div className="relative w-12 h-12 flex items-center justify-center">
        {!imageError ? (
          <Image 
            src={`https://cdn.simpleicons.org/${tech.logo}/${tech.color}`} 
            alt={tech.name}
            width={48}
            height={48}
            className="w-10 h-10 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500"
            unoptimized
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
            <Code2 className="w-5 h-5 text-indigo-400" />
          </div>
        )}
      </div>
      <span className="text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors duration-300 text-center">
        {tech.name}
      </span>
    </motion.div>
  );
};


const ProjectCard = ({ project, index }: { project: typeof ENTERPRISE_PROJECTS[0]; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
    >
      <div className="relative h-full rounded-3xl bg-zinc-900/40 border border-white/[0.08] overflow-hidden backdrop-blur-xl hover:border-white/[0.15] transition-all duration-500">
        <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
        
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b ${project.gradient} opacity-5 group-hover:opacity-10 blur-3xl transition-opacity duration-700`} />
        
        <div className="relative p-8 md:p-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2">
                {project.category} — {project.year}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight group-hover:text-zinc-100 transition-colors">
                {project.title}
              </h3>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 45 }}
              className="flex-shrink-0 ml-4"
            >
              <ArrowUpRight className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors duration-300" />
            </motion.div>
          </div>
          
          <p className="text-zinc-400 leading-relaxed mb-8 text-base">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, idx) => (
              <span 
                key={idx} 
                className="px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-zinc-300 hover:bg-white/[0.1] hover:border-white/[0.2] transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-3 pt-6 border-t border-white/[0.06]">
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping opacity-75" />
            </div>
            <span className="text-sm font-semibold text-emerald-400">
              {project.metric}
            </span>
            <span className="text-zinc-600 mx-2">•</span>
            <span className="text-sm text-zinc-500">
              {project.impact}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration, hasStarted]);

  return (
    <div ref={ref} className="text-5xl md:text-7xl font-bold text-white tabular-nums">
      {count.toLocaleString()}{suffix}
    </div>
  );
};


export default function PortfolioClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <main ref={containerRef} className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0"
        >
          <div className="absolute top-[-20%] left-[-10%] w-[60rem] h-[60rem] bg-blue-600/10 rounded-full blur-[180px] animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[60rem] h-[60rem] bg-purple-600/10 rounded-full blur-[180px] animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[40rem] h-[40rem] bg-emerald-600/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '4s' }} />
          
          <div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '100px 100px'
            }}
          />
          
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay" />
        </motion.div>
      </div>


      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
            </motion.div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-8">
              <span className="block text-white">Architecting</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                Digital Excellence
              </span>
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-12">
              I'm <span className="text-white font-semibold">Rizelwinhaner</span>, a full-stack architect building 
              enterprise-grade digital ecosystems for Fortune 500 companies and global startups. 
              Specializing in scalable architectures, AI integration, and cybersecurity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-2xl shadow-white/10"
              >
                Start a Project
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.a>
              <motion.a
                href="/demo"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/[0.05] border border-white/[0.1] text-white font-semibold hover:bg-white/[0.1] transition-all duration-300 backdrop-blur-xl"
              >
                View Projects
                <ChevronRight className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Global Impact at Scale
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Delivering measurable results for enterprises across 15+ countries
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: 50, suffix: '+', label: 'Global Clients', icon: Globe },
              { value: 99, suffix: '.99%', label: 'Uptime Guarantee', icon: Shield },
              { value: 60, suffix: '+', label: 'Technologies Mastered', icon: Code2 },
              { value: 5, suffix: '+', label: 'Years Experience', icon: Zap },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center group"
              >
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                <div className="text-sm text-zinc-500 uppercase tracking-wider mt-2 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="relative z-10 py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Enterprise Projects
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Architectures designed for scale, security, and unparalleled performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {ENTERPRISE_PROJECTS.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              60+ Technologies Mastered
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              The comprehensive toolkit for building world-class digital products
            </p>
          </motion.div>

          <div className="space-y-16">
            {['Frontend', 'Backend', 'Database', 'Cloud', 'Mobile', 'AI'].map((category, catIndex) => {
              const techs = TECH_STACK.filter(t => t.category === category);
              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.1, duration: 0.6 }}
                >
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                    <div className="w-1.5 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
                    {category}
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                    {techs.map((tech, techIndex) => (
                      <TechBadge key={techIndex} tech={tech} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Global Clients
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
              Partnering with industry leaders across continents
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GLOBAL_CLIENTS.map((client, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-500 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/[0.1] flex items-center justify-center">
                    <Globe className="w-6 h-6 text-blue-400" />
                  </div>
                  <span className="text-xs text-zinc-500 uppercase tracking-wider">
                    {client.region}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {client.name}
                </h3>
                <p className="text-zinc-400 text-sm">
                  {client.industry}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Awards & Achievements
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AWARDS.map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="p-8 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/[0.08] hover:border-yellow-500/30 transition-all duration-500 backdrop-blur-xl group"
              >
                <Award className="w-10 h-10 text-yellow-500 mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-bold text-white mb-2">
                  {award.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-3">
                  {award.organization}
                </p>
                <span className="text-xs text-zinc-500 uppercase tracking-wider">
                  {award.year}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Trusted by Industry Leaders
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: 'Alex Rivera',
                role: 'CTO',
                company: 'Nexus Dynamics',
                location: 'Germany',
                text: 'Rizelwinhaner doesn\'t just write code; he architects solutions. Our platform\'s performance improved by 400% after his optimization. The most reliable developer we\'ve worked with.',
                avatar: 'AR',
              },
              {
                name: 'Sarah Chen',
                role: 'Founder & CEO',
                company: 'Quantum Leap',
                location: 'Singapore',
                text: 'The depth of technical expertise is unmatched. From cloud architecture to cybersecurity, Rizelwinhaner delivered a solution that exceeded all expectations. Truly world-class.',
                avatar: 'SC',
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-lg text-zinc-300 leading-relaxed mb-8 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 pt-6 border-t border-white/[0.06]">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-zinc-400">{testimonial.role}, {testimonial.company}</div>
                    <div className="text-xs text-zinc-500 mt-1">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2rem] overflow-hidden border border-white/[0.1] bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-xl p-12 md:p-20 text-center"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Ready to Build the<br/>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Next Unicorn?
                </span>
              </h2>
              <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
                Whether you need a high-performance web application, secure cloud infrastructure, 
                or complete digital transformation — let's architect something extraordinary together.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-all duration-300 shadow-2xl shadow-white/10"
                >
                  <Terminal className="w-5 h-5" />
                  Start a Project
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.a>
                <motion.a
                  href="/services"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/[0.05] border border-white/[0.1] text-white font-semibold hover:bg-white/[0.1] transition-all duration-300"
                >
                  View Services
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </main>
  );
}