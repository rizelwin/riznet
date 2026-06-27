import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdSlot } from "@/components/ad-slot";
import { SafeImage } from "@/components/safe-image";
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
  Sparkles
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tech Blog & Expert Repair Guides | Riz.Net",
  description: "Professional tech insights based on 1,200+ real repair cases. Expert guides for phones, laptops, security, and performance optimization.",
  keywords: ["tech blog", "repair guides", "laptop repair", "phone troubleshooting", "tech tips"],
  openGraph: {
    title: "Tech Blog | Riz.Net",
    description: "Expert tech guides and repair tips",
    url: "https://riznetofficial.com/blog",
    images: ["https://riznetofficial.com/og.jpg"],
  },
};

interface Topic {
  id: string;
  title: string;
  desc: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const topics: Topic[] = [
  {
    id: "hp",
    title: "Phones & Smartphones",
    desc: "Battery care, software troubleshooting, data recovery, and hardware repair guides.",
    count: 30,
    icon: Smartphone,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "laptop",
    title: "Laptops & PCs",
    desc: "Performance tuning, RAM/SSD upgrades, overheating fixes, and Windows troubleshooting.",
    count: 25,
    icon: Laptop,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "keamanan",
    title: "Security & Privacy",
    desc: "Malware protection, personal data safety, and secure online practices.",
    count: 15,
    icon: Shield,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "game",
    title: "Gaming & Performance",
    desc: "FPS optimization, game settings, and breathing new life into older gaming laptops.",
    count: 12,
    icon: Gamepad2,
    color: "from-orange-500 to-red-500",
  },
  {
    id: "internet",
    title: "Internet & Networking",
    desc: "Wi-Fi signal boosting, data-saving tips, and fixing slow connection issues.",
    count: 10,
    icon: Wifi,
    color: "from-indigo-500 to-blue-500",
  },
];

export default function BlogPage() {
  const allArticles = getAllArticles();
  const sortedArticles = [...allArticles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  const featuredArticle = sortedArticles[0];
  const latestArticles = sortedArticles.slice(1, 5);
  const moreArticles = sortedArticles.slice(5, 9);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Tech Insights from <span className="text-blue-600 dark:text-blue-400">Riz.Net</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Practical, no-nonsense advice based on hands-on experience with{" "}
            <strong className="text-slate-900 dark:text-white">1,200+ devices</strong>.
            Written by certified technician —{" "}
            <strong className="text-slate-900 dark:text-white">honest, factual, free of clickbait</strong>.
          </p>
        </div>

        {featuredArticle && (
          <section className="mb-16">
            <Link href={`/${featuredArticle.slug}`} className="group block">
              <article className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-300">
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="relative aspect-[16/9] lg:aspect-auto overflow-hidden">
                    <SafeImage
                      src={featuredArticle.thumbnail || `/og/${featuredArticle.slug}.jpg`}
                      fallbackSrc="/og.jpg"
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-red-500 text-white text-xs font-bold rounded-full uppercase tracking-wider shadow-lg">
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
                      {featuredArticle.tags?.slice(0, 3).map(tag => (
                        <span key={tag} className="text-xs px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition-all">
                      Read Full Article <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          </section>
        )}

        <div className="mb-12">
          <Suspense fallback={<div className="h-24 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="horizontal" />
          </Suspense>
        </div>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Browse by Topic
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.id}
                  href={`/artikel?category=${topic.id}`}
                  className="group block"
                >
                  <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-transparent hover:shadow-xl transition-all duration-300 h-full overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                    
                    <div className="relative">
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${topic.color} mb-4 shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {topic.title}
                      </h3>
                      
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                        {topic.desc}
                      </p>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          {topic.count}+ articles
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="mb-12">
          <Suspense fallback={<div className="h-64 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="rectangle" />
          </Suspense>
        </div>

        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-blue-600 rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Latest Updates
              </h2>
            </div>
            <Link
              href="/artikel"
              className="hidden sm:flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:gap-3 transition-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {latestArticles.map((article) => (
              <Link key={article.slug} href={`/${article.slug}`} className="group block">
                <article className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex gap-4 p-4">
                    <div className="flex-shrink-0 w-32 h-32 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <SafeImage
                        src={article.thumbnail || `/og/${article.slug}.jpg`}
                        fallbackSrc="/og.jpg"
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
                        {article.tags?.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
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
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              More Articles
            </h3>
            <div className="space-y-3">
              {moreArticles.map(article => (
                <Link
                  key={article.slug}
                  href={`/${article.slug}`}
                  className="group flex gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                >
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <SafeImage
                      src={article.thumbnail || `/og/${article.slug}.jpg`}
                      fallbackSrc="/og.jpg"
                      alt={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                      <time dateTime={article.date}>
                        {new Date(article.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                      <span>•</span>
                      <span>{article.readingTime} min read</span>
                    </div>
                    
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {article.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mb-12">
          <Suspense fallback={<div className="h-48 bg-slate-200 dark:bg-slate-800 animate-pulse rounded-2xl" />}>
            <AdSlot adSlot="5780382954" format="responsive" />
          </Suspense>
        </div>

        <div className="text-center">
          <Link
            href="/artikel"
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-semibold hover:bg-slate-800 dark:hover:bg-slate-100 hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            View All Articles
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </main>
  );
}