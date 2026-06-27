'use client';

import { useEffect, useState, useCallback } from 'react';
import { AdSlot } from '@/components/ad-slot';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  RefreshCw,
  CheckCircle2,
  ExternalLink,
  Shield,
  Zap,
  Award,
  Users,
  MessageCircle,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface Review {
  id: string;
  rating: number;
  comment: string;
  user_name?: string;
  created_at: string;
  is_verified: boolean;
}

interface SocialPlatform {
  name: string;
  url: string;
  icon: string;
  handle: string;
  color: string;
  followers?: string;
}

function RizNetAIIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="url(#aiGradient)"
        strokeWidth="1.5"
        className="opacity-30"
      />
      <path
        d="M12 6C9.5 6 7.5 7.5 7.5 9.5C7.5 10.5 8 11.3 8.7 11.8C8.3 12.3 8 13 8 13.8C8 15.5 9.5 17 11.3 17H12.7C14.5 17 16 15.5 16 13.8C16 13 15.7 12.3 15.3 11.8C16 11.3 16.5 10.5 16.5 9.5C16.5 7.5 14.5 6 12 6Z"
        fill="url(#aiGradient)"
        className="animate-pulse"
        style={{ animationDuration: '3s' }}
      />
      <circle cx="10" cy="9" r="0.8" fill="white" />
      <circle cx="14" cy="9" r="0.8" fill="white" />
      <circle cx="12" cy="11" r="0.8" fill="white" />
      <circle cx="10" cy="13" r="0.8" fill="white" />
      <circle cx="14" cy="13" r="0.8" fill="white" />
      <line x1="10" y1="9" x2="12" y2="11" stroke="white" strokeWidth="0.5" opacity="0.6" />
      <line x1="14" y1="9" x2="12" y2="11" stroke="white" strokeWidth="0.5" opacity="0.6" />
      <line x1="12" y1="11" x2="10" y2="13" stroke="white" strokeWidth="0.5" opacity="0.6" />
      <line x1="12" y1="11" x2="14" y2="13" stroke="white" strokeWidth="0.5" opacity="0.6" />
    </svg>
  );
}

export default function ContactPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [platforms, setPlatforms] = useState<SocialPlatform[]>([]);

  const fetchReviews = useCallback(async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setIsRefreshing(true);
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'get_public_reviews' }),
        cache: 'no-store',
      });
      if (!res.ok) throw new Error('Failed to load reviews');
      const { data } = await res.json();
      const verified = (data || []).filter((r: any) => r.is_verified);
      setReviews(verified.slice(0, 5));
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Failed to load reviews:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
    const interval = setInterval(() => fetchReviews(true), 30000);
    return () => clearInterval(interval);
  }, [fetchReviews]);

  useEffect(() => {
    const socialData: SocialPlatform[] = [
      {
        name: 'Instagram',
        url: 'https://www.instagram.com/rizelwinhaner',
        icon: '/icons/instagram.svg',
        handle: '@rizelwinhaner',
        color: 'hover:from-purple-600 hover:via-pink-600 hover:to-orange-500',
        followers: '25K+',
      },
      {
        name: 'YouTube',
        url: 'https://www.youtube.com/@rizelwinhanerjr',
        icon: '/icons/youtube.svg',
        handle: '@rizelwinhanerjr',
        color: 'hover:from-red-600 hover:to-red-700',
        followers: '19,7K+',
      },
      {
        name: 'Facebook',
        url: 'https://www.facebook.com/riznetofficial',
        icon: '/icons/facebook.svg',
        handle: 'Riznet Official',
        color: 'hover:from-blue-700 hover:to-blue-800',
        followers: '5,2K+',
      },
      {
        name: 'WhatsApp',
        url: 'https://wa.me/6282257660240',
        icon: '/icons/whatsapp.svg',
        handle: '+62 822-5766-0240',
        color: 'hover:from-green-600 hover:to-green-700',
        followers: 'Fast Response',
      },
    ];
    setPlatforms(socialData);
  }, []);

  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.283794027252!2d106.82518417522202!3d-6.17511629404108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3bc5a61d2c5%3A0x6c5d2b95b641b2d2!2sJl.%20Melati%20No.10%2C%20Petojo%20Utara%2C%20Kec.%20Gambir%2C%20Kota%20Jakarta%20Pusat!5e0!3m2!1sen!2sus!4v1718912000000!5m2!1sen!2sus';

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '0.0';

  const stats = [
    { icon: Users, label: 'Happy Customers', value: '1,200+' },
    { icon: Award, label: 'Years Experience', value: '5+' },
    { icon: Zap, label: 'Avg. Response', value: '8 min' },
    { icon: Shield, label: 'Warranty', value: '60 Days' },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-blue-950 dark:to-purple-950 text-foreground relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="container mx-auto px-4 py-4 relative z-10">
        <AdSlot adSlot="1234567890" format="horizontal" />
      </div>

      <div className="container mx-auto px-4 py-12 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
            Get in Touch
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Professional repair service with guaranteed response within 8 minutes.
            We're here to help 24/7 with expert technical support.
          </p>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 rounded-3xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300">
                <stat.icon className="w-10 h-10 text-blue-600 mx-auto mb-4"/>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-20 animate-pulse" />
          <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-2xl border border-white/30 dark:border-slate-700/50 rounded-3xl p-12 text-center overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5" />
            
            <div className="relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900/50 dark:via-purple-900/50 dark:to-pink-900/50 flex items-center justify-center shadow-2xl"
              >
                <RizNetAIIcon className="w-14 h-14"/>
              </motion.div>
              
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
                AI-Powered Instant Support
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg max-w-2xl mx-auto">
                Get diagnostic suggestions in seconds with our intelligent AI assistant
              </p>
              
              <Link
                href="/help"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold py-4 px-10 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                <RizNetAIIcon className="w-6 h-6"/>
                Chat with AI Support
                <ExternalLink className="w-5 h-5"/>
              </Link>
            </div>
          </div>
        </motion.div>


        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {[
            {
              icon: Phone,
              title: 'WhatsApp',
              subtitle: 'Recommended',
              content: '+62 822-5766-0240',
              description: 'Send photos/videos of the issue for faster and more accurate diagnosis.',
              color: 'green',
              href: 'https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair.',
              delay: 0.4,
            },
            {
              icon: Mail,
              title: 'Email',
              subtitle: 'Business Inquiries',
              content: 'rizelwinhaner@gmail.com',
              description: 'For detailed inquiries, business proposals, or partnership opportunities.',
              color: 'blue',
              href: 'mailto:rizelwinhaner@gmail.com',
              delay: 0.5,
            },
            {
              icon: MapPin,
              title: 'Workshop Address',
              subtitle: 'Visit Us',
              content: 'Jl. Melati No.10, Petojo Utara',
              description: 'Kec. Gambir, Jakarta Pusat. On-site service available (≤15 km radius).',
              color: 'purple',
              href: mapEmbedUrl,
              delay: 0.6,
            },
            {
              icon: Clock,
              title: 'Operating Hours',
              subtitle: 'Always Available',
              content: '24 Hours / 7 Days a Week',
              description: 'Always available, including weekends and national holidays.',
              color: 'orange',
              href: null,
              delay: 0.7,
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: item.delay }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br from-${item.color}-500/20 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-${item.color}-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`h-8 w-8 text-${item.color}-600`} />
                </div>
                
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-bold text-2xl text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <span className={`px-3 py-1 text-xs font-bold bg-${item.color}-500/10 text-${item.color}-600 rounded-full`}>
                      {item.subtitle}
                    </span>
                  )}
                </div>
                
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`text-2xl font-bold text-${item.color}-600 hover:text-${item.color}-700 block mb-4 transition-colors`}
                  >
                    {item.content}
                  </a>
                ) : (
                  <p className={`text-2xl font-bold text-${item.color}-600 mb-4`}>
                    {item.content}
                  </p>
                )}
                
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Follow Us on Social Media
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Stay updated with our latest repairs, tips, and promotions
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {platforms.map((platform, idx) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className={`group relative overflow-hidden rounded-3xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 p-8 shadow-xl hover:shadow-2xl transition-all duration-300 ${platform.color} bg-gradient-to-br`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/90 dark:bg-slate-700/90 backdrop-blur flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Image
                      src={platform.icon}
                      alt={platform.name}
                      width={32}
                      height={32}
                      className="w-8 h-8"
                    />
                  </div>
                  
                  <h3 className="font-bold text-xl text-slate-900 dark:text-white text-center mb-2">
                    {platform.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 text-center mb-4">
                    {platform.handle}
                  </p>
                  
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {platform.followers}
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl blur-2xl" />
            <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-2xl border border-white/30 dark:border-slate-700/50 rounded-3xl p-10 shadow-2xl">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="h-8 w-8 text-green-600"/>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-2xl text-slate-900 dark:text-white mb-4">
                    Data Security Guarantee
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-lg">
                    We never access or delete your data without explicit permission. All repairs are
                    performed with strict confidentiality protocols.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {[
                      'Free Backup',
                      'Privacy Protected',
                      'Warranty Included',
                    ].map((badge, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/10 text-green-700 dark:text-green-400 text-sm font-bold border border-green-500/20"
                      >
                        <CheckCircle2 className="w-4 h-4"/>
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mb-20"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
              Find Our Workshop
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Visit us or request on-site service
            </p>
          </div>
          
          <div className="relative rounded-3xl overflow-hidden border-2 border-white/30 dark:border-slate-700/50 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 z-10 pointer-events-none" />
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="450"
              frameBorder="0"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Riz.Net Location in Central Jakarta"
              className="w-full"
            />
          </div>
        </motion.div>


        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">
                What Our Customers Say
              </h2>
              {reviews.length > 0 && (
                <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-yellow-500/30 shadow-lg">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.round(Number(avgRating))
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-bold text-yellow-600 dark:text-yellow-400">
                    {avgRating}/5
                  </span>
                </div>
              )}
            </div>
            
            <button
              onClick={() => fetchReviews(true)}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 hover:bg-white/90 dark:hover:bg-slate-800/90 text-slate-700 dark:text-slate-200 transition-all duration-300 disabled:opacity-50 font-semibold shadow-lg"
            >
              <RefreshCw className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {lastUpdate && (
            <div className="flex items-center gap-2 mb-8 text-sm text-slate-600 dark:text-slate-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur rounded-full px-4 py-2 w-fit">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>
                Last updated:{' '}
                {lastUpdate.toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </span>
              <span className="text-slate-400">• Auto-refresh every 30s</span>
            </div>
          )}

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 rounded-3xl p-8 animate-pulse">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700"/>
                    <div className="flex-1">
                      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mb-2"/>
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4"/>
                    </div>
                  </div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full mb-2"/>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"/>
                </div>
              ))}
            </div>
          ) : reviews.length > 0 ? (
            <AnimatePresence mode="popLayout">
              <div className="space-y-4">
                {reviews.map((review, idx) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                          {(review.user_name || 'P').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-lg text-slate-900 dark:text-white">
                            {review.user_name || 'Pelanggan'}
                          </p>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'text-yellow-500 fill-yellow-500'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-green-600 dark:text-green-400 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/20">
                        <CheckCircle2 className="w-4 h-4"/>
                        <span>Verified</span>
                      </div>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 italic mb-4 leading-relaxed text-lg">
                      "{review.comment}"
                    </p>
                    <p className="text-sm text-slate-500">
                      {new Date(review.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </p>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          ) : (
            <div className="text-center py-16 bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/30 dark:border-slate-700/50 rounded-3xl shadow-xl">
              <MessageCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                No reviews yet. Be the first to share your experience!
              </p>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              View All Reviews
              <ExternalLink className="w-5 h-5"/>
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 mb-16 relative z-10">
        <AdSlot adSlot="0987654321" format="responsive"/>
      </div>
    </main>
  );
}