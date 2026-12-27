// app/(main)/blog/page.tsx

import { Metadata } from "next";
import Link from "next/link";
import SmartLink from "@/components/SmartLink";
import { Suspense } from "react";
import { AdSlot } from "@/components/ad-slot";
import { SafeImage } from "@/components/safe-image";
import { Badge } from "@/components/ui/badge";
import { getAllArticles } from "@/lib/articles";
import { 
  Smartphone, 
  Laptop, 
  Shield, 
  Gamepad2, 
  Wifi, 
  Calendar, 
  Clock, 
  TrendingUp,
  ArrowRight,
  Search,
  BookOpen,
  Users,
  Award,
  Zap,
  ChevronRight,
  MessageCircle,
  Eye,
  Flame,
  Crown,
  User,
  Building2,
  Check,
  Filter
} from "lucide-react";

const BASE_URL = "https://riznetofficial.com";

export const metadata: Metadata = {
  title: "Tech Blog & Expert Repair Guides | Riz.Net Official",
  description: "1.200+ panduan praktis perbaikan HP, laptop, dan PC oleh teknisi bersertifikat ATEI. Tips keamanan, optimasi performa, dan troubleshooting.",
  keywords: [
    "tech blog", 
    "repair guides", 
    "laptop repair jakarta", 
    "phone troubleshooting", 
    "tech tips indonesia",
    "panduan teknisi",
    "service laptop",
    "tips hp"
  ],
  authors: [{ name: "Rizel Winhaner", url: `${BASE_URL}/about` }],
  alternates: {
    canonical: `${BASE_URL}/blog`,
  },
  openGraph: {
    title: "Tech Blog & Expert Repair Guides | Riz.Net Official",
    description: "1.200+ panduan praktis oleh teknisi bersertifikat ATEI.",
    url: `${BASE_URL}/blog`,
    siteName: "Riz.Net Official",
    locale: "id-ID",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-blog.webp`,
        width: 1200,
        height: 630,
        alt: "Tech Blog - Riz.Net Official",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Blog | Riz.Net Official",
    description: "1.200+ panduan praktis oleh teknisi bersertifikat.",
    images: [`${BASE_URL}/og-blog.webp`],
  },
};

interface Topic {
  id: string;
  title: string;
  desc: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgGradient: string;
}

const topics: Topic[] = [
  {
    id: "hp",
    title: "Phones & Smartphones",
    desc: "Battery care, software troubleshooting, data recovery, and hardware repair guides.",
    count: 30,
    icon: Smartphone,
    color: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30",
  },
  {
    id: "laptop",
    title: "Laptops & PCs",
    desc: "Performance tuning, RAM/SSD upgrades, overheating fixes, and Windows troubleshooting.",
    count: 25,
    icon: Laptop,
    color: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30",
  },
  {
    id: "keamanan",
    title: "Security & Privacy",
    desc: "Malware protection, personal data safety, and secure online practices.",
    count: 15,
    icon: Shield,
    color: "from-green-500 to-emerald-500",
    bgGradient: "from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
  },
  {
    id: "game",
    title: "Gaming & Performance",
    desc: "FPS optimization, game settings, and breathing new life into older gaming laptops.",
    count: 12,
    icon: Gamepad2,
    color: "from-orange-500 to-red-500",
    bgGradient: "from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30",
  },
  {
    id: "internet",
    title: "Internet & Networking",
    desc: "Wi-Fi signal boosting, data-saving tips, and fixing slow connection issues.",
    count: 10,
    icon: Wifi,
    color: "from-indigo-500 to-blue-500",
    bgGradient: "from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30",
  },
];

function BlogSchema({ articleCount }: { articleCount: number }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Riz.Net Tech Blog",
    description: "Expert tech guides and repair tips from certified technicians.",
    url: `${BASE_URL}/blog`,
    numberOfItems: articleCount,
    publisher: {
      "@type": "Organization",
      name: "Riz.Net Official",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/icon.svg`,
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function BlogPage() {
  const allArticles = getAllArticles();
  const sortedArticles = [...allArticles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const featuredArticle = sortedArticles[0];
  const latestArticles = sortedArticles.slice(1, 5);
  const moreArticles = sortedArticles.slice(5, 9);
  const totalArticles = allArticles.length;

  const waUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(
    "Butuh konsultasi perbaikan HP/laptop?"
  )}`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <BlogSchema articleCount={totalArticles} />

      <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-indigo-600/5 to-purple-600/5 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 lg:pt-24 lg:pb-16">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight">
              Tech Insights from{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Riz.Net
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Practical, no-nonsense advice based on hands-on experience with{" "}
              <strong className="text-slate-900 dark:text-white">1,200+ devices</strong>.
              Written by certified technician —{" "}
              <strong className="text-slate-900 dark:text-white">honest, factual, free of clickbait</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
            <StatCard icon={BookOpen} label="Articles" value={`${totalArticles}+`} color="blue" />
            <StatCard icon={Users} label="Readers" value="50K+" color="purple" />
            <StatCard icon={Award} label="Cases" value="1.2K+" color="green" />
            <StatCard icon={Zap} label="Rating" value="4.9" color="amber" />
          </div>

          <div className="max-w-2xl mx-auto">
            <form action="/search" method="GET" className="relative">
              <div className="group flex items-center gap-4 p-5 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg hover:shadow-2xl hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <input
                  type="text"
                  name="q"
                  placeholder="Search articles, tutorials, or tips..."
                  className="flex-grow bg-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 text-lg font-medium focus:outline-none"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition-all"
                >
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center">
                Example: "laptop slow", "phone dead", "SSD upgrade"
              </p>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {featuredArticle && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-red-500 to-orange-500 rounded-full" />
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Flame className="w-6 h-6 text-orange-500" />
                  Featured Article
                </h2>
              </div>
              <Link
                href={`/${featuredArticle.slug}`}
                className="hidden sm:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:gap-3 transition-all group"
              >
                Read Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <Link href={`/${featuredArticle.slug}`} className="group block">
              <article className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-500">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
                    <SafeImage
                      src={featuredArticle.thumbnail || `/og/${featuredArticle.slug}.webp`}
                      fallbackSrc="/og.webp"
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/20" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
                        <Flame className="w-3.5 h-3.5" />
                        Featured
                      </span>
                    </div>
                  </div>

                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 mb-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(featuredArticle.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {featuredArticle.readingTime} min read
                      </span>
                    </div>

                    <h2 className="text-2xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-slate-600 dark:text-slate-400 text-lg mb-6 line-clamp-3">
                      {featuredArticle.excerpt}
                    </p>

                    <div className="flex items-center gap-2 flex-wrap mb-6">
                      {featuredArticle.tags?.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-700/50"
                        >
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition-all">
                      Read Full Article
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </section>
        )}

        <div className="mb-12 flex justify-center">
          <Suspense fallback={<div className="w-full max-w-4xl h-32 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="horizontal" />
          </Suspense>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Filter className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              Browse by Topic
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link key={topic.id} href={`/artikel?category=${topic.id}`} className="group block">
                  <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-transparent hover:shadow-2xl transition-all duration-300 h-full overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${topic.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    />
                    <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500`} />

                    <div className="relative">
                      <div
                        className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${topic.color} mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {topic.title}
                      </h3>

                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                        {topic.desc}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {topic.count}+ articles
                        </span>
                        <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 group-hover:gap-2 transition-all">
                          <span className="text-sm font-semibold">Explore</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mb-12 flex justify-center">
          <Suspense fallback={<div className="w-full max-w-md h-64 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="rectangle" />
          </Suspense>
        </div>

        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full" />
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-500" />
                Latest Updates
              </h2>
            </div>
            <Link
              href="/artikel"
              className="hidden sm:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:gap-3 transition-all group"
            >
              View All
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {latestArticles.map((article) => (
              <Link key={article.slug} href={`/${article.slug}`} className="group block">
                <article className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="flex gap-4 p-4">
                    <div className="flex-shrink-0 w-32 h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <SafeImage
                        src={article.thumbnail || `/og/${article.slug}.webp`}
                        fallbackSrc="/og.webp"
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                          <Calendar className="w-3.5 h-3.5" />
                          <time dateTime={article.date}>
                            {new Date(article.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </time>
                          <span>•</span>
                          <Clock className="w-3.5 h-3.5" />
                          <span>{article.readingTime} min</span>
                        </div>

                        <h3 className="font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {article.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {article.tags?.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>

        {moreArticles.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Eye className="w-5 h-5 text-purple-500" />
                More Articles
              </h3>
            </div>
            <div className="space-y-3">
              {moreArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/${article.slug}`}
                  className="group flex gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                >
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <SafeImage
                      src={article.thumbnail || `/og/${article.slug}.webp`}
                      fallbackSrc="/og.webp"
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <time dateTime={article.date}>
                        {new Date(article.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      <span>•</span>
                      <span>{article.readingTime} min read</span>
                    </div>

                    <h4 className="font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {article.title}
                    </h4>

                    {article.tags && article.tags.length > 0 && (
                      <div className="flex items-center gap-2 mt-2">
                        {article.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex-shrink-0 flex items-center">
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mb-12 flex justify-center">
          <Suspense fallback={<div className="w-full max-w-4xl h-48 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="responsive" />
          </Suspense>
        </div>

        <section className="mb-16">
          <SubscriptionSection />
        </section>

        <div className="mb-12 flex justify-center">
          <Suspense fallback={<div className="w-full max-w-4xl h-32 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="horizontal" />
          </Suspense>
        </div>

        <section className="mb-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600 p-8 md:p-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-300/20 rounded-full blur-3xl" />

            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white text-sm font-medium mb-4">
                  <MessageCircle className="w-4 h-4" />
                  <span>24/7 Support</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Need Expert Help?
                  <br />
                  <span className="text-green-100">Chat with Our Technician</span>
                </h2>
                <p className="text-green-50 text-lg mb-6">
                  Get free consultation and diagnosis from certified ATEI technicians.
                  Fast response, honest advice, no obligation.
                </p>
                <div className="flex flex-wrap gap-4">
                  <SmartLink
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-green-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-lg"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat WhatsApp
                  </SmartLink>
                  <Link
                    href="/layanan"
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white px-6 py-4 font-medium transition-colors"
                  >
                    View Services
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              <div className="hidden lg:block">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-white">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold">Certified Technician</div>
                        <div className="text-sm text-green-100">ATEI Certified</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-white">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold">Fast Response</div>
                        <div className="text-sm text-green-100">Average 5 minutes</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-white">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold">2-Month Warranty</div>
                        <div className="text-sm text-green-100">All repairs guaranteed</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mb-12 flex justify-center">
          <Suspense fallback={<div className="w-full max-w-4xl h-32 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="horizontal" />
          </Suspense>
        </div>

        <div className="text-center pb-12">
          <SmartLink
            href="/artikel"
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 hover:shadow-xl hover:-translate-y-0.5 transition-all group"
          >
            View All Articles
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </SmartLink>
        </div>
      </div>
    </main>
  );
}


function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    green: "from-green-500 to-green-600",
    amber: "from-amber-500 to-amber-600",
  }[color];

  return (
    <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
      <div
        className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${colorClasses} opacity-10 rounded-bl-3xl rounded-tr-2xl`}
      />
      <div
        className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${colorClasses} mb-3`}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
    </div>
  );
}

function SubscriptionSection() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-8 md:p-12 shadow-2xl border border-blue-800/30">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

      <div className="relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-blue-200 text-sm font-medium mb-4">
            <Crown className="w-4 h-4" />
            <span>Fitur Langganan</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Upgrade untuk Pengalaman<br />
            <span className="text-blue-300">Premium Tanpa Iklan</span>
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket termasuk 30 hari uji coba gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center">
                <User className="w-4 h-4 text-slate-300" />
              </div>
              <h3 className="font-bold text-white">Free</h3>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-white">Rp 0</span>
              <span className="text-sm text-slate-400">/selamanya</span>
            </div>
            <ul className="space-y-1.5 text-xs text-blue-100">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>Akses semua artikel</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>Dengan iklan</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>Email support</span>
              </li>
            </ul>
          </div>

          <div className="relative p-5 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl border border-cyan-400/30 shadow-lg shadow-cyan-500/10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[10px] font-bold rounded-full shadow-lg">
                <Zap className="w-3 h-3" /> PALING POPULER
              </span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/30 flex items-center justify-center">
                <Zap className="w-4 h-4 text-cyan-300" />
              </div>
              <h3 className="font-bold text-white">Pro</h3>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-cyan-200">Rp 299K</span>
              <span className="text-sm text-slate-400">/bulan</span>
            </div>
            <ul className="space-y-1.5 text-xs text-blue-100">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Tanpa iklan (Ad-free)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Konten premium eksklusif</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Priority support 24/7</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Advanced analytics</span>
              </li>
            </ul>
          </div>

          <div className="p-5 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-purple-500/30 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-purple-300" />
              </div>
              <h3 className="font-bold text-white">Enterprise</h3>
            </div>
            <div className="mb-3">
              <span className="text-2xl font-bold text-white">Rp 999K</span>
              <span className="text-sm text-slate-400">/bulan</span>
            </div>
            <ul className="space-y-1.5 text-xs text-blue-100">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Semua fitur Pro</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Unlimited team members</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>Account manager pribadi</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                <span>SLA 99.9% uptime</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <SmartLink
            href="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-cyan-500/30 hover:scale-105"
          >
            <Crown className="w-5 h-5" />
            <span>Upgrade Sekarang</span>
            <ArrowRight className="w-5 h-5" />
          </SmartLink>
          <p className="text-xs text-blue-200 mt-4">
            <Shield className="w-3 h-3 inline mr-1" />
            30 hari uji coba gratis untuk Pro & Enterprise. Tanpa komitmen.
          </p>
        </div>
      </div>
    </div>
  );
}