'use client';

import { ReactNode, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 rounded-lg bg-gray-700 animate-pulse"/>
      </div>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-between p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <motion.div
          className="absolute top-10 left-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 right-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-pink-500 rounded-full blur-3xl"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        />
      </div>

      <header className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 py-4 z-10 text-center sm:text-left max-w-md w-full">
        <div className="relative w-12 h-12 flex-shrink-0">
          <Image
            src="/assets/logo.png"
            alt="Riz.Net Logo"
            fill
            sizes="(max-width: 640px) 48px, 48px"
            className="rounded-lg object-contain"
            priority
            unoptimized={false}
          />
        </div>
        <div className="text-white text-left">
          <h1 className="text-xl font-bold tracking-tight">Riz.Net</h1>
          <p className="text-sm text-gray-300 mt-1">
            Professional • Trusted • 24/7 Support • Jakarta &amp; Greater Area
          </p>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center w-full max-w-md z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full"
        >
          {children}
        </motion.div>
      </main>

      <footer className="text-center text-xs text-gray-400 pb-4 z-10 max-w-md w-full">
        <p>
          © {new Date().getFullYear()} CV Rizelwinhaner Teknologi — Expert repair services for smartphones, laptops, and PCs.
        </p>
        <div className="mt-1">
          <Link
            href="https://wa.me/6282257660240"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="hover:text-white underline transition-colors duration-200"
            aria-label="Contact us on WhatsApp: +62 822-5766-0240"
          >
            24/7 WhatsApp: +62 822-5766-0240
          </Link>
        </div>
      </footer>
    </div>
  );
}