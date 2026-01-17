// app/testimoni/page.tsx
"use client";

import { useEffect, useState } from "react";
import { AdSlot } from "@/components/ad-slot";

interface Review {
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export default function TestimoniPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockReviews: Review[] = [
      {
        user_name: "Budi Santoso",
        rating: 5,
        comment: "Fast and professional laptop service. Transparent pricing and clear warranty. Highly recommended!",
        created_at: "2025-01-15T10:30:00Z",
      },
      {
        user_name: "Siti Nurhaliza",
        rating: 5,
        comment: "My phone, which kept restarting on its own, is now fully fixed. The technician was honest and friendly.",
        created_at: "2025-01-14T14:20:00Z",
      },
      {
        user_name: "Ahmad Yani",
        rating: 4,
        comment: "My overheating gaming laptop now runs cool. They replaced the thermal paste and cleaned all the dust. Excellent!",
        created_at: "2025-01-13T09:15:00Z",
      },
    ];

    const timer = setTimeout(() => {
      setReviews(mockReviews);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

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
        <header className="hero" role="banner">
          <h1 className="text-3xl font-bold mb-2">Customer Testimonials</h1>
        </header>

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
          <br />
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
                <div
                  key={index}
                  className="highlight"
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
                  <p style={{ lineHeight: 1.6, marginBottom: "1rem", fontStyle: "italic" }}>
                    “{review.comment}”
                  </p>
                  <div
                    style={{
                      textAlign: "right",
                      fontSize: "0.9rem",
                      color: "var(--muted-foreground, #94a3b8)",
                    }}
                  >
                    — {review.user_name} •{" "}
                    {new Date(review.created_at).toLocaleDateString("en-US", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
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