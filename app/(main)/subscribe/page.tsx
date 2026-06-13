'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

interface SocialPlatform {
  name: string;
  url: string;
  icon: string;
}

const SocialIcon = ({ platform }: { platform: SocialPlatform }) => (
  <a
    href={platform.url}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center justify-center w-10 h-10 rounded-xl glass border border-white/10 hover:border-indigo-500/40 hover:shadow-indigo-500/20 hover:shadow-lg transition-all duration-150 hover:scale-110"
    aria-label={`Follow on ${platform.name}`}
  >
    <Image
      src={`/icons/${platform.icon}.svg`}
      alt={`${platform.name} logo`}
      width={18}
      height={18}
      className="opacity-80 group-hover:opacity-100 transition-opacity"
      unoptimized
    />
  </a>
);

const PRICING_TIERS = [
  {
    name: 'Personal Site',
    tagline: 'For individuals & portfolios',
    priceIDR: '500.000',
    priceUSD: '30',
    features: [
      '1–3 static pages',
      'Mobile-responsive design',
      'Basic SEO & Open Graph',
      'WhatsApp CTA button',
      '1 month free maintenance',
    ],
    cta: 'Get Started',
    highlight: false,
    accent: 'indigo',
  },
  {
    name: 'Starter UMKM',
    tagline: 'For local shops & small businesses',
    priceIDR: '1.250.000',
    priceUSD: '75',
    features: [
      'Up to 5 pages',
      'Contact form + auto WhatsApp',
      'Google Analytics integration',
      'Weekly backup',
      'Free consultation',
    ],
    cta: 'Start Building',
    highlight: false,
    accent: 'indigo',
  },
  {
    name: 'UMKM Pro',
    tagline: 'For growing Indonesian SMEs',
    priceIDR: '2.500.000',
    priceUSD: '150',
    features: [
      '6+ dynamic pages',
      'Blog with technical articles',
      'Booking system → WhatsApp',
      'AdSense-ready',
      '2 months maintenance + daily backup',
    ],
    cta: 'Upgrade Now',
    highlight: false,
    accent: 'indigo',
  },
  {
    name: 'Business Web App',
    tagline: 'For startups & professionals',
    priceIDR: '7.500.000',
    priceUSD: '450',
    features: [
      'Next.js 16 + Supabase backend',
      'User authentication',
      'Admin dashboard',
      'Comment moderation',
      'SSL + 3 months support',
    ],
    cta: 'Request Demo',
    highlight: true,
    accent: 'emerald',
  },
  {
    name: 'Advanced SaaS',
    tagline: 'For mid-sized companies',
    priceIDR: '15.000.000',
    priceUSD: '900',
    features: [
      'Real-time data sync',
      'Role-based access control',
      'Activity audit logs',
      'AI FAQ (RizBot Lite)',
      'Basic DevOps setup',
    ],
    cta: 'See Details',
    highlight: false,
    accent: 'purple',
  },
  {
    name: 'Enterprise Platform',
    tagline: 'For corporations & institutions',
    priceIDR: '45.000.000',
    priceUSD: '2.700',
    features: [
      'Microservices architecture',
      'Custom hardware API (e.g., diagnostics)',
      '24/7 monitoring',
      '99.9% SLA',
      'CI/CD pipeline',
    ],
    cta: 'Schedule Call',
    highlight: false,
    accent: 'purple',
  },
  {
    name: 'Custom Enterprise+',
    tagline: 'Tailored solutions on demand',
    priceIDR: '100.000.000+',
    priceUSD: '6.000+',
    features: [
      'Dedicated infra (AWS / Vercel Pro)',
      'GDPR & ISO 27001 readiness',
      'On-site Jakarta support (optional)',
      'Full-stack + hardware integration',
      'Long-term partnership model',
    ],
    cta: 'Consult Now',
    highlight: false,
    accent: 'purple',
  },
];

export default function SubscribeContent() {
  const [platforms, setPlatforms] = useState<SocialPlatform[]>([]);

  useEffect(() => {
    const rawUrls = [
      'https://www.instagram.com/rizelwinhaner',
      'https://www.tiktok.com/@rizelwinhaner',
      'https://www.youtube.com/@rizelwinhanerjr',
      'https://www.facebook.com/Mazrizzzzz',
      'https://wa.me/6282257660240',
    ];

    const parsed = rawUrls.map((url): SocialPlatform => {
      const cleanUrl = url.trim();
      let name = 'Social';
      let icon = 'social';
      if (cleanUrl.includes('instagram')) { name = 'Instagram'; icon = 'instagram'; }
      else if (cleanUrl.includes('youtube')) { name = 'YouTube'; icon = 'youtube'; }
      else if (cleanUrl.includes('tiktok')) { name = 'TikTok'; icon = 'tiktok'; }
      else if (cleanUrl.includes('facebook')) { name = 'Facebook'; icon = 'facebook'; }
      else if (cleanUrl.includes('wa.me')) { name = 'WhatsApp'; icon = 'whatsapp'; }
      return { name, url: cleanUrl, icon };
    });

    setPlatforms(parsed);
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Hi Riz, I\'m interested in your web development services. Could you send me a detailed quote based on my needs?'
    );
    window.open(`https://wa.me/6282257660240?text=${message}`, '_blank');
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-7xl">
        <motion.header
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-medium text-indigo-400">Available for New Projects</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Professional Web Development
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Engineered Ethically, Built to Last
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Secure, scalable, and maintainable digital solutions — built with ethical practices, genuine code, and hardware-aware intelligence.
          </p>
        </motion.header>

        <motion.section
          className="flex flex-col md:flex-row items-center gap-8 mb-20 p-6 md:p-8 rounded-3xl glass border border-white/10 shadow-2xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.15 }}
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-indigo-500/30 shadow-xl flex-shrink-0">
            <Image
              src="/og/foto-teknisi.webp"
              alt="Rizelwinhaner — Professional Web Developer"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="text-center md:text-left space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">RizelWinhaner</h2>
            <p className="text-emerald-400 font-medium text-sm md:text-base">
              Professional Web Developer • Next.js Specialist • Cybersecurity Practitioner
            </p>
            <p className="text-muted-foreground text-sm max-w-xl leading-relaxed">
              Founder of Riz.Net Official, building secure, scalable, and maintainable web applications with modern full-stack architecture since 2022. Delivering integrated software and hardware diagnostic solutions for clients worldwide, with a focus on performance, ethical security practices, and rapid turnaround.
            </p>
            <div className="flex justify-center md:justify-start gap-3 mt-4">
              {platforms.map((platform, i) => (
                <SocialIcon key={i} platform={platform} />
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.15 }}
        >
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={idx}
              className={`group relative rounded-2xl p-6 border transition-all duration-150 flex flex-col ${
                tier.highlight
                  ? 'glass border-emerald-500/40 shadow-2xl shadow-emerald-500/10 hover:shadow-emerald-500/20 hover:border-emerald-500/60'
                  : 'glass border-white/10 hover:border-indigo-500/30 hover:shadow-indigo-500/10 shadow-lg'
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.02 * idx, duration: 0.15 }}
              whileHover={{ y: -4 }}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold rounded-full shadow-lg shadow-emerald-500/30">
                    Recommended
                  </span>
                </div>
              )}
              <h3 className="text-xl font-bold text-foreground mb-1">{tier.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{tier.tagline}</p>
              <div className="mb-5 pb-5 border-b border-white/10">
                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  Rp{tier.priceIDR}
                </span>
                <span className="text-muted-foreground ml-2 text-sm">(~${tier.priceUSD})</span>
              </div>
              <ul className="space-y-2.5 mb-6 text-sm text-foreground/80 flex-grow">
                {tier.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={handleWhatsAppClick}
                className={`w-full py-2.5 rounded-xl font-semibold transition-all duration-150 text-sm ${
                  tier.highlight
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50'
                    : 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/30 text-foreground'
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </motion.section>

        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.15 }}
        >
          <div className="glass rounded-3xl border border-white/10 p-8 md:p-12 shadow-2xl max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Ready to Build Something Great?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Get a free consultation and detailed quote within 8 minutes. Tell us about your project scope for faster estimation.
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 hover:from-indigo-600 hover:via-purple-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-150 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Start Your Project — Free Consultation
            </button>
            <p className="text-muted-foreground text-sm mt-4">
              ⚡ Average response time: <strong className="text-foreground">8 minutes</strong> via WhatsApp
            </p>
          </div>
        </motion.section>
      </div>
    </main>
  );
}