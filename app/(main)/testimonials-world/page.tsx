import { Suspense } from 'react';
import { AdSlot } from '@/components/ad-slot';
import TestimonialsWorldClient from '@/components/testimonials-world-client';

export const metadata = {
  title: 'World-Class Service Testimonials | Riz.Net Official',
  description: 'Read authentic reviews from our global and local clientele. Over 1,200+ devices trusted to our ATEI-certified technicians.',
};

export default function TestimonialsWorldPage() {
  return (
    <>
      <div className="ads-wrapper top-ads" role="banner" aria-label="Top ad">
        <AdSlot adSlot="1234567890" format="horizontal"/>
      </div>

      <main className="container mx-auto max-w-7xl px-4 py-8 md:py-12" role="main">
        <Suspense fallback={<div className="animate-pulse h-96 bg-slate-200 dark:bg-slate-800 rounded-xl" />}>
          <TestimonialsWorldClient/>
        </Suspense>

        <div className="ads-wrapper in-content-ads mt-12 text-center" role="region" aria-label="Mid-content ad">
          <AdSlot adSlot="0987654321" format="rectangle" />
        </div>
      </main>
    </>
  );
}