// app/(main)/layout.tsx
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CookieConsent } from '@/components/cookie-consent';
import { Toaster } from '@/components/ui/sonner';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import { CommentSectionWrapper } from '@/components/comment-section-wrapper';
import { ViewCounter } from '@/components/view-counter';
import { Suspense } from 'react';
import { AnimatedContentWrapper } from '@/components/AnimatedContentWrapper';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ScrollProgressBar/>
      <Navbar/>

      <main className="flex-1 relative pt-16">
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

        <div className="max-w-4xl mx-auto px-4 py-8">
          <Suspense
            fallback={
              <div className="h-48 animate-pulse rounded-xl border bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 dark:border-gray-700"/>
            }
          >
            <CommentSectionWrapper/>
          </Suspense>
        </div>
      </main>

      <Footer/>
      <CookieConsent/>
      <Toaster/>
    </>
  );
}