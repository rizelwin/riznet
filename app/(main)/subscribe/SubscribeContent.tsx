'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Mail, 
  Shield, 
  GraduationCap, 
  Zap, 
  Users, 
  Newspaper, 
  TrendingUp, 
  Globe,
  CheckCircle2,
  AlertCircle,
  Star,
  ArrowRight,
  Lock,
  Sparkles,
  Code2,
  Database,
  Cpu,
  ExternalLink
} from 'lucide-react';

interface SubscriberData {
  count: number;
  profile: {
    name: string;
    avatar: string;
    bio: string;
  };
}

interface SocialPlatform {
  name: string;
  url: string;
  icon: string;
  followers: number;
  description: string;
  color: string;
}

const BENEFITS = [
  {
    title: 'Weekly Tech Insights',
    description: 'Curated articles about Next.js, TypeScript, and modern web development',
    icon: Mail,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Cybersecurity Updates',
    description: 'Latest security threats, best practices, and ethical hacking tips',
    icon: Shield,
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Exclusive Tutorials',
    description: 'In-depth guides not published on the blog, only for subscribers',
    icon: GraduationCap,
    gradient: 'from-purple-500 to-indigo-500',
  },
  {
    title: 'Early Access',
    description: 'Be the first to know about new services, features, and promotions',
    icon: Zap,
    gradient: 'from-pink-500 to-rose-500',
  },
];

const TESTIMONIALS = [
  {
    name: 'Sarah Mitchell',
    role: 'Senior Frontend Developer',
    company: 'TechCorp Solutions',
    country: 'United States',
    location: 'San Francisco, CA',
    text: 'The newsletter is packed with practical tips. I\'ve implemented so many ideas from the content and seen immediate improvements in my projects.',
    avatar: 'SM',
  },
  {
    name: 'James Anderson',
    role: 'Startup Founder & CEO',
    company: 'InnovateLabs',
    country: 'United States',
    location: 'New York, NY',
    text: 'Outstanding insights on cybersecurity and web development. The weekly emails are always worth reading. Best tech newsletter I\'m subscribed to.',
    avatar: 'JA',
  },
  {
    name: 'Emily Thompson',
    role: 'Full-Stack Developer',
    company: 'Digital Dynamics',
    country: 'United States',
    location: 'Austin, TX',
    text: 'The depth of technical content is impressive. From Next.js patterns to security best practices, every issue delivers real value.',
    avatar: 'ET',
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    company: 'Google',
    country: 'United States',
    location: 'Mountain View, CA',
    text: 'As someone working at a FAANG company, I still learn new things from this newsletter. The quality and practicality are top-notch.',
    avatar: 'MC',
  },
  {
    name: 'Rachel Williams',
    role: 'CTO',
    company: 'StartupHub Inc',
    country: 'United Kingdom',
    location: 'London, UK',
    text: 'Brilliant technical content with real-world applications. The cybersecurity insights have helped us strengthen our infrastructure significantly.',
    avatar: 'RW',
  },
  {
    name: 'David Martinez',
    role: 'Lead Developer',
    company: 'CloudScale Systems',
    country: 'Canada',
    location: 'Toronto, ON',
    text: 'Consistently high-quality content. The tutorials are well-structured and the code examples are production-ready. Highly recommended!',
    avatar: 'DM',
  },
];

const TRUST_BADGES = [
  { label: 'Active Subscribers', value: '5,000+', icon: Users, color: 'text-blue-400' },
  { label: 'Weekly Issues', value: '150+', icon: Newspaper, color: 'text-emerald-400' },
  { label: 'Avg. Open Rate', value: '68%', icon: TrendingUp, color: 'text-purple-400' },
  { label: 'Countries', value: '45+', icon: Globe, color: 'text-pink-400' },
];

const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    url: 'https://www.instagram.com/rizelwinhaner',
    name: 'Instagram',
    icon: 'instagram',
    followers: 5200,
    description: 'Daily dev tips & behind the scenes',
    color: 'from-purple-500 to-pink-500',
  },
  {
    url: 'https://www.youtube.com/@rizelwinhanerjr',
    name: 'YouTube',
    icon: 'youtube',
    followers: 19000,
    description: 'In-depth tutorials & project breakdowns',
    color: 'from-red-500 to-red-600',
  },
  {
    url: 'https://www.facebook.com/Mazrizzzzz',
    name: 'Facebook',
    icon: 'facebook',
    followers: 3800,
    description: 'Community discussions & tech news',
    color: 'from-blue-500 to-blue-600',
  },
  {
    url: 'https://www.tiktok.com/@rizelwinhaner',
    name: 'TikTok',
    icon: 'tiktok',
    followers: 8500,
    description: 'Quick tech tips & coding hacks',
    color: 'from-black to-gray-800',
  },
  {
    url: 'https://twitter.com/rizelwinhaner',
    name: 'X (Twitter)',
    icon: 'twitter',
    followers: 2100,
    description: 'Tech insights & industry news',
    color: 'from-black to-gray-900',
  },
  {
    url: 'https://wa.me/6282257660240',
    name: 'WhatsApp',
    icon: 'whatsapp',
    followers: 500,
    description: 'Direct consultation & support',
    color: 'from-green-500 to-green-600',
  },
];

const SocialCard = ({ platform }: { platform: SocialPlatform }) => {
  const [currentFollowers, setCurrentFollowers] = useState(platform.followers);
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
      className="group relative flex flex-col items-center gap-4 p-6 rounded-2xl glass border border-white/10 hover:border-indigo-500/40 hover:shadow-indigo-500/20 hover:shadow-xl transition-all duration-300 backdrop-blur-xl"
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Follow Rizelwinhaner on ${platform.name}`}
    >
      <div className="relative">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110`}>
          <Image
            src={`/icons/${platform.icon}.svg`}
            alt={`${platform.name} logo`}
            width={32}
            height={32}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
            unoptimized
          />
        </div>
        <motion.span 
          className="absolute -bottom-2 -right-2 px-2.5 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full shadow-lg border-2 border-background"
          animate={{ scale: isUpdating ? [1, 1.1, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          {formatFollowers(currentFollowers)}
        </motion.span>
      </div>

      <div className="text-center space-y-1.5">
        <div className="font-bold text-foreground text-base">{platform.name}</div>
        <div className="text-xs text-muted-foreground">{platform.description}</div>
      </div>

      <div className="w-full mt-2">
        <div className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-foreground group-hover:bg-indigo-500/20 group-hover:border-indigo-500/30 transition-all duration-300 text-center flex items-center justify-center gap-2">
          Follow
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.a>
  );
};

export default function SubscribeContent() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [subscriberData, setSubscriberData] = useState<SubscriberData | null>(null);

  useEffect(() => {
    fetch('/api/subscribers')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setSubscriberData(data.data);
        }
      })
      .catch((err) => console.error('Failed to fetch subscriber data:', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/subscribers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Thank you for subscribing!');
        setEmail('');
        
        if (subscriberData) {
          setSubscriberData({
            ...subscriberData,
            count: subscriberData.count + 1,
          });
        }
      } else {
        setStatus('error');
        setMessage(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Network error. Please check your connection and try again.');
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/20 via-background to-emerald-950/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 py-12 md:py-20 max-w-7xl relative">
        <motion.header
          className="text-center mb-16 md:mb-24"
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
            Subscribe to Our
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
              Tech Newsletter
            </span>
          </motion.h1>

          <motion.p 
            className="mt-8 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Get curated content about web development, cybersecurity, and building enterprise-grade applications 
            delivered directly to your inbox every week. No spam, unsubscribe anytime.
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
              <Database className="w-8 h-8 text-purple-400" />
            </div>
            <div className="glass rounded-2xl p-4 border border-white/10 backdrop-blur-xl">
              <Cpu className="w-8 h-8 text-pink-400" />
            </div>
          </motion.div>
        </motion.header>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <div className="glass rounded-3xl border border-white/10 backdrop-blur-2xl p-8 md:p-12 lg:p-16 shadow-2xl max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: Profile & Info */}
              <div className="space-y-8">
                <div className="flex items-center gap-5">
                  <div className="relative w-28 h-28 rounded-3xl overflow-hidden border-2 border-indigo-500/40 shadow-2xl ring-4 ring-indigo-500/20">
                    <Image
                      src="/profile.jpg"
                      alt="Rizelwinhaner — Professional Web Developer & Newsletter Author"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-foreground">Rizelwinhaner</h2>
                    <p className="text-emerald-400 text-base font-semibold mt-1">Founder & Lead Developer</p>
                    <p className="text-muted-foreground text-sm mt-2">ATEI-Certified • Next.js Specialist</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                    Why Subscribe?
                  </h3>
                  <ul className="space-y-3 text-base text-muted-foreground">
                    {[
                      'Weekly curated tech insights and tutorials',
                      'Exclusive content not published elsewhere',
                      'Early access to new tools and resources',
                      'No spam, unsubscribe anytime'
                    ].map((item, i) => (
                      <motion.li 
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {TRUST_BADGES.map((badge, i) => {
                    const Icon = badge.icon;
                    return (
                      <motion.div 
                        key={i} 
                        className="glass rounded-2xl border border-white/10 p-4 text-center backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Icon className={`w-8 h-8 ${badge.color} mx-auto mb-2`} />
                        <div className="text-2xl font-bold text-foreground">{badge.value}</div>
                        <div className="text-xs text-muted-foreground mt-1">{badge.label}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="glass rounded-3xl border border-white/10 backdrop-blur-2xl p-8 md:p-10 shadow-2xl">
                  <h3 className="text-2xl font-bold text-foreground mb-3 text-center">
                    Join {subscriberData?.count.toLocaleString() || '5,000'}+ Developers
                  </h3>
                  <p className="text-base text-muted-foreground text-center mb-8">
                    Get weekly insights delivered to your inbox
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl glass border border-white/10 bg-white/5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all backdrop-blur-xl"
                          disabled={status === 'loading'}
                          required
                        />
                      </div>
                    </div>
                    
                    <motion.button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 hover:from-indigo-600 hover:via-purple-600 hover:to-emerald-600 transition-all duration-300 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                      whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {status === 'loading' ? (
                        <>
                          <motion.div
                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Subscribing...
                        </>
                      ) : (
                        <>
                          Subscribe Now — It's Free
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </motion.button>
                  </form>

                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center backdrop-blur-xl"
                      role="status"
                      aria-live="polite"
                    >
                      <CheckCircle2 className="w-8 h-8 mx-auto mb-3" />
                      <p className="font-semibold text-lg">{message}</p>
                      <p className="text-sm mt-2 text-emerald-300/80">Check your inbox to confirm.</p>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-5 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-center backdrop-blur-xl"
                      role="alert"
                      aria-live="assertive"
                    >
                      <AlertCircle className="w-8 h-8 mx-auto mb-3" />
                      <p className="font-semibold text-lg">{message}</p>
                    </motion.div>
                  )}

                  <div className="flex items-center justify-center gap-2 mt-8 text-sm text-muted-foreground">
                    <Lock className="w-4 h-4" />
                    <span>We respect your privacy. Unsubscribe at any time.</span>
                  </div>
                  <Link href="/privacy" className="block text-center text-sm text-indigo-400 hover:text-indigo-300 underline mt-2">
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          aria-labelledby="benefits-heading"
        >
          <div className="text-center mb-12">
            <h2 id="benefits-heading" className="text-3xl md:text-4xl font-bold mb-4">
              What You'll Get
            </h2>
            <p className="text-lg text-muted-foreground">
              Exclusive content delivered weekly to your inbox
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={i}
                  className="glass rounded-2xl border border-white/10 p-6 hover:border-indigo-500/30 transition-all duration-300 backdrop-blur-xl group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          aria-labelledby="testimonials-heading"
        >
          <div className="text-center mb-12">
            <h2 id="testimonials-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Developers Worldwide
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of satisfied subscribers from 45+ countries
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={i}
                className="glass rounded-2xl border border-white/10 p-6 hover:border-emerald-500/20 transition-all duration-300 backdrop-blur-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-5 h-5 text-emerald-400 fill-emerald-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-foreground/90 leading-relaxed mb-5 italic text-sm">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground text-sm truncate">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{testimonial.role}</div>
                    <div className="text-xs text-muted-foreground truncate">{testimonial.company}</div>
                    <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                      <Globe className="w-3 h-3" />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          aria-labelledby="explore-heading"
        >
          <div className="text-center mb-12">
            <h2 id="explore-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Explore More
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover our other resources and services
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { href: '/follow', label: 'Follow on Social Media', desc: 'Daily tech content & updates', icon: Users },
              { href: '/artikel', label: 'Tech Articles', desc: 'In-depth tutorials & guides', icon: Newspaper },
              { href: '/services', label: 'Our Services', desc: 'Professional repair & development', icon: Cpu },
              { href: '/faq', label: 'FAQ', desc: 'Common questions answered', icon: CheckCircle2 },
              { href: '/reviews', label: 'Client Reviews', desc: 'See what clients say', icon: Star },
              { href: '/contact', label: 'Contact Us', desc: 'Get in touch with our team', icon: Mail },
            ].map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.div key={i} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={link.href}
                    className="glass rounded-2xl border border-white/10 p-5 hover:border-indigo-500/30 hover:shadow-xl transition-all duration-300 group block backdrop-blur-xl"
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
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
          aria-labelledby="social-heading"
        >
          <div className="text-center mb-12">
            <h2 id="social-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Connect on Social Media
            </h2>
            <p className="text-lg text-muted-foreground">
              Follow me on your favorite platform for daily tech content
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {SOCIAL_PLATFORMS.map((platform, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.9 + i * 0.1, duration: 0.5 }}
              >
                <SocialCard platform={platform} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}