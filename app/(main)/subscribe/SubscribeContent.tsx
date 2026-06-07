'use client';

import { Inter } from 'next/font/google';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' });

interface SocialPlatform {
  name: string;
  url: string;
  icon: string;
}

const SocialIcon = ({ platform }: { platform: SocialPlatform }) => {
  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-10 h-10 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-colors"
      whileHover={{ y: -2 }}
      aria-label={`Follow on ${platform.name}`}
    >
      <Image
        src={`/icons/${platform.icon}.svg`}
        alt={`${platform.name} logo`}
        width={20}
        height={20}
        className="text-white invert dark:invert-0"
        unoptimized
      />
    </motion.a>
  );
};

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
      
      if (cleanUrl.includes('instagram')) {
        name = 'Instagram';
        icon = 'instagram';
      } else if (cleanUrl.includes('youtube')) {
        name = 'YouTube';
        icon = 'youtube';
      } else if (cleanUrl.includes('tiktok')) {
        name = 'TikTok';
        icon = 'tiktok';
      } else if (cleanUrl.includes('facebook')) {
        name = 'Facebook';
        icon = 'facebook';
      } else if (cleanUrl.includes('wa.me')) {
        name = 'WhatsApp';
        icon = 'whatsapp';
      }
      
      return { name, url: cleanUrl, icon };
    });

    setPlatforms(parsed);
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'Hi Riz, I’m interested in your web development services. Could you send me a detailed quote based on my needs?'
    );
    window.open(`https://wa.me/6282257660240?text=${message}`, '_blank');
  };

  return (
    <div className={`min-h-screen bg-gray-950 text-white ${inter.variable} font-sans`}>
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <motion.header
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Professional Web Development
            <br/>
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-300 bg-clip-text text-transparent">
              Engineered Ethically, Built to Last
            </span>
          </h1>
          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
            Secure, scalable, and maintainable digital solutions — built with ethical practices, genuine code, and hardware-aware intelligence.
          </p>
        </motion.header>

        <motion.div
          className="flex flex-col md:flex-row items-center gap-8 mb-24 p-6 rounded-2xl bg-gray-900 border border-gray-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden border border-gray-700">
            <Image
              src="/og/foto-teknisi.webp"
              alt="RizelWinhaner — Professional Web Developer"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="text-center md:text-left space-y-3">
            <h2 className="text-2xl font-bold">RizelWinhaner</h2>
            <p className="text-emerald-400 font-medium">
              Professional Web Developer • Next.js Specialist • Cybersecurity Practitioner
            </p>
            <p className="text-gray-400 text-sm max-w-md">
              Founder of Riz.Net Official, building secure, scalable, and maintainable web applications with modern full-stack architecture since 2022. Delivering integrated software and hardware diagnostic solutions for clients worldwide, with a focus on performance, ethical security practices, and rapid turnaround.
            </p>
            <div className="flex justify-center md:justify-start gap-3 mt-2">
              {platforms.map((platform, i) => (
                <SocialIcon key={i} platform={platform}/>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, staggerChildren: 0.05 }}
        >
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={idx}
              className={`rounded-2xl p-6 border ${
                tier.highlight
                  ? 'bg-gradient-to-b from-gray-900 to-gray-950 border-emerald-500/40 ring-1 ring-emerald-500/20 relative'
                  : 'bg-gray-900 border-gray-800'
              }`}
              whileHover={{ y: -8 }}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                    Recommended
                  </span>
                </div>
              )}
              <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
              <p className="text-gray-500 text-sm mb-4">{tier.tagline}</p>
              <div className="mb-5">
                <span className="text-2xl font-bold text-emerald-400">Rp{tier.priceIDR}</span>
                <span className="text-gray-500 ml-2 text-sm">(~${tier.priceUSD})</span>
              </div>
              <ul className="space-y-2 mb-6 text-sm text-gray-300">
                {tier.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span> {feat}
                  </li>
                ))}
              </ul>
              <motion.button
                onClick={handleWhatsAppClick}
                className={`w-full py-2.5 rounded-lg font-medium transition-colors ${
                  tier.highlight
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : 'bg-gray-800 hover:bg-gray-700 text-gray-200'
                }`}
                whileTap={{ scale: 0.98 }}
              >
                {tier.cta}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            onClick={handleWhatsAppClick}
            className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold rounded-xl hover:opacity-95 transition-opacity shadow-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Your Project — Free Consultation
          </motion.button>
          <p className="text-gray-500 text-sm mt-3">
            Response within 8 minutes • Include your project scope for faster estimation
          </p>
        </motion.div>

        <footer className="mt-24 pt-8 text-center border-t border-gray-800">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()}{' '}
            <Link href="/" className="text-emerald-400 hover:underline">
              Riz.Net Official
            </Link>
            {' '} CV Rizelwinhaner Teknologi
          </p>
          <div className="mt-2 text-sm text-gray-600">
            Jl. Melati No.10, 10110 •{' '}
            <Link href="tel:+6282257660240" className="text-emerald-400">
              +62 822-5766-0240
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}