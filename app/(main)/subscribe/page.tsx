'use client';

import { Inter } from 'next/font/google';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' });


const SECURITY_LOGS = [
  '[+] Scanning TLS 1.3 cipher suites...',
  '[+] Verifying HSTS preload compliance...',
  '[+] Running CSP audit (Content-Security-Policy)...',
  '[+] Checking for XSS protection headers...',
  '[+] Validating Subresource Integrity (SRI)...',
  '[+] Auditing cookie security flags (Secure, HttpOnly, SameSite)...',
  '[+] Performing OWASP ZAP baseline scan...',
  '[+] Confirming GDPR-compliant data handling...',
  '[+] Enforcing strict-origin-referrer-policy...',
  '[+] Certificate transparency log verified ✓',
];

function EthicalHackerBootScreen({ onComplete }: { onComplete: () => void }) {
  const [bootStage, setBootStage] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const logIndexRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0af7a1';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  useEffect(() => {
    if (bootStage >= 4) return;

    const logInterval = setInterval(() => {
      if (logIndexRef.current < SECURITY_LOGS.length) {
        setLogs((prev) => [...prev, SECURITY_LOGS[logIndexRef.current]]);
        logIndexRef.current++;
      }
    }, 200);

    return () => clearInterval(logInterval);
  }, [bootStage]);

  useEffect(() => {
    const stages = [
      () => setBootStage(1),
      () => setBootStage(2),
      () => setBootStage(3),
      () => setBootStage(4),
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < stages.length) {
        stages[i]();
        i++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 800);
      }
    }, 900);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (bootStage < 4) {
    return (
      <div className="fixed inset-0 bg-black z-[9999] overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 10 }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent animate-pulse pointer-events-none"></div>

        <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-emerald-500/70 animate-pulse"></div>

          <div className="mb-8 max-w-2xl w-full max-h-40 overflow-hidden">
            <div className="bg-black/70 backdrop-blur-sm border border-emerald-500/30 rounded-lg p-3 font-mono text-xs text-emerald-400 leading-relaxed">
              {logs.map((log, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="whitespace-nowrap"
                >
                  {log}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="text-center space-y-2">
            <AnimatePresence mode="wait">
              {bootStage === 1 && (
                <motion.div
                  key="1"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="text-emerald-400 font-mono text-lg md:text-xl tracking-wider"
                >
                  [✓] INITIALIZING ETHICAL SECURITY PROFILE...
                </motion.div>
              )}
              {bootStage === 2 && (
                <motion.div
                  key="2"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="text-emerald-400 font-mono text-lg md:text-xl tracking-wider"
                >
                  [✓] LOADING IDENTITY: RIZELWINHANER
                </motion.div>
              )}
              {bootStage === 3 && (
                <motion.div
                  key="3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="text-emerald-400 font-mono text-lg md:text-xl tracking-wider"
                >
                  [✓] ESTABLISHING SECURE CONNECTION • TLS 1.3 • AES-256
                </motion.div>
              )}
              {bootStage === 4 && (
                <motion.div
                  key="4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-300 font-mono text-xl md:text-2xl font-bold tracking-widest"
                >
                  ACCESS GRANTED — WELCOME, ETHICAL HACKER.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {bootStage === 4 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-emerald-500/80 font-mono text-sm"
            >
              // Securing the digital world, one line at a time.
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  return null;
}

const SocialIcon = ({ name, href }: { name: string; href: string }) => {
  const iconPath = `/icons/${name.toLowerCase()}.svg`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300"
      whileHover={{ y: -4, scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={name}
    >
      <Image
        src={iconPath}
        alt={`${name} icon`}
        width={24}
        height={24}
        className="text-white invert dark:invert-0"
      />
    </motion.a>
  );
};

interface BusinessData {
  name: string;
  description: string;
  subscribeUrl: string;
  sameAs: string[];
}

export default function SubscribePage() {
  const [business, setBusiness] = useState<BusinessData | null>(null);
  const [bootComplete, setBootComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/ld+json/business');
        const data = await res.json();
        setBusiness({
          name: 'Riz.Net Official',
          description: 'Professional tech services in Jakarta',
          subscribeUrl: 'https://riznet-official.vercel.app/subscribe',
          sameAs: data['@graph']?.find((item: any) => item['@type'] === 'ElectronicsStore')?.sameAs || [
            'https://wa.me/6282257660240',
            'https://www.instagram.com/rizelwinhaner',
            'https://www.tiktok.com/@rizelwinhaner',
            'https://www.youtube.com/@rizelwinhaner',
            'https://www.facebook.com/rizelwinhaner',
          ],
        });
      } catch (error) {
        console.error('Failed to fetch business data:', error);
        setBusiness({
          name: 'Riz.Net Official',
          description: 'Professional tech services in Jakarta',
          subscribeUrl: 'https://riznet-official.vercel.app/subscribe',
          sameAs: [
            'https://wa.me/6282257660240',
            'https://www.instagram.com/rizelwinhaner',
            'https://www.tiktok.com/@rizelwinhaner',
            'https://www.youtube.com/@rizelwinhaner',
            'https://www.facebook.com/rizelwinhaner',
          ],
        });
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;

    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setSubmitStatus('success');
        e.currentTarget.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Subscribe | Rizelwin Haner – Full-Stack Developer & Cybersecurity',
    description:
      'Join my technical network for insights on secure web development, ethical hacking, and modern software engineering.',
    url: 'https://riznet-official.vercel.app/subscribe',
    publisher: {
      '@type': 'Organization',
      name: 'Riz.Net Official',
      url: 'https://riznet-official.vercel.app',
    },
  };

  return (
    <>
      <Script id="subscribe-page-schema" type="application/ld+json">
        {JSON.stringify(pageSchema)}
      </Script>

      {!bootComplete && <EthicalHackerBootScreen onComplete={() => setBootComplete(true)} />}

      {bootComplete && (
        <div className={`min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-950 text-white overflow-hidden relative ${inter.variable} font-sans`}>
          <div className="absolute -top-1/3 -right-1/4 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-1/4 -left-1/4 w-[700px] h-[700px] bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

          <div className="container mx-auto px-4 py-16 max-w-5xl relative z-10">
            <motion.header
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
                Rizelwin Haner — Digital Portfolio
              </h1>
              <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
                Professional Full-Stack Web Developer building secure, scalable applications with modern technologies.
              </p>
            </motion.header>

            <motion.div
              className="glass-card backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <motion.div
                  className="relative w-56 h-72 rounded-2xl overflow-hidden border-2 border-blue-500/30 shadow-lg"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <Image
                    src="/profile.jpg"
                    alt="Rizelwin Haner Profile"
                    width={504}
                    height={668}
                    className="object-cover w-full h-full"
                    priority
                  />
                  <div className="absolute inset-0 rounded-2xl shadow-[0_0_30px_rgba(96,165,250,0.4)] pointer-events-none"></div>
                </motion.div>

                <div className="flex-1 text-center md:text-left space-y-5">
                  <motion.h2
                    className="text-3xl font-bold text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Rizelwin Haner
                  </motion.h2>

                  <motion.p
                    className="text-xl text-blue-400 font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    Full-Stack Developer • Cybersecurity Practitioner • Software Engineer
                  </motion.p>

                  <motion.p
                    className="text-gray-300 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    Based in Indonesia — I architect and develop high-performance web applications using Next.js 14, TypeScript, and Supabase.
                    My work emphasizes clean code, ethical security practices, system hardening, and user-centric design.
                    I provide end-to-end technical solutions including device diagnostics, AI-powered support, and encrypted data handling.
                  </motion.p>

                  <motion.div
                    className="text-gray-400 text-sm mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.75 }}
                  >
                    🗺️ Jl. Melati No.10,<br/>
                    🌍{' '}
                    <Link
                      href="https://riznet-official.vercel.app"
                      className="text-blue-400 hover:underline"
                    >
                      https://riznet-official.vercel.app
                    </Link>
                  </motion.div>

                  <motion.div
                    className="flex flex-wrap justify-center md:justify-start gap-3 mt-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    {business?.sameAs?.map((url, index) => {
                     const lowerUrl = url.toLowerCase().trim();
                     let name = 'Social';
                    if (lowerUrl.includes('whatsapp') || lowerUrl.includes('wa.me')) {
                      name = 'WhatsApp';
                     } else if (lowerUrl.includes('instagram')) {
                      name = 'Instagram';
                    } else if (lowerUrl.includes('youtube')) {
                       name = 'YouTube';
                   } else if (lowerUrl.includes('tiktok')) {
                      name = 'TikTok';
                   } else if (lowerUrl.includes('facebook')) {
                      name = 'Facebook';
                    }
                      return <SocialIcon key={index} name={name} href={url.trim()}/>;
                    })}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="glass-card mt-12 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <h3 className="text-2xl font-bold text-center mb-2">Join My Technical Network</h3>
              <p className="text-gray-400 text-center mb-6">
                Get exclusive insights on web development, cybersecurity, and emerging tech — delivered ethically and spam-free.
              </p>

              <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/30 placeholder:text-gray-500 text-white"
                    required
                    disabled={isSubmitting}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`absolute right-2 top-2 bottom-2 px-6 rounded-lg font-medium transition-opacity ${
                      isSubmitting
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90'
                    }`}
                  >
                    {isSubmitting ? 'Sending...' : 'Subscribe'}
                  </button>
                </div>
                {submitStatus === 'success' && (
                  <p className="text-green-400 text-xs text-center mt-3">
                  Thank you! Check your inbox to confirm.
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p className="text-red-400 text-xs text-center mt-3">
                    ❌ Failed to subscribe. Please try again.
                  </p>
                )}
                <p className="text-xs text-gray-500 text-center mt-3">
                  Unsubscribe anytime. Built with privacy-first principles.
                </p>
              </form>
            </motion.div>

            <footer className="mt-16 pt-5 text-center border-t border-white/10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="glass-card backdrop-blur-xl bg-white/5 rounded-2xl p-4"
              >
                <p className="text-gray-400 text-sm">
                  © {new Date().getFullYear()}{' '}
                  <Link
                    href="/"
                    className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                  >
                    Riz.Net Official
                  </Link>
                  <span className="font-medium text-indigo-400"> — Professional web dev</span>.
                </p>
                <div className="mt-2 text-xs leading-relaxed text-gray-500/85 max-w-2xl mx-auto">
                  Jl. Melati No.10,{' '}
                  <Link
                    href="tel:+6282257660240"
                    className="text-blue-400 underline hover:text-blue-300 transition-colors"
                  >
                    +62 822-5766-0240
                  </Link>
                </div>
              </motion.div>
            </footer>
          </div>
        </div>
      )}

      <Analytics/>
    </>
  );
}