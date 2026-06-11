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
        <AdSlot adSlot="1234567890" format="horizontal"/>
      </div>

      <main
        className="container"
        role="main"
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}
      >
        <motion.header 
          className="hero text-center mb-8" 
          role="banner"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Customer Testimonials
          </h1>
          <p className="text-muted-foreground">
            Live ratings & genuine reviews from our valued customers.
          </p>
        </motion.header>

        <motion.div 
          className="flex flex-col items-center my-8 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 max-w-md mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            {avgRating}
          </div>
          <div className="flex gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={24}
                fill={i < Math.round(Number(avgRating)) ? 'currentColor' : 'none'}
                stroke="currentColor"
                className={i < Math.round(Number(avgRating)) ? 'text-yellow-400' : 'text-gray-600'}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Berdasarkan {reviews.length} ulasan terverifikasi
          </p>
        </motion.div>

        <p
          style={{
            textAlign: "center",
            maxWidth: "700px",
            margin: "0 auto 2rem",
            lineHeight: 1.6,
            color: "var(--muted-foreground)",
          }}
        >
          Over <strong>1,200+ customers</strong> have trusted their devices to Riz.Net since 2021.  
          <br/>
          Below are verified, genuine reviews — <em>unedited and authentic</em>.
        </p>

        <section className="testimoni-section section-animated">
          <div
            className="testimonials-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {loading ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  gridColumn: "1 / -1",
                }}
              >
                <div
                  style={{
                    border: "3px solid #f3f3f3",
                    borderTop: "3px solid #1e88e5",
                    borderRadius: "50%",
                    width: "30px",
                    height: "30px",
                    margin: "0 auto 1rem",
                    animation: "spin 1s linear infinite",
                  }}
                ></div>
                Loading verified reviews...
              </div>
            ) : reviews.length > 0 ? (
              reviews.map((review, index) => (
                <motion.div
                  key={review.id}
                  className="highlight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  style={{
                    background: "var(--card-bg, #1e293b)",
                    padding: "1.5rem",
                    borderRadius: "12px",
                    border: "1px solid var(--border, #334155)",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  <div style={{ color: "#FFD700", marginBottom: "0.5rem", fontSize: "1.2rem" }}>
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </div>
                  <p style={{ lineHeight: 1.6, marginBottom: "1rem", fontStyle: "italic", color: "var(--foreground, #e2e8f0)" }}>
                    “{review.comment}”
                  </p>
                  <div
                    style={{
                      textAlign: "right",
                      fontSize: "0.9rem",
                      color: "var(--muted-foreground, #94a3b8)",
                    }}
                  >
                    — {review.user_name || 'Pelanggan'} •{" "}
                    {new Date(review.created_at).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </motion.div>
              ))
            ) : (
              <div
                className="highlight"
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  gridColumn: "1 / -1",
                  background: "var(--card-bg, #1e293b)",
                  borderRadius: "12px",
                  border: "1px solid var(--border, #334155)",
                }}
              >
                <p className="text-muted-foreground">No verified reviews yet.</p>
                <p className="text-muted-foreground mt-1">
                  We’re processing new reviews — please check back soon.
                </p>
              </div>
            )}
          </div>
        </section>

        <div
          className="ads-wrapper in-content-ads"
          role="region"
          aria-label="Mid-content ad"
          style={{ marginTop: "3rem", textAlign: "center" }}
        >
          <AdSlot adSlot="0987654321" format="rectangle"/>
        </div>
      </main>
    </>
  );
}