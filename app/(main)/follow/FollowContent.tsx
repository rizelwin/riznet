'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Users,
  FileText,
  Eye,
  Star,
  Globe,
  Wrench,
  Code2,
  Shield,
  Cloud,
  Database,
  Smartphone,
  Brain,
  Cpu,
  Gauge,
  Palette,
  CircuitBoard,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Play,
  Instagram,
  Youtube,
  Facebook,
  Twitter,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  Zap,
  BookOpen,
  Server,
  Lock,
  Radio,
  Layers,
  Box,
  BarChart3,
  Award,
  Target,
  Rocket,
} from 'lucide-react';

interface SocialPlatform {
  name: string;
  url: string;
  icon: string;
  followers?: number;
  description: string;
  color: string;
  isLive?: boolean;
}

interface TechStackItem {
  name: string;
  category: string;
  logo: string;
  color: string;
}

interface ContentPillar {
  title: string;
  description: string;
  icon: any;
  posts: string;
  topics: string[];
  gradient: string;
}

const TECH_STACK: TechStackItem[] = [
  { name: 'Next.js', category: 'Framework', logo: 'next.js', color: '000000' },
  { name: 'React', category: 'Library', logo: 'react', color: '61DAFB' },
  { name: 'Vue.js', category: 'Framework', logo: 'vue.js', color: '4FC08D' },
  { name: 'Angular', category: 'Framework', logo: 'angular', color: 'DD0031' },
  { name: 'Svelte', category: 'Framework', logo: 'svelte', color: 'FF3E00' },
  { name: 'Astro', category: 'Framework', logo: 'astro', color: 'BC52EE' },
  { name: 'TypeScript', category: 'Language', logo: 'typescript', color: '3178C6' },
  { name: 'JavaScript', category: 'Language', logo: 'javascript', color: 'F7DF1E' },
  { name: 'Python', category: 'Language', logo: 'python', color: '3776AB' },
  { name: 'Rust', category: 'Language', logo: 'rust', color: '000000' },
  { name: 'Go', category: 'Language', logo: 'go', color: '00ADD8' },
  { name: 'Tailwind CSS', category: 'Styling', logo: 'tailwindcss', color: '06B6D4' },
  { name: 'Sass', category: 'Styling', logo: 'sass', color: 'CC6699' },
  { name: 'Styled Components', category: 'Styling', logo: 'styledcomponents', color: 'DB7093' },
  { name: 'Node.js', category: 'Runtime', logo: 'node.js', color: '339933' },
  { name: 'Express', category: 'Backend', logo: 'express', color: '000000' },
  { name: 'NestJS', category: 'Backend', logo: 'nestjs', color: 'E0234E' },
  { name: 'FastAPI', category: 'Backend', logo: 'fastapi', color: '009688' },
  { name: 'Django', category: 'Backend', logo: 'django', color: '092E20' },
  { name: 'Laravel', category: 'Backend', logo: 'laravel', color: 'FF2D20' },
  { name: 'PostgreSQL', category: 'Database', logo: 'postgresql', color: '4169E1' },
  { name: 'MySQL', category: 'Database', logo: 'mysql', color: '4479A1' },
  { name: 'MongoDB', category: 'Database', logo: 'mongodb', color: '47A248' },
  { name: 'Redis', category: 'Database', logo: 'redis', color: 'DC382D' },
  { name: 'Supabase', category: 'Backend', logo: 'supabase', color: '3ECF8E' },
  { name: 'Firebase', category: 'Backend', logo: 'firebase', color: 'FFCA28' },
  { name: 'Prisma', category: 'ORM', logo: 'prisma', color: '2D3748' },
  { name: 'AWS', category: 'Cloud', logo: 'amazonaws', color: 'FF9900' },
  { name: 'Google Cloud', category: 'Cloud', logo: 'googlecloud', color: '4285F4' },
  { name: 'Azure', category: 'Cloud', logo: 'microsoftazure', color: '0078D4' },
  { name: 'Vercel', category: 'Deployment', logo: 'vercel', color: '000000' },
  { name: 'Netlify', category: 'Deployment', logo: 'netlify', color: '00C7B7' },
  { name: 'Docker', category: 'Container', logo: 'docker', color: '2496ED' },
  { name: 'Kubernetes', category: 'Orchestration', logo: 'kubernetes', color: '326CE5' },
  { name: 'GitHub Actions', category: 'CI/CD', logo: 'githubactions', color: '2088FF' },
  { name: 'Git', category: 'Version Control', logo: 'git', color: 'F05032' },
  { name: 'GitHub', category: 'Platform', logo: 'github', color: '181717' },
  { name: 'Figma', category: 'Design', logo: 'figma', color: 'F24E1E' },
  { name: 'Postman', category: 'API', logo: 'postman', color: 'FF6C37' },
  { name: 'GraphQL', category: 'API', logo: 'graphql', color: 'E10098' },
  { name: 'Kali Linux', category: 'Security', logo: 'kalilinux', color: '557C94' },
  { name: 'Burp Suite', category: 'Security', logo: 'portswigger', color: 'FF6633' },
  { name: 'Metasploit', category: 'Security', logo: 'metasploit', color: 'D50000' },
  { name: 'OpenAI', category: 'AI', logo: 'openai', color: '412991' },
  { name: 'TensorFlow', category: 'ML', logo: 'tensorflow', color: 'FF6F00' },
  { name: 'PyTorch', category: 'ML', logo: 'pytorch', color: 'EE4C2C' },
];

const CONTENT_PILLARS: ContentPillar[] = [
  {
    title: 'Web Development',
    description: 'Modern frameworks, React patterns, and full-stack architecture',
    icon: Code2,
    posts: '250+',
    topics: ['Next.js 16', 'React 18', 'Server Components', 'App Router'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Cybersecurity & Ethical Hacking',
    description: 'Security best practices, penetration testing, and threat analysis',
    icon: Shield,
    posts: '180+',
    topics: ['Penetration Testing', 'OWASP Top 10', 'Security Audits', 'Ethical Hacking'],
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Cloud & DevOps',
    description: 'AWS, Docker, Kubernetes, and CI/CD pipelines',
    icon: Cloud,
    posts: '150+',
    topics: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    title: 'Database & Backend',
    description: 'PostgreSQL, MongoDB, Supabase, and API design',
    icon: Database,
    posts: '200+',
    topics: ['PostgreSQL', 'MongoDB', 'Supabase', 'REST API'],
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    title: 'Mobile Development',
    description: 'React Native, Flutter, and cross-platform solutions',
    icon: Smartphone,
    posts: '120+',
    topics: ['React Native', 'Flutter', 'PWA', 'Mobile-First'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'AI & Machine Learning',
    description: 'OpenAI, TensorFlow, and AI-powered applications',
    icon: Brain,
    posts: '100+',
    topics: ['OpenAI API', 'TensorFlow', 'LLMs', 'AI Integration'],
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'System Architecture',
    description: 'Microservices, scalability, and enterprise patterns',
    icon: Layers,
    posts: '90+',
    topics: ['Microservices', 'Scalability', 'Design Patterns', 'System Design'],
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Performance Optimization',
    description: 'Core Web Vitals, caching, and speed optimization',
    icon: Gauge,
    posts: '160+',
    topics: ['Core Web Vitals', 'Caching', 'CDN', 'Lazy Loading'],
    gradient: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'UI/UX Design',
    description: 'Figma, design systems, and user experience',
    icon: Palette,
    posts: '140+',
    topics: ['Figma', 'Design Systems', 'Accessibility', 'User Research'],
    gradient: 'from-fuchsia-500 to-pink-500',
  },
  {
    title: 'Hardware Diagnostics',
    description: 'Electronics repair, PCB troubleshooting, and hardware-level debugging',
    icon: CircuitBoard,
    posts: '110+',
    topics: ['PCB Repair', 'Multimeter', 'Oscilloscope', 'SMD Soldering'],
    gradient: 'from-slate-500 to-gray-500',
  },
];

const TRUST_METRICS = [
  { value: '5,000+', label: 'Followers', icon: Users, growth: '+12%', color: 'text-blue-400', bgColor: 'from-blue-500/20 to-cyan-500/20' },
  { value: '1,500+', label: 'Posts', icon: FileText, growth: '+8%', color: 'text-emerald-400', bgColor: 'from-emerald-500/20 to-teal-500/20' },
  { value: '150K+', label: 'Monthly Views', icon: Eye, growth: '+25%', color: 'text-purple-400', bgColor: 'from-purple-500/20 to-indigo-500/20' },
  { value: '4.9/5', label: 'Engagement Rate', icon: Star, growth: '+5%', color: 'text-pink-400', bgColor: 'from-pink-500/20 to-rose-500/20' },
  { value: '45+', label: 'Countries', icon: Globe, growth: '+3', color: 'text-orange-400', bgColor: 'from-orange-500/20 to-red-500/20' },
  { value: '500+', label: 'Technologies', icon: Wrench, growth: '+50', color: 'text-cyan-400', bgColor: 'from-cyan-500/20 to-blue-500/20' },
];

const RECENT_CONTENT = [
  {
    title: 'Building Enterprise SaaS with Next.js 16 & Supabase',
    platform: 'YouTube',
    views: '12.5K views',
    date: '2 days ago',
    url: 'https://www.youtube.com/@rizelwinhanerjr',
    icon: Play,
    platformColor: 'text-red-400 bg-red-500/20',
  },
  {
    title: 'Cybersecurity Tips: Protecting Your Web Apps in 2026',
    platform: 'Instagram',
    views: '8.5K likes',
    date: '5 days ago',
    url: 'https://www.instagram.com/rizelwinhaner',
    icon: Instagram,
    platformColor: 'text-pink-400 bg-pink-500/20',
  },
  {
    title: 'Supabase vs Firebase: Complete 2026 Comparison',
    platform: 'YouTube',
    views: '15.2K views',
    date: '1 week ago',
    url: 'https://www.youtube.com/@rizelwinhanerjr',
    icon: Play,
    platformColor: 'text-red-400 bg-red-500/20',
  },
  {
    title: 'Docker for Beginners: From Zero to Hero',
    platform: 'YouTube',
    views: '9.8K views',
    date: '1 week ago',
    url: 'https://www.youtube.com/@rizelwinhanerjr',
    icon: Play,
    platformColor: 'text-red-400 bg-red-500/20',
  },
  {
    title: 'AWS Lambda Tutorial: Serverless Functions',
    platform: 'Instagram',
    views: '6.2K likes',
    date: '2 weeks ago',
    url: 'https://www.instagram.com/rizelwinhaner',
    icon: Instagram,
    platformColor: 'text-pink-400 bg-pink-500/20',
  },
  {
    title: 'React Server Components Deep Dive',
    platform: 'YouTube',
    views: '11.3K views',
    date: '2 weeks ago',
    url: 'https://www.youtube.com/@rizelwinhanerjr',
    icon: Play,
    platformColor: 'text-red-400 bg-red-500/20',
  },
];

const TechLogo = ({ tech }: { tech: TechStackItem }) => {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
        <Cpu className="w-6 h-6 text-indigo-400" />
      </div>
    );
  }

  return (
    <Image
      src={`https://cdn.simpleicons.org/${tech.logo}/${tech.color}`}
      alt={`${tech.name} logo`}
      width={48}
      height={48}
      className="w-12 h-12 object-contain"
      onError={() => setImageError(true)}
      unoptimized
      loading="lazy"
    />
  );
};

const SocialCard = ({ platform }: { platform: SocialPlatform }) => {
  const [currentFollowers, setCurrentFollowers] = useState(platform.followers || 0);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsUpdating(true);
      setCurrentFollowers(prev => prev + Math.floor(Math.random() * 3));
      setTimeout(() => setIsUpdating(false), 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatFollowers = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col items-center gap-4 p-8 rounded-3xl glass border border-white/10 hover:border-indigo-500/40 hover:shadow-indigo-500/20 hover:shadow-2xl transition-all duration-300 backdrop-blur-xl"
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Follow Rizelwinhaner on ${platform.name}`}
    >
      {platform.isLive && (
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <motion.span 
            className="text-xs font-bold text-emerald-400"
            animate={{ scale: isUpdating ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            {formatFollowers(currentFollowers)} followers
          </motion.span>
        </div>
      )}

      <div className="relative">
        <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${platform.color} flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:scale-110`}>
          <Image
            src={`/icons/${platform.icon}.svg`}
            alt={`${platform.name} logo`}
            width={40}
            height={40}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
            unoptimized
          />
        </div>
        {platform.followers && (
          <motion.span 
            className="absolute -bottom-3 -right-3 px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-full shadow-xl border-2 border-background"
            animate={{ scale: isUpdating ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            {formatFollowers(currentFollowers)}
          </motion.span>
        )}
      </div>

      <div className="text-center space-y-2">
        <div className="font-bold text-foreground text-lg">{platform.name}</div>
        <div className="text-sm text-muted-foreground">{platform.description}</div>
      </div>

      <div className="w-full mt-3">
        <div className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-foreground group-hover:bg-indigo-500/20 group-hover:border-indigo-500/30 transition-all duration-300 text-center flex items-center justify-center gap-2">
          Follow
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.a>
  );
};

export default function FollowContent() {
  const [platforms, setPlatforms] = useState<SocialPlatform[]>([]);

  useEffect(() => {
    const rawUrls: SocialPlatform[] = [
      {
        url: 'https://www.instagram.com/rizelwinhaner',
        name: 'Instagram',
        icon: 'instagram',
        followers: 5200,
        description: 'Daily dev tips & behind the scenes',
        color: 'from-purple-500 to-pink-500',
        isLive: true,
      },
      {
        url: 'https://www.youtube.com/@rizelwinhanerjr',
        name: 'YouTube',
        icon: 'youtube',
        followers: 19000,
        description: 'In-depth tutorials & project breakdowns',
        color: 'from-red-500 to-red-600',
        isLive: true,
      },
      {
        url: 'https://www.facebook.com/Mazrizzzzz',
        name: 'Facebook',
        icon: 'facebook',
        followers: 3800,
        description: 'Community discussions & tech news',
        color: 'from-blue-500 to-blue-600',
        isLive: false,
      },
      {
        url: 'https://www.tiktok.com/@rizelwinhaner',
        name: 'TikTok',
        icon: 'tiktok',
        followers: 8500,
        description: 'Quick tech tips & coding hacks',
        color: 'from-black to-gray-800',
        isLive: true,
      },
      {
        url: 'https://twitter.com/rizelwinhaner',
        name: 'X (Twitter)',
        icon: 'twitter',
        followers: 2100,
        description: 'Tech insights & industry news',
        color: 'from-black to-gray-900',
        isLive: false,
      },
      {
        url: 'https://wa.me/6282257660240',
        name: 'WhatsApp',
        icon: 'whatsapp',
        followers: 500,
        description: 'Direct consultation & support',
        color: 'from-green-500 to-green-600',
        isLive: true,
      },
    ];

    setPlatforms(rawUrls);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/20 via-background to-emerald-950/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 max-w-7xl relative">
        <motion.header
          className="text-center mb-16 md:mb-24 relative"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Follow Me for More
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
              Tech Insights & Expert Tips
            </span>
          </motion.h1>

          <motion.p 
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Daily content about web development, cybersecurity, cloud architecture, and building enterprise-grade applications. 
            Learn from real projects, get practical tips, and stay ahead with the latest tech trends.
          </motion.p>

          <motion.div 
            className="flex items-center justify-center gap-6 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Code2 className="w-8 h-8 text-indigo-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Shield className="w-8 h-8 text-emerald-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Cloud className="w-8 h-8 text-purple-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Brain className="w-8 h-8 text-pink-400" />
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            {TRUST_METRICS.map((metric, i) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-5 text-center hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-xl group"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4, scale: 1.05 }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.bgColor} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-foreground">{metric.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{metric.label}</div>
                  <div className="text-xs text-emerald-400 font-semibold mt-2 flex items-center justify-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {metric.growth}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.header>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          aria-labelledby="social-platforms-heading"
        >
          <div className="text-center mb-12">
            <h2 id="social-platforms-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Connect on Social Media
            </h2>
            <p className="text-lg text-muted-foreground">
              Follow me on your favorite platform for daily tech content
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {platforms.map((platform, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + i * 0.1, duration: 0.5 }}
              >
                <SocialCard platform={platform} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          aria-labelledby="content-pillars-heading"
        >
          <div className="text-center mb-12">
            <h2 id="content-pillars-heading" className="text-3xl md:text-4xl font-bold mb-4">
              What You'll Learn
            </h2>
            <p className="text-lg text-muted-foreground">
              10 comprehensive content pillars to level up your skills
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {CONTENT_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-6 hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-xl group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + i * 0.05, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${pillar.gradient} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{pillar.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{pillar.description}</p>
                  <div className="space-y-1.5 mb-4">
                    {pillar.topics.slice(0, 3).map((topic, j) => (
                      <div key={j} className="text-xs text-indigo-400/80 flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3" />
                        {topic}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-emerald-400 font-semibold pt-3 border-t border-white/5 flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    {pillar.posts} posts
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          aria-labelledby="tech-stack-heading"
        >
          <div className="text-center mb-12">
            <h2 id="tech-stack-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Technologies I Cover
            </h2>
            <p className="text-lg text-muted-foreground">
              In-depth tutorials and real-world projects with 45+ modern technologies
            </p>
          </div>

          <div className="space-y-10">
            {['Framework', 'Language', 'Backend', 'Database', 'Cloud', 'Security', 'AI'].map((category) => {
              const techs = TECH_STACK.filter(t => t.category === category || 
                (category === 'Cloud' && ['Cloud', 'Deployment', 'Container', 'Orchestration', 'CI/CD'].includes(t.category)) ||
                (category === 'AI' && ['AI', 'ML'].includes(t.category)) ||
                (category === 'Security' && t.category === 'Security')
              );
              
              if (techs.length === 0) return null;

              return (
                <motion.div 
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.5 }}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></span>
                    {category === 'Cloud' ? 'Cloud & DevOps' : category === 'AI' ? 'AI & Machine Learning' : category}
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                    {techs.map((tech, i) => (
                      <motion.div
                        key={i}
                        className="glass rounded-xl border border-white/10 p-4 text-center hover:border-indigo-500/30 transition-all duration-300 group cursor-pointer backdrop-blur-xl"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.7 + i * 0.02, duration: 0.3 }}
                        whileHover={{ y: -4, scale: 1.05 }}
                      >
                        <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform">
                          <TechLogo tech={tech} />
                        </div>
                        <div className="text-xs font-semibold text-foreground truncate">{tech.name}</div>
                        <div className="text-[10px] text-muted-foreground truncate">{tech.category}</div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
          aria-labelledby="recent-content-heading"
        >
          <div className="text-center mb-12">
            <h2 id="recent-content-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Recent Content
            </h2>
            <p className="text-lg text-muted-foreground">
              Check out my latest tutorials and insights
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {RECENT_CONTENT.map((content, i) => {
              const Icon = content.icon;
              return (
                <motion.a
                  key={i}
                  href={content.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-2xl border border-white/10 p-6 hover:border-emerald-500/30 hover:shadow-xl transition-all duration-300 group backdrop-blur-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.9 + i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${content.platformColor} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-xs font-semibold rounded-lg">
                      {content.platform}
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">{content.date}</span>
                  </div>
                  <h3 className="font-bold text-foreground mb-3 group-hover:text-emerald-400 transition-colors line-clamp-2 text-base">
                    {content.title}
                  </h3>
                  <div className="text-sm text-muted-foreground flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    {content.views}
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.section>

       <motion.section
  className="flex flex-col md:flex-row items-center gap-8 mb-24 p-8 md:p-12 rounded-3xl glass border border-white/10 shadow-2xl backdrop-blur-2xl"
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 2.1, duration: 0.7 }}
  aria-labelledby="profile-heading"
>
  <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-3xl overflow-hidden border-2 border-indigo-500/40 shadow-2xl flex-shrink-0 ring-4 ring-indigo-500/20">
    <Image
      src="/og/foto-teknisi.webp"
      alt="Rizelwinhaner — Professional Web Developer & Tech Content Creator"
      fill
      className="object-cover"
      priority
    />
  </div>
  <div className="text-center md:text-left space-y-4">
    <div>
      <Link 
        href="/author/rizelwinhaner" 
        className="inline-block hover:opacity-80 transition-opacity group"
      >
        <h2 id="profile-heading" className="text-3xl md:text-4xl font-bold text-foreground group-hover:text-indigo-400 transition-colors">
          Rizelwinhaner
        </h2>
      </Link>
      <p className="text-emerald-400 font-semibold text-base md:text-lg mt-1">
        ATEI-Certified Electronics Technician • Next.js Specialist • Cybersecurity Practitioner
      </p>
    </div>
    <p className="text-muted-foreground text-base max-w-2xl leading-relaxed">
      Founder of Riz.Net Official, creating educational content about web development, 
      cybersecurity, and building enterprise-grade applications. Sharing real-world experience 
      from 5,000+ client projects to help developers level up their skills.
    </p>
    <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-5">
      {['Next.js Expert', 'Cybersecurity', 'Cloud Architecture', 'Full-Stack'].map((tag, i) => (
        <span key={i} className="px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-sm font-medium text-indigo-400 backdrop-blur-xl">
          {tag}
        </span>
      ))}
    </div>
    <div className="pt-4">
      <Link
        href="/author/rizelwinhaner"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-400 font-semibold transition-all duration-300 hover:scale-105"
      >
        View Profile
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  </div>
</motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.7 }}
          aria-labelledby="explore-heading"
        >
          <div className="text-center mb-12">
            <h2 id="explore-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Explore More
            </h2>
            <p className="text-lg text-muted-foreground">
              Dive deeper into our services and resources
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { href: '/services', label: 'Our Services', desc: 'Professional repair & development', icon: Wrench },
              { href: '/artikel', label: 'Tech Articles', desc: 'In-depth tutorials & guides', icon: BookOpen },
              { href: '/faq', label: 'FAQ', desc: 'Common questions answered', icon: MessageCircle },
              { href: '/reviews', label: 'Client Reviews', desc: 'See what clients say', icon: Star },
              { href: '/contact', label: 'Contact Us', desc: 'Get in touch with our team', icon: Users },
              { href: '/subscribe', label: 'Newsletter', desc: 'Subscribe for weekly updates', icon: FileText },
            ].map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.div key={i} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={link.href}
                    className="glass rounded-2xl border border-white/10 p-6 hover:border-indigo-500/30 hover:shadow-xl transition-all duration-300 group block backdrop-blur-xl"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-6 h-6 text-indigo-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground group-hover:text-indigo-400 transition-colors flex items-center gap-2">
                          {link.label}
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{link.desc}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.7 }}
          aria-labelledby="cta-heading"
        >
          <div className="glass rounded-3xl border border-white/10 p-10 md:p-16 shadow-2xl max-w-4xl mx-auto relative overflow-hidden backdrop-blur-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-emerald-500/5 pointer-events-none" />
            <div className="relative z-10">
              <h2 id="cta-heading" className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Level Up Your Skills?
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Follow me on social media for daily tech insights, development tips, and cybersecurity best practices. 
                Join our community of 5,000+ developers and tech enthusiasts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="https://www.youtube.com/@rizelwinhanerjr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl shadow-red-500/30 hover:shadow-red-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Subscribe to YouTube channel"
                >
                  <Youtube className="w-5 h-5" />
                  Subscribe on YouTube
                </motion.a>
                <motion.a
                  href="https://www.instagram.com/rizelwinhaner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Follow on Instagram"
                >
                  <Instagram className="w-5 h-5" />
                  Follow on Instagram
                </motion.a>
              </div>
              <p className="text-muted-foreground text-base mt-8">
                Or chat directly on WhatsApp for personalized support
              </p>
              <motion.a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-emerald-400 hover:text-emerald-300 font-semibold text-base transition-colors"
                whileHover={{ scale: 1.05 }}
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </motion.a>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}