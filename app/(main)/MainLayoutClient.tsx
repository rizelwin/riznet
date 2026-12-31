
'use client';

import type { ReactNode } from 'react';

import { Suspense } from 'react';

import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CookieConsent } from '@/components/cookie-consent';

import { Toaster } from '@/components/ui/sonner';

import ScrollProgressBar from '@/components/ScrollProgressBar';
import { ViewCounter } from '@/components/view-counter';

import { AnimatedContentWrapper } from '@/components/AnimatedContentWrapper';

import AdUnit from '@/components/ads/AdUnit';

import { useSmartLinkInterceptor } from '@/hooks/useSmartLinkInterceptor';


export default function MainLayoutClient({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  useSmartLinkInterceptor();

  return (
    <>

      <ScrollProgressBar />

      <Navbar />

      <aside
        aria-label="Advertisement"
        className="
          relative
          w-full
          border-b
          border-zinc-200
          bg-gradient-to-b
          from-zinc-50
          to-white
          py-4
          dark:border-zinc-800
          dark:from-zinc-900/40
          dark:to-zinc-900/20
        "
      >
        <div
          className="
            mx-auto
            flex
            min-h-[90px]
            w-full
            max-w-7xl
            items-center
            justify-center
            overflow-hidden
            px-4
          "
        >
          <AdUnit
            type="BANNER_728x90"
            className="w-full max-w-[728px]"
          />
        </div>
      </aside>

      <main
        id="main-content"
        className="relative min-w-0 flex-1 pt-4"
      >

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            fixed
            inset-0
            -z-10
            opacity-5
            dark:opacity-10
          "
          style={{
            background: `
              radial-gradient(
                circle at 20% 30%,
                oklch(var(--color-primary) / 0.1),
                transparent 40%
              ),
              radial-gradient(
                circle at 80% 70%,
                oklch(var(--color-accent) / 0.08),
                transparent 50%
              )
            `,
          }}
        />

        <AnimatedContentWrapper>
          {children}
        </AnimatedContentWrapper>

        <div className="mt-4">
          <Suspense
            fallback={
              <div
                className="h-6"
                aria-hidden="true"
              />
            }
          >
            <ViewCounter />
          </Suspense>
        </div>
      </main>

      <Footer />

      <CookieConsent />


      <Toaster />
    </>
  );
}
