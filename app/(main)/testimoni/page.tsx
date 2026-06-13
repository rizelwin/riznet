"use client";

import { useEffect, useState } from "react";
import { AdSlot } from "@/components/ad-slot";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
  is_verified: boolean;
}

export default function TestimoniPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/interactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'get_public_reviews' }),
        });

        if (!res.ok) throw new Error('Failed to fetch reviews');
        const { data } = await res.json();

        const verifiedReviews = (data || []).filter((r: Review) => r.is_verified);
        setReviews(verifiedReviews);
      } catch (err) {
        console.error('Failed to load reviews:', err);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <>
      <div className="ads-wrapper top-ads" role="banner" aria-label="Top ad">
        <AdSlot adSlot="1234567890" format="horizontal" />
      </div>

      <main
        className="container mx-auto max-w-7xl px-4 py-8 md:py-12"
        role="main"
      >
        <motion.header
          className="text-center mb-8"
          role="banner"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Customer Testimonials
          </h1>
          <p className="text-muted-foreground text-lg">
            Live ratings & genuine reviews from our valued customers.
          </p>
        </motion.header>

        <motion.div
          className="flex flex-col items-center my-8 p-8 rounded-2xl glass border border-white/10 max-w-sm mx-auto shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05, duration: 0.15 }}
        >
          <div className="text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            {avgRating}
          </div>
          <div className="flex gap-1 mt-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={28}
                fill={i < Math.round(Number(avgRating)) ? 'currentColor' : 'none'}
                stroke="currentColor"
                className={i < Math.round(Number(avgRating)) ? 'text-indigo-400' : 'text-slate-500'}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            Based on {reviews.length} verified reviews
          </p>
        </motion.div>

        <p className="text-center max-w-2xl mx-auto mb-10 text-muted-foreground leading-relaxed">
          Over <strong className="text-foreground">1,200+ customers</strong> have trusted their devices to Riz.Net since 2021.
          <br />
          Below are verified, genuine reviews — <em>unedited and authentic</em>.
        </p>

        <section className="testimoni-section">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full flex flex-col items-center justify-center py-12">
                <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-muted-foreground">Loading verified reviews...</p>
              </div>
            ) : reviews.length > 0 ? (
              reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  className="glass p-6 rounded-xl border border-white/10 shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-500/30 transition-all duration-200 flex flex-col"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02, duration: 0.15 }}
                >
                  <div className="flex gap-0.5 mb-3" aria-label={`Rating: ${review.rating} out of 5`}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        fill={i < review.rating ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        className={i < review.rating ? 'text-indigo-400' : 'text-slate-600'}
                      />
                    ))}
                  </div>
                  
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed mb-4 italic text-base flex-grow">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                  
                  <div className="flex justify-between items-center text-sm text-muted-foreground border-t border-white/5 pt-3 mt-auto">
                    <span className="font-medium text-foreground/80 truncate mr-2">
                      {review.user_name || 'Customer'}
                    </span>
                    <span className="whitespace-nowrap">
                      {new Date(review.created_at).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="glass col-span-full text-center p-12 rounded-xl border border-white/10">
                <p className="text-muted-foreground text-lg">No verified reviews yet.</p>
                <p className="text-muted-foreground mt-2 text-sm">
                  We’re processing new reviews — please check back soon.
                </p>
              </div>
            )}
          </div>
        </section>

        <div
          className="ads-wrapper in-content-ads mt-12 text-center"
          role="region"
          aria-label="Mid-content ad"
        >
          <AdSlot adSlot="0987654321" format="rectangle"/>
        </div>
      </main>
    </>
  );
}