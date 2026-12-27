'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Mail, Shield, GraduationCap, Zap, Users, Newspaper, TrendingUp, Globe,
  CheckCircle2, AlertCircle, Star, ArrowRight, Lock, Code2, Database, Cpu,
  ExternalLink, Check, Crown, Building2, Rocket, Sparkles, Gift, HeartHandshake,
  HeadphonesIcon, BadgeCheck, Activity, Clock, Bell, BellRing, UserPlus, AppWindow,
  ShoppingCart, Landmark, Languages, DollarSign, Wallet, Loader2,
} from 'lucide-react';
import { useSocialFollowers } from '@/hooks/useSocialFollowers';
import { getSubscriberCount } from '@/lib/api/subscribers';
import { cartApi } from '@/lib/api/cart';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { subscribeToNewsletter } from '@/lib/actions/subscribe';

interface SocialPlatform {
  name: string; url: string; icon: string; followers: number; description: string; color: string; isLive?: boolean;
}
interface PricingPlan {
  name: string; price: string; priceIDR: string; period: string; description: string; image: string; features: string[];
  popular?: boolean; cta: string; ctaUrl: string; gradient: string; icon: any; slug: string;
}
interface TechStackItem {
  name: string; category: string; logo: string; color: string;
}
interface Translations {
  [key: string]: { [key: string]: any };
}

const translations: Translations = {
  en: {
    pageTitle: 'Subscribe to Our Tech Newsletter',
    pageSubtitle: 'Get curated content about web development, cybersecurity, and building enterprise-grade applications delivered directly to your inbox every week. No spam, unsubscribe anytime.',
    totalSubscribers: 'Total Subscribers',
    pricingTitle: 'Choose the Right Plan',
    pricingSubtitle: 'From beginners to enterprise, we have the perfect package to support your tech journey',
    guarantee: '30-day money-back guarantee',
    securePayment: 'Secure & encrypted payment',
    support247: '24/7 Support',
    whySubscribe: 'Why Subscribe?',
    benefits: ['Weekly curated tech insights and tutorials', 'Exclusive content not published elsewhere', 'Early access to new tools and resources', 'No spam, unsubscribe anytime'],
    privacyNote: 'We respect your privacy. Unsubscribe at any time.',
    privacyPolicy: 'Privacy Policy',
    whatYouGet: 'What You\'ll Get',
    techStackTitle: 'Framework & Technologies',
    techStackSubtitle: 'In-depth tutorials with 40+ modern technologies used in the industry',
    testimonialsTitle: 'Trusted by Developers Worldwide',
    testimonialsSubtitle: 'Join thousands of satisfied subscribers from 45+ countries',
    exploreMore: 'Explore More',
    connectSocial: 'Connect on Social Media',
    connectSocialSubtitle: 'Follow me on your favorite platform for daily tech content.',
    realTimeData: 'All data is real-time!',
    totalFollowers: 'Total Followers',
    updated: 'Updated',
    benefitsList: [
      { title: 'Weekly Tech Insights', description: 'Curated articles about Next.js, TypeScript, and modern web development' },
      { title: 'Cybersecurity Updates', description: 'Latest security threats, best practices, and ethical hacking tips' },
      { title: 'Exclusive Tutorials', description: 'In-depth guides not published on the blog, only for subscribers' },
      { title: 'Early Access', description: 'Be the first to know about new services, features, and promotions' },
    ],
    stats: [
      { label: 'Active Subscribers', icon: Users },
      { label: 'Weekly Issues', icon: Newspaper },
      { label: 'Avg. Open Rate', icon: TrendingUp },
      { label: 'Countries', icon: Globe },
    ],
    exploreLinks: [
      { href: '/follow', label: 'Follow on Social Media', desc: 'Daily tech content & updates', icon: Users },
      { href: '/artikel', label: 'Tech Articles', desc: 'In-depth tutorials & guides', icon: Newspaper },
      { href: '/services', label: 'Our Services', desc: 'Professional repair & development', icon: Cpu },
      { href: '/faq', label: 'FAQ', desc: 'Common questions answered', icon: CheckCircle2 },
      { href: '/reviews', label: 'Client Reviews', desc: 'See what clients say', icon: Star },
      { href: '/contact', label: 'Contact Us', desc: 'Get in touch with our team', icon: Mail },
    ],
    alreadySubscribed: 'You are already subscribed!',
    successMessage: '✓ Successfully subscribed!',
    errorMessage: 'Failed to subscribe. Please try again.',
    loading: 'Subscribing...',
    subscribe: 'Subscribe Now',
    subscribed: 'Subscribed',
    founder: 'Founder & Lead Developer',
    certified: 'ATEI-Certified • Next.js Specialist',
    cloudDevOps: 'Cloud & DevOps',
    mostPopular: 'MOST POPULAR',
    addToCart: 'Add to Cart',
    addedToCart: 'Added!',
    viewCart: 'View Cart',
    loginToAdd: 'Login to Add',
  },
  id: {
    pageTitle: 'Berlangganan Newsletter Tech Kami',
    pageSubtitle: 'Dapatkan konten kurasi tentang pengembangan web, keamanan siber, dan membangun aplikasi kelas enterprise yang dikirim langsung ke inbox Anda setiap minggu. Tanpa spam, berhenti berlangganan kapan saja.',
    totalSubscribers: 'Total Pelanggan',
    pricingTitle: 'Pilih Paket yang Sesuai',
    pricingSubtitle: 'Dari pemula hingga enterprise, kami punya paket yang tepat untuk mendukung perjalanan tech Anda',
    guarantee: 'Garansi 30 hari uang kembali',
    securePayment: 'Pembayaran aman & terenkripsi',
    support247: 'Support 24/7',
    whySubscribe: 'Mengapa Berlangganan?',
    benefits: ['Insight dan tutorial tech mingguan yang dikurasi', 'Konten eksklusif yang tidak dipublikasikan di tempat lain', 'Akses awal ke tools dan resources baru', 'Tanpa spam, berhenti berlangganan kapan saja'],
    privacyNote: 'Kami menghormati privasi Anda. Berhenti berlangganan kapan saja.',
    privacyPolicy: 'Kebijakan Privasi',
    whatYouGet: 'Yang Akan Anda Dapatkan',
    techStackTitle: 'Framework & Teknologi',
    techStackSubtitle: 'Tutorial in-depth dengan 40+ teknologi modern yang digunakan di industri',
    testimonialsTitle: 'Dipercaya Developer di Seluruh Dunia',
    testimonialsSubtitle: 'Bergabung dengan ribuan pelanggan puas dari 45+ negara',
    exploreMore: 'Jelajahi Lebih Lanjut',
    connectSocial: 'Terhubung di Media Sosial',
    connectSocialSubtitle: 'Ikuti saya di platform favorit Anda untuk konten tech harian.',
    realTimeData: 'Semua data real-time!',
    totalFollowers: 'Total Pengikut',
    updated: 'Diperbarui',
    benefitsList: [
      { title: 'Insight Tech Mingguan', description: 'Artikel kurasi tentang Next.js, TypeScript, dan pengembangan web modern' },
      { title: 'Update Keamanan Siber', description: 'Ancaman keamanan terbaru, best practices, dan tips ethical hacking' },
      { title: 'Tutorial Eksklusif', description: 'Panduan in-depth yang tidak dipublikasikan di blog, hanya untuk pelanggan' },
      { title: 'Akses Awal', description: 'Jadi yang pertama tahu tentang layanan, fitur, dan promosi baru' },
    ],
    stats: [
      { label: 'Pelanggan Aktif', icon: Users },
      { label: 'Edisi Mingguan', icon: Newspaper },
      { label: 'Rata-rata Open Rate', icon: TrendingUp },
      { label: 'Negara', icon: Globe },
    ],
    exploreLinks: [
      { href: '/follow', label: 'Ikuti di Media Sosial', desc: 'Konten tech harian & update', icon: Users },
      { href: '/artikel', label: 'Artikel Tech', desc: 'Tutorial & panduan in-depth', icon: Newspaper },
      { href: '/services', label: 'Layanan Kami', desc: 'Perbaikan & pengembangan profesional', icon: Cpu },
      { href: '/faq', label: 'FAQ', desc: 'Pertanyaan umum dijawab', icon: CheckCircle2 },
      { href: '/reviews', label: 'Review Klien', desc: 'Lihat apa kata klien', icon: Star },
      { href: '/contact', label: 'Hubungi Kami', desc: 'Hubungi tim kami', icon: Mail },
    ],
    alreadySubscribed: 'Anda sudah berlangganan!',
    successMessage: '✓ Berhasil berlangganan!',
    errorMessage: 'Gagal berlangganan. Silakan coba lagi.',
    loading: 'Mendaftar...',
    subscribe: 'Berlangganan Sekarang',
    subscribed: 'Sudah Berlangganan',
    founder: 'Founder & Lead Developer',
    certified: 'ATEI-Certified • Next.js Specialist',
    cloudDevOps: 'Cloud & DevOps',
    addToCart: 'Tambah ke Keranjang',
    addedToCart: 'Ditambahkan!',
    viewCart: 'Lihat Keranjang',
    loginToAdd: 'Login untuk Menambah',
  }
};

const BENEFITS = [
  { title: 'Weekly Tech Insights', description: 'Curated articles about Next.js, TypeScript, and modern web development', icon: Mail, gradient: 'from-blue-500 to-cyan-500' },
  { title: 'Cybersecurity Updates', description: 'Latest security threats, best practices, and ethical hacking tips', icon: Shield, gradient: 'from-emerald-500 to-teal-500' },
  { title: 'Exclusive Tutorials', description: 'In-depth guides not published on the blog, only for subscribers', icon: GraduationCap, gradient: 'from-purple-500 to-indigo-500' },
  { title: 'Early Access', description: 'Be the first to know about new services, features, and promotions', icon: Zap, gradient: 'from-pink-500 to-rose-500' },
];

const PRICING_PLANS: PricingPlan[] = [
  { name: 'Personal Site', price: 'Free', priceIDR: 'Gratis', period: 'forever', description: 'Perfect for personal branding and online portfolios', image: '/assets/personal-site.webp', features: ['1-page personal website', 'Free subdomain (.vercel.app)', 'Free hosting', 'Basic templates', 'Email support'], cta: 'Start for Free', ctaUrl: '/subscribe?plan=personal', gradient: 'from-slate-500 to-gray-500', icon: Gift, slug: 'personal' },
  { name: 'Starter Business', price: '$10', priceIDR: 'Rp 150.000', period: '/month', description: 'A cost-effective package for small businesses going digital', image: '/assets/starter.webp', features: ['3-5 page website', 'Free subdomain or custom domain setup', 'Unlimited hosting', 'Responsive design', 'WhatsApp integration', 'Basic SEO'], cta: 'Choose Starter', ctaUrl: '/subscribe?plan=starter-business', gradient: 'from-blue-500 to-cyan-500', icon: HeartHandshake, slug: 'starter-business' },
  { name: 'Business Pro', price: '$25', priceIDR: 'Rp 350.000', period: '/month', description: 'A complete solution for growing small businesses', image: '/assets/business-pro.webp', popular: true, features: ['5-10 page website', 'Premium domain included', 'Unlimited hosting + SSL', 'Basic e-commerce store', 'Payment gateway integration', 'SEO optimization', '2x monthly consultation'], cta: 'Choose Pro', ctaUrl: '/subscribe?plan=business-pro', gradient: 'from-purple-500 to-indigo-500', icon: Building2, slug: 'business-pro' },
  { name: 'Business Web App', price: '$50', priceIDR: 'Rp 750.000', period: '/month', description: 'Scalable web applications tailored for your business', image: '/assets/business-web-app.webp', features: ['Custom web application', 'Database design', 'User authentication', 'Admin dashboard', 'API integration', 'Cloud hosting', '24/7 priority support', 'Monthly maintenance'], cta: 'Choose Business', ctaUrl: '/subscribe?plan=business', gradient: 'from-indigo-500 to-purple-500', icon: AppWindow, slug: 'business' },
  { name: 'E-Commerce Pro', price: '$90', priceIDR: 'Rp 1.250.000', period: '/month', description: 'Advanced online store features to maximize your sales', image: '/assets/ecommerce-pro.webp', features: ['Unlimited products e-commerce website', 'Inventory & stock management', 'Multi-payment & logistics integration', 'Discounts, vouchers, & flash sales', 'Sales analytics & reporting', 'Marketplace & social media integration', 'Abandoned cart recovery', 'Priority WhatsApp support'], cta: 'Choose E-Commerce', ctaUrl: '/subscribe?plan=ecommerce-pro', gradient: 'from-pink-500 to-rose-500', icon: ShoppingCart, slug: 'ecommerce-pro' },
  { name: 'Advanced SaaS', price: '$150', priceIDR: 'Rp 2.500.000', period: '/month', description: 'Enterprise-grade SaaS platform for startups', image: '/assets/advanced-saas.webp', features: ['Multi-tenant architecture', 'Subscription billing', 'Advanced analytics', 'Role-based access', 'API & webhooks', 'White-label option', 'Dedicated server', 'SLA guarantee', 'Technical account manager'], cta: 'Choose SaaS', ctaUrl: '/subscribe?plan=saas', gradient: 'from-cyan-500 to-blue-500', icon: Rocket, slug: 'saas' },
  { name: 'Custom Enterprise', price: 'Custom', priceIDR: 'Custom', period: 'contact us', description: 'Tailor-made solutions for enterprise needs', image: '/assets/custom-enterprise.webp', features: ['Custom development', 'Enterprise architecture', 'Microservices', 'High availability', 'Security audit', 'Compliance support', 'On-premise option', '24/7 dedicated support', 'Training & onboarding'], cta: 'Contact Sales', ctaUrl: '/contact?plan=enterprise', gradient: 'from-amber-500 to-orange-500', icon: Crown, slug: 'enterprise' },
  { name: 'Enterprise Platform', price: 'Custom', priceIDR: 'Custom', period: 'contact us', description: 'Comprehensive platform for large corporations', image: '/assets/enterprise-platform.webp', features: ['Full-stack platform', 'Custom integrations', 'Multi-region deployment', 'Disaster recovery', 'Advanced security', 'Compliance (ISO, SOC2)', 'Dedicated infrastructure', 'Enterprise SSO', 'Custom SLA', 'On-site support'], cta: 'Consult Us', ctaUrl: '/contact?plan=enterprise-platform', gradient: 'from-emerald-500 to-teal-500', icon: Landmark, slug: 'enterprise-platform' },
];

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
  { name: 'Figma', category: 'Design', logo: 'figma', color: 'F24E1E' },
  { name: 'GraphQL', category: 'API', logo: 'graphql', color: 'E10098' },
  { name: 'Kali Linux', category: 'Security', logo: 'kalilinux', color: '557C94' },
  { name: 'OpenAI', category: 'AI', logo: 'openai', color: '412991' },
  { name: 'TensorFlow', category: 'ML', logo: 'tensorflow', color: 'FF6F00' },
];

const TESTIMONIALS = [
  { name: 'Sarah Mitchell', role: 'Senior Frontend Developer', company: 'TechCorp Solutions', country: 'United States', location: 'San Francisco, CA', text: 'The newsletter is packed with practical tips. I\'ve implemented so many ideas from the content and seen immediate improvements in my projects.', avatar: 'SM' },
  { name: 'James Anderson', role: 'Startup Founder & CEO', company: 'InnovateLabs', country: 'United States', location: 'New York, NY', text: 'Outstanding insights on cybersecurity and web development. The weekly emails are always worth reading. Best tech newsletter I\'m subscribed to.', avatar: 'JA' },
  { name: 'Emily Thompson', role: 'Full-Stack Developer', company: 'Digital Dynamics', country: 'United States', location: 'Austin, TX', text: 'The depth of technical content is impressive. From Next.js patterns to security best practices, every issue delivers real value.', avatar: 'ET' },
  { name: 'Michael Chen', role: 'Software Engineer', company: 'Google', country: 'United States', location: 'Mountain View, CA', text: 'As someone working at a FAANG company, I still learn new things from this newsletter. The quality and practicality are top-notch.', avatar: 'MC' },
  { name: 'Rachel Williams', role: 'CTO', company: 'StartupHub Inc', country: 'United Kingdom', location: 'London, UK', text: 'Brilliant technical content with real-world applications. The cybersecurity insights have helped us strengthen our infrastructure significantly.', avatar: 'RW' },
  { name: 'David Martinez', role: 'Lead Developer', company: 'CloudScale Systems', country: 'Canada', location: 'Toronto, ON', text: 'Consistently high-quality content. The tutorials are well-structured and the code examples are production-ready. Highly recommended!', avatar: 'DM' },
];

const TechLogo = ({ tech }: { tech: TechStackItem }) => {
  const [imageError, setImageError] = useState(false);
  if (imageError) return <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center"><Cpu className="w-5 h-5 text-indigo-400" /></div>;
  return (
    <Image src={`https://cdn.simpleicons.org/${tech.logo}/${tech.color}`} alt={`${tech.name} logo`} width={40} height={40} className="w-10 h-10 object-contain" onError={() => setImageError(true)} unoptimized loading="lazy" />
  );
};

const SocialCard = ({ platform, realFollowers }: { platform: SocialPlatform; realFollowers?: number }) => {
  const followers = realFollowers ?? platform.followers;
  const [isUpdating, setIsUpdating] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => { setIsUpdating(true); setTimeout(() => setIsUpdating(false), 500); }, 8000);
    return () => clearInterval(interval);
  }, []);
  const formatFollowers = (count: number) => count >= 1000000 ? `${(count / 1000000).toFixed(1)}M` : count >= 1000 ? `${(count / 1000).toFixed(1)}K` : count.toString();

  return (
    <motion.a href={platform.url} target="_blank" rel="noopener noreferrer" className="group relative flex flex-col items-center gap-4 p-6 rounded-2xl glass border border-white/10 hover:border-indigo-500/40 hover:shadow-indigo-500/20 hover:shadow-xl transition-all duration-300 backdrop-blur-xl" whileHover={{ y: -6, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {platform.isLive && <div className="absolute top-3 right-3 flex items-center gap-1.5"><span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span></div>}
      <div className="relative">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110`}>
          <Image src={`/icons/${platform.icon}.svg`} alt={`${platform.name} logo`} width={32} height={32} className="opacity-90 group-hover:opacity-100 transition-opacity" unoptimized />
        </div>
        <motion.span className="absolute -bottom-2 -right-2 px-2.5 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full shadow-lg border-2 border-background flex items-center gap-1" animate={{ scale: isUpdating ? [1, 1.1, 1] : 1 }} transition={{ duration: 0.3 }}>
          {platform.isLive && <Activity className="w-2.5 h-2.5" />}
          {formatFollowers(followers)}
        </motion.span>
      </div>
      <div className="text-center space-y-1.5">
        <div className="font-bold text-foreground text-base flex items-center justify-center gap-1.5">{platform.name}{platform.isLive && <BadgeCheck className="w-4 h-4 text-blue-400" />}</div>
        <div className="text-xs text-muted-foreground">{platform.description}</div>
      </div>
      <div className="w-full mt-2">
        <div className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-foreground group-hover:bg-indigo-500/20 group-hover:border-indigo-500/30 transition-all duration-300 text-center flex items-center justify-center gap-2">Follow <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></div>
      </div>
    </motion.a>
  );
};

const PricingCard = ({ plan, index, currency, t, onAddToCart, addingPlanId }: { plan: PricingPlan; index: number; currency: 'USD' | 'IDR'; t: any; onAddToCart: (plan: PricingPlan) => void; addingPlanId: string | null }) => {
  const Icon = plan.icon;
  const displayPrice = currency === 'USD' ? plan.price : plan.priceIDR;
  const isAdding = addingPlanId === plan.slug;
  const isCustom = plan.price === 'Custom';
  
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }} className={`relative flex flex-col rounded-3xl glass border backdrop-blur-2xl overflow-hidden transition-all duration-300 group ${plan.popular ? 'border-indigo-500/50 shadow-2xl shadow-indigo-500/20 scale-105' : 'border-white/10 hover:border-white/20'}`} whileHover={{ y: -8 }}>
      {plan.popular && <div className="absolute top-0 left-0 right-0 z-20"><div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xs font-bold text-center py-2 flex items-center justify-center gap-2"><Sparkles className="w-3.5 h-3.5" />{t.mostPopular}<Sparkles className="w-3.5 h-3.5" /></div></div>}
      <div className="relative h-40 overflow-hidden">
        <Image src={plan.image} alt={plan.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute top-4 right-4 z-10"><div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center shadow-xl`}><Icon className="w-6 h-6 text-white" /></div></div>
        <div className="absolute bottom-4 left-6 z-10"><h3 className="text-2xl font-bold text-white drop-shadow-lg">{plan.name}</h3></div>
      </div>
      <div className="flex-1 p-6 flex flex-col">
        <div className="mb-4">
          <div className="flex items-baseline gap-2"><span className="text-4xl font-bold text-foreground">{displayPrice}</span><span className="text-sm text-muted-foreground">{plan.period}</span></div>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{plan.description}</p>
        </div>
        <ul className="space-y-2.5 mb-6 flex-1">
          {plan.features.map((feature, i) => (<li key={i} className="flex items-start gap-2.5 text-sm text-foreground/90"><Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /><span>{feature}</span></li>))}
        </ul>
        <motion.button onClick={() => onAddToCart(plan)} disabled={isAdding} className={`w-full py-3.5 rounded-xl font-semibold text-center transition-all duration-300 flex items-center justify-center gap-2 ${plan.popular ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50' : 'bg-white/5 border border-white/10 text-foreground hover:bg-white/10 hover:border-white/20'} ${isAdding ? 'opacity-70 cursor-not-allowed' : ''}`} whileHover={!isAdding ? { scale: 1.02 } : {}} whileTap={!isAdding ? { scale: 0.98 } : {}}>
          {isAdding ? (<><Loader2 className="w-4 h-4 animate-spin" />{t.loading}</>) : isCustom ? (<>{plan.cta}<ArrowRight className="w-4 h-4" /></>) : (<><ShoppingCart className="w-4 h-4" />{t.addToCart}</>)}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default function SubscribeContent() {
  const router = useRouter();
  const { user } = useAuth();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [subscriberCount, setSubscriberCount] = useState<number>(0);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { stats, loading: statsLoading } = useSocialFollowers();
  const [language, setLanguage] = useState<'en' | 'id'>('en');
  const [currency, setCurrency] = useState<'USD' | 'IDR'>('USD');
  const [addingPlanId, setAddingPlanId] = useState<string | null>(null);

  const t = translations[language];

  useEffect(() => {
    getSubscriberCount().then(setSubscriberCount).catch(console.error);
    const savedEmail = localStorage.getItem('riznet_subscribed_email');
    if (savedEmail) setIsSubscribed(true);
    const savedLang = localStorage.getItem('riznet_language') as 'en' | 'id';
    if (savedLang) setLanguage(savedLang);
    const savedCurr = localStorage.getItem('riznet_currency') as 'USD' | 'IDR';
    if (savedCurr) setCurrency(savedCurr);
  }, []);

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'id' : 'en';
    setLanguage(newLang);
    localStorage.setItem('riznet_language', newLang);
  };

  const handleCurrencyToggle = () => {
    const newCurr = currency === 'USD' ? 'IDR' : 'USD';
    setCurrency(newCurr);
    localStorage.setItem('riznet_currency', newCurr);
  };

  const handleAddToCart = async (plan: PricingPlan) => {
    if (plan.price === 'Custom') { router.push(plan.ctaUrl); return; }
    if (plan.price === 'Free' || plan.priceIDR === 'Gratis') { toast.info('Free plan activated! Redirecting to dashboard...'); setTimeout(() => router.push('/dashboard'), 1500); return; }
    if (!user) {
      toast.error('Please login to add items to cart', { action: { label: 'Login', onClick: () => router.push('/login?redirect=/subscribe') } });
      return;
    }
    try {
      setAddingPlanId(plan.slug);
      await cartApi.addToCartBySlug(plan.slug, 'monthly');
      toast.success(`${plan.name} added to cart!`, { action: { label: t.viewCart, onClick: () => router.push('/cart') } });
    } catch (error: any) {
      console.error('Add to cart error:', error);
      toast.error(error.message || 'Failed to add to cart');
    } finally {
      setAddingPlanId(null);
    }
  };

  const handleAutoSubscribe = async () => {
    if (isSubscribed) {
      setMessage(t.alreadySubscribed);
      setStatus('success');
      setTimeout(() => { setStatus('idle'); setMessage(''); }, 3000);
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const autoEmail = `visitor-${Date.now()}@riznet.local`;
      
      const result = await subscribeToNewsletter(autoEmail, 'Auto Subscriber');

      if (!result.success) {
        if (result.isAlreadySubscribed) {
          setIsSubscribed(true);
          setMessage(t.alreadySubscribed);
          setStatus('success');
        } else {
          throw new Error(result.message);
        }
      } else {
        setStatus('success');
        setMessage(result.message);
        setIsSubscribed(true);
        setSubscriberCount(prev => prev + 1);
        localStorage.setItem('riznet_subscribed', 'true');
        localStorage.setItem('riznet_subscribed_at', new Date().toISOString());
      }
      
      setTimeout(() => { setStatus('idle'); setMessage(''); }, 4000);
    } catch (error: any) {
      console.error('Subscribe error:', error);
      setStatus('error');
      setMessage(error.message || t.errorMessage);
      setTimeout(() => { setStatus('idle'); setMessage(''); }, 4000);
    }
  };

  const socialPlatforms: SocialPlatform[] = [
    { url: 'https://www.instagram.com/rizelwinhaner', name: 'Instagram', icon: 'instagram', followers: stats.instagram, description: 'Daily dev tips & behind the scenes', color: 'from-purple-500 to-pink-500' },
    { url: 'https://www.youtube.com/@rizelwinhanerjr', name: 'YouTube', icon: 'youtube', followers: stats.youtube, description: 'In-depth tutorials & project breakdowns', color: 'from-red-500 to-red-600' },
    { url: 'https://www.facebook.com/Mazrizzzzz', name: 'Facebook', icon: 'facebook', followers: stats.facebook, description: 'Community discussions & tech news', color: 'from-blue-500 to-blue-600' },
    { url: 'https://www.tiktok.com/@rizelwinhaner', name: 'TikTok', icon: 'tiktok', followers: stats.tiktok, description: 'Quick tech tips & coding hacks', color: 'from-black to-gray-800' },
    { url: 'https://twitter.com/rizelwinhaner', name: 'X (Twitter)', icon: 'twitter', followers: stats.twitter, description: 'Tech insights & industry news', color: 'from-black to-gray-900' },
    { url: 'https://wa.me/6282257660240', name: 'WhatsApp', icon: 'whatsapp', followers: stats.whatsapp, description: 'Direct consultation & support', color: 'from-green-500 to-green-600' },
  ];


  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <div className="fixed inset-0 -z-10 pointer-events-none select-none">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/20 via-background to-emerald-950/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 max-w-7xl relative z-10">
        <motion.header className="text-center mb-16 md:mb-24" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <div className="flex justify-center gap-3 mb-8">
            <motion.button onClick={handleLanguageToggle} className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-xl text-sm font-semibold touch-manipulation" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Languages className="w-4 h-4 text-indigo-400" />{language === 'en' ? 'EN' : 'ID'}
            </motion.button>
            <motion.button onClick={handleCurrencyToggle} className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-xl text-sm font-semibold touch-manipulation" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              {currency === 'USD' ? <DollarSign className="w-4 h-4 text-emerald-400" /> : <Wallet className="w-4 h-4 text-emerald-400" />}{currency}
            </motion.button>
          </div>

          <motion.h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            {t.pageTitle.split('\n').map((line: string, i: number) => (<span key={i}>{i === 1 ? (<span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">{line}</span>) : line}<br /></span>))}
          </motion.h1>

          <motion.p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }}>
            {t.pageSubtitle}
          </motion.p>

          <motion.div className="inline-flex items-center gap-3 mt-8 px-8 py-4 rounded-2xl glass border border-emerald-500/40 shadow-lg shadow-emerald-500/10 backdrop-blur-xl" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.5 }}>
            <div className="relative"><div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div><div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-75"></div></div>
            <div className="flex items-baseline gap-1"><span className="text-2xl md:text-3xl font-bold text-emerald-400">{subscriberCount.toLocaleString()}</span><span className="text-emerald-400/80">+</span></div>
            <span className="text-sm font-semibold text-foreground">{t.totalSubscribers}</span>
            <Users className="w-5 h-5 text-emerald-400" />
          </motion.div>

          <motion.div className="flex items-center justify-center gap-6 mt-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl"><Code2 className="w-8 h-8 text-indigo-400" /></div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl"><Shield className="w-8 h-8 text-emerald-400" /></div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl"><Database className="w-8 h-8 text-purple-400" /></div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl"><Cpu className="w-8 h-8 text-pink-400" /></div>
          </motion.div>
        </motion.header>

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
          <div className="glass rounded-3xl border border-white/10 backdrop-blur-2xl p-8 md:p-12 lg:p-16 shadow-2xl max-w-4xl mx-auto">
            <div className="text-center space-y-8">
                <div className="flex flex-col items-center gap-6 relative w-full">
                  
                  <div className="relative group">
                    <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-2 border-indigo-500/40 shadow-2xl ring-4 ring-indigo-500/20 z-10">
                      <Image src="/assets/logo.webp" alt="Rizelwinhaner" fill className="object-cover" priority />
                    </div>
                    
                    <div className={`absolute -top-2 -left-2 w-6 h-6 rounded-full border-4 border-background flex items-center justify-center z-20 ${isSubscribed ? 'bg-emerald-500' : 'bg-gray-400'}`}>
                      {isSubscribed && <Check className="w-3.5 h-3.5 text-white"/>}
                    </div>
                  </div>

                  <div 
                    role="button"
                    tabIndex={0}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAutoSubscribe(); }}
                    onTouchEnd={(e) => { e.preventDefault(); e.stopPropagation(); handleAutoSubscribe(); }}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAutoSubscribe(); }}
                    className={`
                      relative z-[9999] cursor-pointer touch-manipulation select-none outline-none
                       mt-4 
                      -mt-4 
                      px-8 py-3 rounded-full flex items-center justify-center 
                      shadow-[0_0_30px_-4px_rgba(6,182,212,0.6)] border-2 border-white/20 
                      font-bold text-sm text-white whitespace-nowrap transition-transform duration-200 active:scale-95
                      bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500
                      ${status === 'loading' ? 'opacity-70 cursor-wait' : ''}
                    `}
                    style={{ 
                      WebkitTapHighlightColor: 'transparent',
                      transform: 'translateZ(0)',
                      backfaceVisibility: 'hidden'
                    }}
                  >
                    <span className="flex items-center gap-2 pointer-events-none">
                      {status === 'loading' ? (
                        <Loader2 className="w-4 h-4 animate-spin"/>
                      ) : isSubscribed ? (
                        <> <Check className="w-4 h-4"/> {t.subscribed} </>
                      ) : (
                        'Subscribe Me!'
                      )}
                    </span>
                  </div>

                </div>

                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground">Rizelwinhaner</h2>
                  <p className="text-emerald-400 text-base font-semibold mt-1">{t.founder}</p>
                  <p className="text-muted-foreground text-sm mt-2">{t.certified}</p>
                </div>
              </div> <div className="flex flex-col items-center gap-6">
              

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { label: t.stats[0].label, value: `${subscriberCount.toLocaleString()}+`, icon: t.stats[0].icon, color: 'text-blue-400' },
                  { label: t.stats[1].label, value: '150+', icon: t.stats[1].icon, color: 'text-emerald-400' },
                  { label: t.stats[2].label, value: '68%', icon: t.stats[2].icon, color: 'text-purple-400' },
                  { label: t.stats[3].label, value: '45+', icon: t.stats[3].icon, color: 'text-pink-400' },
                ].map((badge, i) => {
                  const Icon = badge.icon;
                  return (
                    <motion.div key={i} className="glass rounded-2xl border border-white/10 p-4 text-center backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }} whileHover={{ scale: 1.05 }}>
                      <Icon className={`w-8 h-8 ${badge.color} mx-auto mb-2`} />
                      <div className="text-2xl font-bold text-foreground">{badge.value}</div>
                      <div className="text-xs text-muted-foreground mt-1">{badge.label}</div>
                    </motion.div>
                  );
                })}
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />{t.whySubscribe}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-xl mx-auto text-left">
                  {t.benefits.map((item: string, i: number) => (
                    <motion.div key={i} className="flex items-start gap-3 text-sm text-muted-foreground" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.1, duration: 0.5 }}>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" /><span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {(status === 'success' || status === 'error') && message && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className={`p-5 rounded-2xl backdrop-blur-xl max-w-md mx-auto ${status === 'success' ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`} role="status" aria-live="polite">
                  <div className="flex items-center justify-center gap-3">
                    {status === 'success' ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                    <p className="font-semibold">{message}</p>
                  </div>
                </motion.div>
              )}

              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Lock className="w-4 h-4" /><span>{t.privacyNote}</span>
              </div>
              <Link href="/legal/privacy" className="block text-center text-sm text-indigo-400 hover:text-indigo-300 underline">{t.privacyPolicy}</Link>
            </div>
          </div>
        </motion.section>

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} aria-labelledby="pricing-heading">
          <div className="text-center mb-12">
            <h2 id="pricing-heading" className="text-3xl md:text-5xl font-bold mb-4">{t.pricingTitle}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.pricingSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {PRICING_PLANS.map((plan, i) => (<PricingCard key={i} plan={plan} index={i} currency={currency} t={t} onAddToCart={handleAddToCart} addingPlanId={addingPlanId} />))}
          </div>
          <motion.div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><Shield className="w-5 h-5 text-emerald-400" /><span>{t.guarantee}</span></div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><Lock className="w-5 h-5 text-emerald-400" /><span>{t.securePayment}</span></div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground"><HeadphonesIcon className="w-5 h-5 text-emerald-400" /><span>{t.support247}</span></div>
          </motion.div>
        </motion.section>

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.7 }} aria-labelledby="testimonials-heading">
          <div className="text-center mb-12">
            <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold mb-4">{t.testimonialsTitle}</h2>
            <p className="text-lg text-muted-foreground">{t.testimonialsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div key={i} className="glass rounded-2xl border border-white/10 p-6 hover:border-emerald-500/20 transition-all duration-300 backdrop-blur-xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 + i * 0.1, duration: 0.5 }} whileHover={{ y: -4 }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (<Star key={j} className="w-5 h-5 text-emerald-400 fill-emerald-400" aria-hidden="true" />))}
                </div>
                <p className="text-foreground/90 leading-relaxed mb-5 italic text-sm">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">{testimonial.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground text-sm truncate">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{testimonial.role}</div>
                    <div className="text-xs text-muted-foreground truncate">{testimonial.company}</div>
                    <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1"><Globe className="w-3 h-3" />{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }} aria-labelledby="benefits-heading">
          <div className="text-center mb-12">
            <h2 id="benefits-heading" className="text-3xl md:text-4xl font-bold mb-4">{t.whatYouGet}</h2>
            <p className="text-lg text-muted-foreground">{language === 'en' ? 'Exclusive content delivered weekly to your inbox' : 'Konten eksklusif dikirim mingguan ke inbox Anda'}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.benefitsList.map((benefit: any, i: number) => {
              const Icon = BENEFITS[i].icon;
              const gradient = BENEFITS[i].gradient;
              return (
                <motion.div key={i} className="glass rounded-2xl border border-white/10 p-6 hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-xl group" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + i * 0.1, duration: 0.5 }} whileHover={{ y: -8, scale: 1.02 }}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}><Icon className="w-full h-full text-white" /></div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.7 }} aria-labelledby="tech-stack-heading">
          <div className="text-center mb-12">
            <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-semibold mb-4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Code2 className="w-4 h-4" />{language === 'en' ? 'Tech Stack' : 'Tech Stack'}
            </motion.div>
            <h2 id="tech-stack-heading" className="text-3xl md:text-5xl font-bold mb-4">
              {t.techStackTitle.split(' & ')[0]}{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">& {t.techStackTitle.split(' & ')[1]}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.techStackSubtitle}</p>
          </div>
          <div className="space-y-10">
            {['Framework', 'Language', 'Backend', 'Database', 'Cloud'].map((category) => {
              const techs = TECH_STACK.filter(t => t.category === category || (category === 'Cloud' && ['Cloud', 'Deployment', 'Container', 'Orchestration', 'CI/CD'].includes(t.category)));
              if (techs.length === 0) return null;
              return (
                <motion.div key={category} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.5 }}>
                  <h3 className="text-lg font-semibold text-foreground mb-5 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></span>
                    {category === 'Cloud' ? t.cloudDevOps : category}
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                    {techs.map((tech, i) => (
                      <motion.div key={i} className="glass rounded-xl border border-white/10 p-4 text-center hover:border-indigo-500/30 transition-all duration-300 group cursor-pointer backdrop-blur-xl" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5 + i * 0.02, duration: 0.3 }} whileHover={{ y: -4, scale: 1.05 }}>
                        <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform"><TechLogo tech={tech} /></div>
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

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.7 }} aria-labelledby="explore-heading">
          <div className="text-center mb-12">
            <h2 id="explore-heading" className="text-3xl md:text-4xl font-bold mb-4">{t.exploreMore}</h2>
            <p className="text-lg text-muted-foreground">{language === 'en' ? 'Discover our other resources and services' : 'Temukan resource dan layanan kami lainnya'}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.exploreLinks.map((link: any, i: number) => {
              const Icon = link.icon;
              return (
                <motion.div key={i} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href={link.href} className="glass rounded-2xl border border-white/10 p-5 hover:border-indigo-500/30 hover:shadow-xl transition-all duration-300 group block backdrop-blur-xl">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"><Icon className="w-6 h-6 text-indigo-400" /></div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground group-hover:text-indigo-400 transition-colors flex items-center gap-2">{link.label}<ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></h3>
                        <p className="text-sm text-muted-foreground mt-1">{link.desc}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section className="mb-24" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.7 }} aria-labelledby="social-heading">
          <div className="text-center mb-12">
            <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-sm font-semibold mb-4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <Activity className="w-4 h-4" />{language === 'en' ? 'Real-Time Stats' : 'Statistik Real-Time'}
            </motion.div>
            <h2 id="social-heading" className="text-3xl md:text-5xl font-bold mb-4">
              {t.connectSocial.split(' ')[0]}{' '}
              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">{t.connectSocial.split(' ').slice(1).join(' ')}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.connectSocialSubtitle} <span className="text-emerald-400 font-semibold">{t.realTimeData}</span>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {socialPlatforms.map((platform, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1 + i * 0.1, duration: 0.5 }}>
                <SocialCard platform={platform} />
              </motion.div>
            ))}
          </div>
          <motion.div className="mt-12 glass rounded-2xl border border-white/10 p-6 max-w-3xl mx-auto backdrop-blur-xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8 }}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center"><Users className="w-5 h-5 text-white" /></div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.totalFollowers}</div>
                  <div className="text-xl font-bold text-foreground">{!statsLoading ? stats.total.toLocaleString() : '...'}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                <span>{t.updated} {!statsLoading ? new Date(stats.lastUpdated).toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US') : '...'}</span>
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}