// app/HomeClient.tsx
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { AdSlot } from '@/components/ad-slot';
import FallbackImage from '@/components/fallback-image';
import Image from 'next/image';

const topArticles = [
  {
    title: 'Why Your Phone Restarts by Itself — Causes & Fixes (480+ Cases Analyzed)',
    slug: 'penyebab-hp-restart-sendiri-dan-solusinya',
    excerpt: '72% of cases are due to swollen batteries or power IC failure — not software. Insights from 480+ repaired devices.',
    image: '/og/penyebab-hp-restart-sendiri-dan-solusinya.jpg',
  },
  {
    title: 'How to Fix an Overheating Laptop — Without Replacing the Motherboard',
    slug: 'cara-atasi-laptop-cepat-panas-overheating',
    excerpt: 'Overheating causes 78% of premature motherboard failures. Learn thermal management techniques that work.',
    image: '/og/cara-atasi-laptop-cepat-panas-overheating.jpg',
  },
  {
    title: 'Slow Home Wi-Fi? 79% of Issues Aren’t Your ISP — Here’s How to Fix It',
    slug: 'cara-percepat-koneksi-wifi-di-rumah',
    excerpt: 'Router misconfiguration, channel congestion, or device overload—not your internet plan—are usually the culprits.',
    image: '/og/cara-percepat-koneksi-wifi-di-rumah.jpg',
  },
  {
    title: 'Phone Lagging in Mobile Games? Optimized PUBG & MLBB Settings (2025)',
    slug: 'cara-atasi-hp-nge-lag-saat-main-game',
    excerpt: 'Non-root performance tweaks: thermal control, background process limits, and RAM prioritization for up to 2x FPS.',
    image: '/og/cara-atasi-hp-nge-lag-saat-main-game.jpg',
  },
];

const latestNews = [
  {
    date: 'Dec 20, 2025',
    title: 'Why Your Phone Restarts by Itself',
    slug: 'penyebab-hp-restart-sendiri-dan-solusinya',
    ogImage: '/og/penyebab-hp-restart-sendiri-dan-solusinya.jpg',
  },
  {
    date: 'Dec 18, 2025',
    title: 'Fixing Laptop Overheating',
    slug: 'cara-atasi-laptop-cepat-panas-overheating',
    ogImage: '/og/cara-atasi-laptop-cepat-panas-overheating.jpg',
  },
  {
    date: 'Dec 15, 2025',
    title: 'Windows 11 24H2 Officially Released',
    slug: 'windows-11-24h2-fitur-resmi-microsoft',
    ogImage: '/og/windows-11-24h2-fitur-resmi-microsoft.jpg',
  },
];

export default function HomeClient() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-20">
      <motion.header
        className="hero text-center mb-12 py-14 px-4 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Professional Phone, Laptop & PC Repair
          </motion.h1>
          <motion.p
            className="text-lg max-w-2xl mx-auto opacity-95 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <strong>ATEI-certified technician</strong> • Free diagnostics • Genuine OEM parts • 30-day warranty
          </motion.p>
        </div>
      </motion.header>

      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <AdSlot adSlot="5780382954" format="horizontal"/>
        </motion.div>

        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-6 text-foreground">About Riz.Net</h2>
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <motion.div
                className="w-full md:w-1/3 flex justify-center relative"
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <FallbackImage
                  src="/og/foto-teknisi.webp"
                  alt="Rizelwinhaner — ATEI-Certified Electronics Technician"
                  width={192}
                  height={192}
                  className="w-48 h-48 object-cover rounded-full shadow-lg border-4 border-white dark:border-gray-800"
                  fallbackType="avatar"
                  nameInitial="R"
                />
                <motion.span
                  className="absolute -bottom-2 right-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200 font-semibold px-3 py-1 rounded-full text-xs shadow-md"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  ATEI Certified
                </motion.span>
              </motion.div>

              <div className="w-full md:w-2/3 space-y-5 text-foreground">
                <motion.p
                  className="text-lg leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <strong>Rizelwinhaner</strong> is a certified electronics technician and member of the{' '}
                  <em>Asosiasi Teknisi Elektronika Indonesia (ATEI)</em>—Indonesia’s nationally recognized professional body for electronics service engineers.
                </motion.p>

                <motion.p
                  className="leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0 }}
                >
                  Since 2024, we’ve successfully repaired over <strong>1,200+ devices</strong> using ESD-safe practices and professional-grade tools:
                </motion.p>

                <motion.div className="flex flex-wrap gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
                  {[
                    'DC Power Load Analyzers',
                    'Precision BGA Rework Stations',
                    'Oscilloscopes & Logic Analyzers',
                    'Thermal Imaging & Micro-Soldering Rigs',
                  ].map((tool, i) => (
                    <motion.span
                      key={i}
                      className="px-3 py-1.5 bg-muted/40 dark:bg-muted/30 rounded-lg text-sm border border-border"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.15 + i * 0.05 }}
                    >
                      {tool}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.p
                  className="leading-relaxed"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                >
                  Every service includes <strong>free diagnostics</strong>, <strong>transparent pricing</strong>, <strong>30-day warranty</strong>, and{' '}
                  <strong>encrypted data backup</strong> (deleted after 7 days).
                </motion.p>

                <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                  {[
                    { icon: '✓', text: 'On-site & in-shop service within 15 km of Central Jakarta' },
                    { icon: '✓', text: 'Most repairs completed in 60–120 minutes' },
                    { icon: '✓', text: 'Free WhatsApp consultation — avg. 8-min response' },
                    { icon: '✓', text: 'Data encrypted & auto-deleted after 7 days' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.55 + i * 0.05 }}
                    >
                      <span className="mt-0.5 text-emerald-600 dark:text-emerald-400 font-bold">{item.icon}</span>
                      <span className="text-foreground">{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.p
                  className="mt-6 pt-4 border-t border-border text-muted-foreground italic"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.8 }}
                >
                  In an age of planned obsolescence, professional repair is an act of sustainability, security, and respect—for both your devices and the planet.
                </motion.p>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.div className="my-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>
          <AdSlot adSlot="5780382954" format="rectangle" />
        </motion.div>

        <motion.section className="mb-16" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.0 }}>
          <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Technical Articles & Repair Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {topArticles.map((article, i) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.1 + i * 0.1 }}
                whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                className="overflow-hidden rounded-xl"
              >
                <Link href={`/${article.slug}`} className="block group">
                  <div className="h-44 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading={i < 2 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <div className="p-5 bg-card border border-border">
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3">{article.excerpt}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>


        <motion.section className="mb-12" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6 }}>
          <h2 className="text-2xl font-bold mb-6 text-foreground">Latest Updates</h2>
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
            <div className="bg-muted/30 px-5 py-4 border-b border-border">
              <h3 className="font-semibold text-lg">News & Tech Insights</h3>
            </div>
            <div className="divide-y divide-border">
              {latestNews.map((item, i) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.7 + i * 0.08 }}
                  whileHover={{ backgroundColor: 'hsl(var(--muted)/0.3)' }}
                >
                  <Link href={`/${item.slug}`} className="flex items-start gap-4 p-5 group">
                    <div className="flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border border-border">
                      <img src={item.ogImage} alt={item.title} className="w-full h-full object-cover"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs text-muted-foreground block">{item.date}</span>
                      <h4 className="font-medium mt-1 text-foreground line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {item.title}
                      </h4>
                    </div>
                    <svg className="w-4 h-4 text-muted-foreground flex-shrink-0 group-hover:text-blue-600 dark:group-hover:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                    </svg>
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="p-5 bg-muted/20 border-t border-border">
              <Link href="/update-news" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                View all updates →
              </Link>
            </div>
          </div>
        </motion.section>

        <motion.section className="text-center mt-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.0 }}>
          <p className="text-muted-foreground">
            Need immediate help? Contact us directly via{' '}
            <Link
              href="https://wa.me/6282257660240?text=Halo%20Riz.Net%2C%20saya%20butuh%20bantuan"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-emerald-600 hover:underline dark:text-emerald-400 font-medium"
            >
              WhatsApp
            </Link>
            .
          </p>
        </motion.section>

        <motion.div className="mt-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.1 }}>
          <AdSlot adSlot="2270417956" format="multiplex"/>
        </motion.div>
      </div>
    </main>
  );
}