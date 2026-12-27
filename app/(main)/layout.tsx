// app/(main)/layout.tsx
'use client';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import '../globals.css';
import { CookieConsent } from '@/components/cookie-consent';
import { Toaster } from '@/components/ui/sonner';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import { ViewCounter } from '@/components/view-counter';
import { Suspense } from 'react';
import { AnimatedContentWrapper } from '@/components/AnimatedContentWrapper';
import AdUnit from '@/components/ads/AdUnit';
import { useSmartLinkInterceptor } from '@/hooks/useSmartLinkInterceptor';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  useSmartLinkInterceptor();

  return (
    <>
      <ScrollProgressBar/>
      <Navbar/>

      <div className="w-full bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900/40 dark:to-zinc-900/20 border-b border-zinc-200 dark:border-zinc-800 py-4">
        <div className="max-w-7xl mx-auto px-4 flex justify-center overflow-hidden">
          <AdUnit 
            type="BANNER_728x90" 
            className="w-full max-w-[728px]" 
          />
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