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
  MapPin,
  Clock,
  Zap,
  Users,
  TrendingUp,
  ExternalLink,
  ChevronRight,
} from "lucide-react";

const ADSTERRA_LINK = 'https://www.profitableratecpmnetwork.com/sqqgssdf?key=6b8870f07f0bfe2f8799e51207c44eaf';
const getAdsterraLink = (url: string) => `${ADSTERRA_LINK}&redirect=${encodeURIComponent(url)}`;

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const GmailIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73l-5.85 4.548a.825.825 0 01-1.388 0L5.45 11.73v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.45 4.646l1.949 1.518 3.91 3.046a.824.824 0 001.382 0l3.91-3.046 1.949-1.518 1.523-1.153C21.691 2.279 24 3.434 24 5.457z"/>
  </svg>
);

interface Review {
  id: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
  is_verified: boolean;
}

const FEATURES = [
  {
    icon: Shield,
    title: "2-Month Hardware Warranty",
    desc: "Every repair comes with a comprehensive **60-day hardware warranty**. If the same issue recurs, we fix it at zero cost — no questions asked.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: HardDrive,
    title: "Free Data Backup",
    desc: "Your data is sacred. We perform **complimentary backup** of your critical files, photos, and documents before any repair begins.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Phone,
    title: "24/7 WhatsApp Consultation",
    desc: "Got a question at 3 AM? Our WhatsApp support line is **always open**. Get instant diagnosis advice anytime, anywhere.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Award,
    title: "ATEI-Certified Technician",
    desc: "Built by Rizelwinhaner — an **ATEI-certified electronics technician** with years of hands-on experience across all major brands.",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    icon: Home,
    title: "On-Site Service Available",
    desc: "Can't come to us? We'll come to you. **On-site repair available** across Jakarta and Depok areas with transparent transport fees.",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    icon: Gem,
    title: "Genuine Parts Only",
    desc: "We source only **OEM-grade and genuine replacement components**. No refurbished junk, no counterfeit parts — ever.",
    gradient: "from-pink-500 to-rose-500",
  },
];

const STATS = [
  { value: 2500, suffix: "+", label: "Devices Repaired", icon: Users },
  { value: 98, suffix: "%", label: "Customer Satisfaction", icon: TrendingUp },
  { value: 60, suffix: " Days", label: "Hardware Warranty", icon: Shield },
  { value: 24, suffix: "/7", label: "WhatsApp Support", icon: Clock },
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
  { feature: "Hardware Warranty", riznet: "60 Days", others: "7–14 Days", riznetGood: true },
  { feature: "Data Backup", riznet: "Free", others: "Paid / Not offered", riznetGood: true },
  { feature: "24/7 Support", riznet: "WhatsApp Always Open", others: "Business hours only", riznetGood: true },
  { feature: "Certified Technician", riznet: "ATEI-Certified", others: "Self-taught", riznetGood: true },
  { feature: "Genuine Parts", riznet: "OEM-grade", others: "Mixed quality", riznetGood: true },
  { feature: "On-Site Service", riznet: "Jakarta & Depok", others: "Walk-in only", riznetGood: true },
  { feature: "Transparent Pricing", riznet: "Upfront quote", others: "Hidden costs", riznetGood: true },
  { feature: "Free Consultation", riznet: "Always", others: "Sometimes", riznetGood: true },
];

const formatText = (text: string) => {
  return text.split(/(\*\*.*?\*\*)/g).map((chunk, i) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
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
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-blue-500/30">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/20 rounded-full blur-[120px] opacity-50 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-purple-600/20 rounded-full blur-[120px] opacity-50 animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        <section className="text-center mb-24 relative">
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            Why Thousands <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Choose Riz.Net
            </span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
            Premium repair services built on trust, transparency, and technical excellence. Every device is handled by an{" "}
            <span className="font-semibold text-white">ATEI-certified electronics technician</span> with genuine parts and backed by our{" "}
            <span className="font-semibold text-white">60-day hardware warranty</span>.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-12">
             <a 
               href={getAdsterraLink('https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair')}
               target="_blank"
               rel="noopener noreferrer nofollow"
               className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(37,211,102,0.4)]"
             >
               <WhatsAppIcon className="w-5 h-5" />
               Chat on WhatsApp
               <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
             </a>
             <a 
               href="#features"
               className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-full backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20"
             >
               Explore Advantages
               <ChevronRight className="w-4 h-4" />
             </a>
          </div>
        </section>

        <nav
          aria-label="Table of contents"
          className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-6 md:p-8 mb-24"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
            <List className="h-4 w-4" aria-hidden="true" />
            On this page
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-white/5 hover:text-white transition-all group text-gray-300"
                >
                  <span className="text-xs font-mono text-gray-500 group-hover:text-blue-400 transition-colors shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium truncate">{section.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="why-choose" className="scroll-mt-24 mb-24">
          <div className="flex items-center gap-3 mb-8">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-sm shrink-0"
            >
              Our Track Record
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-blue-500/10 blur-2xl" />
                  <div className="relative z-10">
                    <Icon className="w-8 h-8 mb-4 text-blue-400" />
                    <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                      {stat.value.toLocaleString()}{stat.suffix}
                    </div>
                    <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="features" className="scroll-mt-24 mb-24">
          <div className="flex items-center gap-3 mb-8">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-sm shrink-0"
            >
              Our Advantages
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="group relative rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl hover:bg-white/[0.07] transition-all duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`} />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className={`shrink-0 rounded-2xl bg-gradient-to-br ${feature.gradient} p-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-2 text-white">{feature.title}</h3>
                      <p className="text-gray-400 leading-relaxed text-sm">
                        {formatText(feature.desc)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="process" className="scroll-mt-24 mb-24">
          <div className="flex items-center gap-3 mb-8">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm shrink-0"
            >
              How It Works
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
          </div>

          <div className="space-y-4">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={i}
                className="group relative rounded-3xl bg-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-xl hover:bg-white/[0.07] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 text-blue-400 font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                    {step.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-2 text-white">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {formatText(step.desc)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="comparison" className="scroll-mt-24 mb-24">
          <div className="flex items-center gap-3 mb-8">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm shrink-0"
            >
              Comparison
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Feature</th>
                    <th className="px-6 py-4 text-center">
                      <Badge className="bg-blue-500/10 text-blue-400 border border-blue-500/20 font-semibold">
                        Riz.Net
                      </Badge>
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500">
                      Other Shops
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-white/5 last:border-b-0 transition-colors hover:bg-white/5"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-300">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          {row.riznet}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-500">
                        <span className="inline-flex items-center gap-1.5">
                          <X className="w-4 h-4 text-red-400/50" />
                          {row.others}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="testimonials" className="scroll-mt-24 mb-24">
          <div className="flex items-center gap-3 mb-8">
            <Badge
              variant="secondary"
              className="px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm bg-pink-500/10 text-pink-400 border border-pink-500/20 shadow-sm shrink-0"
            >
              Customer Reviews
            </Badge>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" aria-hidden="true" />
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-4 md:p-6">
            {reviewError && !loadingReviews && reviews.length === 0 ? (
              <div className="p-8 text-center">
                <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">{reviewError}</p>
                <Button onClick={fetchReviews} variant="outline" className="gap-2 bg-white/5 border-white/10 text-white hover:bg-white/10">
                  <CheckCircle2 className="h-4 w-4" />
                  Try Again
                </Button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {loadingReviews
                    ? [...Array(6)].map((_, i) => (
                        <div key={i} className="rounded-2xl border border-white/10 p-5 animate-pulse bg-white/5">
                          <div className="h-4 bg-white/10 rounded mb-3 w-3/4" />
                          <div className="h-4 bg-white/10 rounded mb-3 w-full" />
                          <div className="h-4 bg-white/10 rounded mb-4 w-5/6" />
                          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                            <div className="h-10 w-10 rounded-full bg-white/10" />
                            <div className="flex-1">
                              <div className="h-3 bg-white/10 rounded mb-2 w-24" />
                              <div className="h-3 bg-white/10 rounded w-32" />
                            </div>
                          </div>
                        </div>
                      ))
                    : reviews.map((review) => (
                        <div
                          key={review.id}
                          className="rounded-2xl border border-white/10 p-5 transition-all hover:bg-white/5 hover:border-white/20"
                        >
                          <div className="flex gap-1 mb-3">
                            {Array.from({ length: 5 }).map((_, j) => (
                              <Star
                                key={j}
                                className={`h-4 w-4 ${
                                  j < review.rating
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-600"
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-gray-300 leading-relaxed text-sm mb-4 italic">
                            &ldquo;{review.comment}&rdquo;
                          </p>
                          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 font-bold text-sm">
                              {(review.user_name || "?").charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="truncate text-sm font-semibold text-white">
                                {review.user_name || "Verified Customer"}
                              </div>
                              <div className="text-xs text-gray-500">
                                {new Date(review.created_at).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400">
                              <CheckCircle2 className="h-3 w-3" />
                              Verified
                            </div>
                          </div>
                        </div>
                      ))}
                </div>

                {!loadingReviews && reviews.length > 0 && (
                  <div className="mt-6 text-center">
                    <Button asChild variant="outline" className="gap-2 bg-white/5 border-white/10 text-white hover:bg-white/10">
                      <a href="/reviews">
                        View All {totalReviews > 0 ? `${totalReviews} ` : ""}Reviews
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                )}

                {!loadingReviews && reviews.length === 0 && !reviewError && (
                  <div className="p-8 text-center">
                    <MessageCircle className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400 mb-4">Be the first to leave a review!</p>
                    <Button asChild className="gap-2 bg-blue-600 hover:bg-blue-700 text-white">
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
          className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 md:p-10 text-center mb-24"
        >
          {!feedback ? (
            <>
              <h2 className="text-xl font-semibold mb-2 text-white">
                Did this page answer your questions?
              </h2>
              <p className="text-gray-400 mb-5 text-sm">
                Your feedback helps us improve our support content.
              </p>
              <div className="flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFeedback("yes")}
                  className="gap-2 bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  <ThumbsUp className="h-4 w-4" aria-hidden="true" />
                  Yes, helpful
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFeedback("no")}
                  className="gap-2 bg-white/5 border-white/10 text-white hover:bg-white/10"
                >
                  <ThumbsDown className="h-4 w-4" aria-hidden="true" />
                  Not really
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2" role="status" aria-live="polite">
              <CheckCircle2
                className="h-6 w-6 text-emerald-400"
                aria-hidden="true"
              />
              <span className="font-medium text-emerald-400">
                {feedback === "yes"
                  ? "Glad we could help! Let us know if you need anything else."
                  : "Sorry about that. Please reach out to our support team for further assistance."}
              </span>
              {feedback === "no" && (
                <a
                  href={getAdsterraLink('https://wa.me/6282257660240')}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="mt-2 text-sm text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1"
                >
                  Chat with support <ArrowRight className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </section>

        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 p-8 md:p-12 text-center shadow-2xl shadow-blue-900/20">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Ready to Get Your Device Fixed Right?
            </h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
              Join 2,500+ satisfied customers. Get a free consultation today — no commitment, no hidden fees.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={getAdsterraLink('https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20book%20a%20repair')}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-600 font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Book a Free Consultation
              </a>
              <a 
                href="/services"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-black/20 border border-white/20 text-white font-semibold rounded-full backdrop-blur-md transition-all duration-300 hover:bg-black/40"
              >
                View All Services
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-blue-200">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Jl. Melati No.10, Central Jakarta</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+62 822-5766-0240</span>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}