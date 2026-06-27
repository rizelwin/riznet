"use client";

import { useState, useEffect, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  List,
  MessageCircle,
  Shield,
  HardDrive,
  Phone,
  Award,
  Home,
  Gem,
  Check,
  X,
  AlertCircle,
  ArrowRight,
  Star,
} from "lucide-react";

interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
  is_verified: boolean;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .trim();

const FEATURES = [
  {
    icon: Shield,
    title: "2-Month Hardware Warranty",
    desc: "Every repair comes with a comprehensive **60-day hardware warranty**. If the same issue recurs, we fix it at zero cost — no questions asked.",
  },
  {
    icon: HardDrive,
    title: "Free Data Backup",
    desc: "Your data is sacred. We perform **complimentary backup** of your critical files, photos, and documents before any repair begins.",
  },
  {
    icon: Phone,
    title: "24/7 WhatsApp Consultation",
    desc: "Got a question at 3 AM? Our WhatsApp support line is **always open**. Get instant diagnosis advice anytime, anywhere.",
  },
  {
    icon: Award,
    title: "ATEI-Certified Technician",
    desc: "Built by Rizelwinhaner — an **ATEI-certified electronics technician** with years of hands-on experience across all major brands.",
  },
  {
    icon: Home,
    title: "On-Site Service Available",
    desc: "Can't come to us? We'll come to you. **On-site repair available** across Jakarta and Depok areas with transparent transport fees.",
  },
  {
    icon: Gem,
    title: "Genuine Parts Only",
    desc: "We source only **OEM-grade and genuine replacement components**. No refurbished junk, no counterfeit parts — ever.",
  },
];

const STATS = [
  { value: 2500, suffix: "+", label: "Devices Repaired" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
  { value: 60, suffix: " Days", label: "Hardware Warranty" },
  { value: 24, suffix: "/7", label: "WhatsApp Support" },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free Consultation",
    desc: "Reach out via WhatsApp or visit our workshop. Describe your issue and get a **free initial diagnosis** — no commitment required.",
  },
  {
    step: "02",
    title: "Transparent Quote",
    desc: "We provide a **detailed, upfront cost breakdown**. No hidden fees, no surprise charges. You approve before we start.",
  },
  {
    step: "03",
    title: "Expert Repair",
    desc: "Our ATEI-certified technician performs the repair using **genuine parts and professional-grade tools** in a clean, static-free environment.",
  },
  {
    step: "04",
    title: "Quality Check & Handover",
    desc: "Every device undergoes **rigorous multi-point testing**. We back up your data, clean your device, and hand it back better than new.",
  },
];

const COMPARISON = [
  { feature: "Hardware Warranty", riznet: "60 Days", others: "7–14 Days" },
  { feature: "Data Backup", riznet: "Free", others: "Paid / Not offered" },
  { feature: "24/7 Support", riznet: "✅ WhatsApp", others: "❌ Business hours only" },
  { feature: "Certified Technician", riznet: "✅ ATEI-Certified", others: "❌ Self-taught" },
  { feature: "Genuine Parts", riznet: "✅ OEM-grade", others: "⚠️ Mixed quality" },
  { feature: "On-Site Service", riznet: "✅ Jakarta & Depok", others: "❌ Walk-in only" },
  { feature: "Transparent Pricing", riznet: "✅ Upfront quote", others: "⚠️ Hidden costs" },
  { feature: "Free Consultation", riznet: "✅ Always", others: "⚠️ Sometimes" },
];

const formatText = (text: string) => {
  return text.split(/(\*\*.*?\*\*)/g).map((chunk, i) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {chunk.slice(2, -2)}
        </strong>
      );
    }
    return chunk;
  });
};

export default function WhyChooseRizNetClient() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [totalReviews, setTotalReviews] = useState(0);
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  const fetchReviews = useCallback(async () => {
    try {
      setLoadingReviews(true);
      setReviewError(null);
      const res = await fetch("/api/interactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "get_public_reviews" }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { data } = await res.json();

      const verifiedReviews = (data || []).filter((r: Review) => r.is_verified);
      const limitedReviews = verifiedReviews.slice(0, 6);

      setReviews(limitedReviews);
      setTotalReviews(verifiedReviews.length);
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
      setReviewError("Unable to load reviews right now.");
    } finally {
      setLoadingReviews(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
    const interval = setInterval(fetchReviews, 60000);
    return () => clearInterval(interval);
  }, [fetchReviews]);

  const sections = [
    { title: "Why Choose Us", id: "why-choose" },
    { title: "Our Advantages", id: "features" },
    { title: "How It Works", id: "process" },
    { title: "Comparison", id: "comparison" },
    { title: "Customer Reviews", id: "testimonials" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <section className="relative px-4 py-16 md:py-24 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-6 px-4 py-2 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm">
            Trusted by 2,500+ customers
          </Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Why Thousands Choose Riz.Net
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
            Premium repair services built on trust, transparency, and technical excellence. Every device is handled by an{" "}
            <span className="font-semibold text-foreground">ATEI-certified electronics technician</span> with genuine parts and backed by our{" "}
            <span className="font-semibold text-foreground">60-day hardware warranty</span>.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg"
            >
              <a
                href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <a href="#features">
                Explore Our Advantages
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-16 space-y-10">
        <nav
          aria-label="Table of contents"
          className="rounded-2xl border border-border/50 bg-white/40 dark:bg-white/5 backdrop-blur-sm p-5 md:p-6"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
            <List className="h-4 w-4" aria-hidden="true" />
            On this page
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-primary/10 hover:text-primary transition-all group"
                >
                  <span className="text-xs font-mono text-muted-foreground/60 group-hover:text-primary/80 transition-colors shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium truncate">{section.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="why-choose" className="scroll-mt-24 space-y-5">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm shrink-0"
            >
              Our Track Record
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-xl p-6 text-center transition-all duration-300 hover:shadow-2xl hover:border-primary/20"
              >
                <div className="text-3xl md:text-4xl font-bold tracking-tight text-primary mb-2">
                  {stat.value.toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-24 space-y-5">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm shrink-0"
            >
              Our Advantages
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" aria-hidden="true" />
          </div>

          <div className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-xl p-2 md:p-4 transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
            <div className="grid gap-4 md:grid-cols-2">
              {FEATURES.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={i}
                    className="rounded-xl border border-border/40 p-5 transition-all hover:bg-primary/5 hover:border-primary/20"
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 rounded-lg bg-primary/10 p-2.5 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base md:text-lg mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed text-sm">
                          {formatText(feature.desc)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="process" className="scroll-mt-24 space-y-5">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm shrink-0"
            >
              How It Works
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" aria-hidden="true" />
          </div>

          <div className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-xl p-2 md:p-4 transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
            <div className="space-y-4">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border/40 p-5 transition-all hover:bg-primary/5 hover:border-primary/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-bold text-lg">
                      {step.step}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-base md:text-lg mb-2">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {formatText(step.desc)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="comparison" className="scroll-mt-24 space-y-5">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm shrink-0"
            >
              Comparison
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" aria-hidden="true" />
          </div>

          <div className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/40 bg-muted/30">
                    <th className="px-4 md:px-6 py-4 text-left text-sm font-semibold">Feature</th>
                    <th className="px-4 md:px-6 py-4 text-center">
                      <Badge className="bg-primary/10 text-primary border border-primary/20">
                        ⭐ Riz.Net
                      </Badge>
                    </th>
                    <th className="px-4 md:px-6 py-4 text-center text-sm font-semibold text-muted-foreground">
                      Other Shops
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-border/20 last:border-b-0 transition-colors hover:bg-muted/20"
                    >
                      <td className="px-4 md:px-6 py-4 text-sm font-medium">{row.feature}</td>
                      <td className="px-4 md:px-6 py-4 text-center text-sm font-semibold text-green-600 dark:text-green-400">
                        {row.riznet}
                      </td>
                      <td className="px-4 md:px-6 py-4 text-center text-sm text-muted-foreground">
                        {row.others}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-24 space-y-5">
          <div className="flex items-center gap-3">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-primary/10 text-primary border border-primary/20 shadow-sm shrink-0"
            >
              Customer Reviews
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-border/80 to-transparent" aria-hidden="true" />
          </div>

          <div className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-xl shadow-xl p-2 md:p-4 transition-all duration-300 hover:shadow-2xl hover:border-primary/20">
            {reviewError && !loadingReviews && reviews.length === 0 ? (
              <div className="p-8 text-center">
                <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">{reviewError}</p>
                <Button onClick={fetchReviews} variant="outline" className="gap-2">
                  <CheckCircle2 className="h-4 w-4" />
                  Try Again
                </Button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {loadingReviews
                    ? [...Array(6)].map((_, i) => (
                        <div key={i} className="rounded-xl border border-border/40 p-5 animate-pulse">
                          <div className="h-4 bg-muted rounded mb-3 w-3/4" />
                          <div className="h-4 bg-muted rounded mb-3 w-full" />
                          <div className="h-4 bg-muted rounded mb-4 w-5/6" />
                          <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                            <div className="h-10 w-10 rounded-full bg-muted" />
                            <div className="flex-1">
                              <div className="h-3 bg-muted rounded mb-2 w-24" />
                              <div className="h-3 bg-muted rounded w-32" />
                            </div>
                          </div>
                        </div>
                      ))
                    : reviews.map((review, i) => (
                        <div
                          key={review.id}
                          className="rounded-xl border border-border/40 p-5 transition-all hover:bg-primary/5 hover:border-primary/20"
                        >
                          <div className="flex gap-1 mb-3">
                            {Array.from({ length: 5 }).map((_, j) => (
                              <Star
                                key={j}
                                className={`h-4 w-4 ${
                                  j < review.rating
                                    ? "fill-primary text-primary"
                                    : "text-muted-foreground/30"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-muted-foreground leading-relaxed text-sm mb-4 italic">
                            &ldquo;{review.comment}&rdquo;
                          </p>
                          <div className="flex items-center gap-3 pt-4 border-t border-border/40">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-primary font-bold text-sm">
                              {(review.user_name || "?").charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="truncate text-sm font-semibold">
                                {review.user_name || "Verified Customer"}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {new Date(review.created_at).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                              <CheckCircle2 className="h-3 w-3" />
                              Verified
                            </div>
                          </div>
                        </div>
                      ))}
                </div>

                {!loadingReviews && reviews.length > 0 && (
                  <div className="mt-6 text-center">
                    <Button asChild variant="outline" className="gap-2">
                      <a href="/reviews">
                        View All {totalReviews > 0 ? `${totalReviews} ` : ""}Reviews
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                )}

                {!loadingReviews && reviews.length === 0 && !reviewError && (
                  <div className="p-8 text-center">
                    <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Be the first to leave a review!</p>
                    <Button asChild className="gap-2">
                      <a href="/reviews">
                        Write a Review
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <section
          aria-label="Page feedback"
          className="rounded-2xl border border-border/50 bg-white/40 dark:bg-white/5 backdrop-blur-sm p-6 md:p-8 text-center"
        >
          {!feedback ? (
            <>
              <h2 className="text-lg font-semibold mb-2">
                Did this page answer your questions?
              </h2>
              <p className="text-muted-foreground mb-5 text-sm">
                Your feedback helps us improve our support content.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFeedback("yes")}
                  className="gap-2"
                >
                  <ThumbsUp className="h-4 w-4" aria-hidden="true" />
                  Yes, helpful
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFeedback("no")}
                  className="gap-2"
                >
                  <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                  Not really
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2" role="status" aria-live="polite">
              <CheckCircle2
                className="h-6 w-6 text-green-600 dark:text-green-400"
                aria-hidden="true"
              />
              <span className="font-medium text-green-700 dark:text-green-300">
                {feedback === "yes"
                  ? "Glad we could help! Let us know if you need anything else."
                  : "Sorry about that. Please reach out to our support team for further assistance."}
              </span>
              {feedback === "no" && (
                <a
                  href="https://wa.me/6282257660240"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-sm text-primary hover:underline font-medium"
                >
                  Chat with support →
                </a>
              )}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-gray-200/50 dark:border-white/10 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent backdrop-blur-xl shadow-xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Get Your Device Fixed Right?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join 2,500+ satisfied customers. Get a free consultation today — no commitment, no hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg"
            >
              <a
                href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20book%20a%20repair"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Book a Free Consultation
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <a href="/services">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            📍 Jl. Melati No.10, Central Jakarta · 📞 +62 822-5766-0240
          </p>
        </section>
      </div>
    </div>
  );
}