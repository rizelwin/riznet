// app/(main)/layout.tsx
'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import '../globals.css';
import { CookieConsent } from '@/components/cookie-consent';
import { Toaster } from '@/components/ui/sonner';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import { ViewCounter } from '@/components/view-counter';
import { Suspense, useEffect, useRef } from 'react';
import { AnimatedContentWrapper } from '@/components/AnimatedContentWrapper';
import AdUnit from '@/components/ads/AdUnit';

const ADSTERRA_SMARTLINK = 'https://www.profitableratecpmnetwork.com/sqqgsgdf?key=6b8870f07f0bfe2f8799e51207c44eaf';

function monetizeLink(url: string): string {
  const monetizePatterns = [
    '/artikel',
    '/blog', 
    '/download',
    '/tutorials',
    '#download',
    '#whatsapp',
  ];
  
  if (monetizePatterns.some(pattern => url.includes(pattern))) {
    return ADSTERRA_SMARTLINK;
  }
  
  return url;
}

if (typeof window !== 'undefined') {
  (window as any).monetizeLink = monetizeLink;
  (window as any).ADSTERRA_SMARTLINK = ADSTERRA_SMARTLINK;
}

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsterraInitRef = useRef(false);

  useEffect(() => {
    if (adsterraInitRef.current) return;
    adsterraInitRef.current = true;

    const timer = setTimeout(() => {
      const sbScript = document.createElement('script');
      sbScript.src = "https://pl31205736.profitableratecpmnetwork.com/95/8e/6b/958e6bb43deae4fbc22380ad034d37c7.js";
      sbScript.async = true;
      document.body.appendChild(sbScript);

      const puScript = document.createElement('script');
      puScript.src = "https://pl31205720.profitableratecpmnetwork.com/52/fa/22/52fa224cdd1a8ec8788db24588ce9878.js";
      puScript.async = true;
      document.head.appendChild(puScript);

      if (process.env.NODE_ENV === 'development') {
        console.log('[Adsterra] Social Bar & Popunder loaded');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollProgressBar/>
      <Navbar/>

      <div className="w-full bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900/40 dark:to-zinc-900/20 border-b border-zinc-200 dark:border-zinc-800 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center">
            <AdUnit 
              adSlot="2171018719" 
              format="display" 
              className="w-full max-w-3xl" 
            />
          </div>
        </div>
      </div>

      <main className="flex-1 relative pt-4">
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 opacity-5 dark:opacity-10 pointer-events-none"
          style={{
            background: `
              radial-gradient(circle at 20% 30%, oklch(var(--color-primary)/0.1), transparent 40%),
              radial-gradient(circle at 80% 70%, oklch(var(--color-accent)/0.08), transparent 50%)
            `,
          }}
        />

        <AnimatedContentWrapper>
          {children}
        </AnimatedContentWrapper>

        <div className="mt-4">
          <Suspense fallback={<div className="h-6" aria-hidden="true"/>}>
            <ViewCounter/>
          </Suspense>
        </div>
      </main>

      <Footer/>
      <CookieConsent/>
      <Toaster/>
    </>
  );
}