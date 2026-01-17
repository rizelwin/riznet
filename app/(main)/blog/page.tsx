// app/blog/page.tsx
import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdSlot } from "@/components/ad-slot";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { SafeImage } from "@/components/safe-image";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Tech Blog & Repair Tips | Riz.Net",
  description:
    "Honest, practical guides on phone/laptop repair, digital security, and performance optimization — based on 1,200+ real cases in Jakarta.",
};

interface Topic {
  id: string;
  title: string;
  desc: string;
  count: number;
}

const topics: Topic[] = [
  {
    id: "hp",
    title: "Phones & Smartphones",
    desc: "Battery care, software troubleshooting, data recovery, and hardware repair guides.",
    count: 30,
  },
  {
    id: "laptop",
    title: "Laptops & PCs",
    desc: "Performance tuning, RAM/SSD upgrades, overheating fixes, and Windows troubleshooting.",
    count: 25,
  },
  {
    id: "keamanan",
    title: "Security & Privacy",
    desc: "Malware protection, personal data safety, and secure online shopping practices.",
    count: 15,
  },
  {
    id: "game",
    title: "Gaming & Performance",
    desc: "FPS optimization, game settings, and breathing new life into older gaming laptops.",
    count: 12,
  },
  {
    id: "internet",
    title: "Internet & Networking",
    desc: "Wi-Fi signal boosting, data-saving tips, and fixing slow connection issues.",
    count: 10,
  },
];

export default function BlogPage() {
  const allArticles = getAllArticles();
  const latestArticles = allArticles.slice(0, 4);

  return (
    <>
      <main className="container py-8">
        <h1
          className="text-4xl font-bold mb-4"
          style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}
        >
          Tech Insights from Riz.Net
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl leading-relaxed">
          Practical, no-nonsense advice based on hands-on experience with{" "}
          <strong className="text-foreground">1,200+ devices</strong>.  
          Written by Riz.Net’s certified technician —{" "}
          <strong className="text-foreground">honest, factual, free of clickbait</strong>.
        </p>

        <div className="blog-ads-slot mb-10">
          <Suspense fallback={<div className="h-24 bg-muted animate-pulse rounded"/>}>
            <AdSlot adSlot="5780382954" format="horizontal"/>
          </Suspense>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {topics.map((topic) => (
            <Link
              key={topic.id}
              href={`/artikel?category=${topic.id}`}
              className="block group no-underline"
            >
              <Card className="p-6 h-full border border-border hover:border-gray-400 transition-colors duration-200">
                <h2
                  className="text-xl font-bold mb-2 group-hover:text-gray-900 dark:group-hover:text-white"
                  style={{ fontFamily: '"Georgia", serif', lineHeight: 1.3 }}
                >
                  {topic.title}
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {topic.desc}
                </p>
                <span className="inline-block text-sm font-medium text-gray-600 dark:text-gray-400">
                  {topic.count}+ articles
                </span>
              </Card>
            </Link>
          ))}
        </div>

        <div className="blog-ads-slot mb-10">
          <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded"/>}>
            <AdSlot adSlot="5780382954" format="rectangle"/>
          </Suspense>
        </div>

        <section className="mb-12">
          <h2
            className="text-2xl font-bold mb-6 text-foreground"
            style={{ fontFamily: '"Georgia", serif' }}
          >
            Latest Updates
          </h2>
          <div className="widget bg-card rounded-xl shadow-md border overflow-hidden">
            <div className="bg-card border-b border-border p-4">
              <h3
                className="font-semibold text-lg text-foreground"
                style={{ fontFamily: '"Georgia", serif' }}
              >
                News & Tech Tips
              </h3>
            </div>
            <div className="divide-y divide-border">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/${article.slug}`}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-muted transition-colors duration-200 group"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border border-border">
                    <SafeImage
                      src={article.thumbnail || `/og/${article.slug}.jpg`}
                      fallbackSrc="/og.jpg"
                      alt={article.title}
                      className="w-full h-full object-cover"
                      width={64}
                      height={64}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs text-muted-foreground block">
                      {new Date(article.date).toLocaleDateString("id-ID")}
                    </span>
                    <h4 className="font-medium mt-1 text-foreground line-clamp-2 group-hover:text-primary">
                      {article.title}
                    </h4>
                  </div>
                  <svg
                    className="w-4 h-4 text-muted-foreground ml-1 flex-shrink-0 group-hover:text-primary transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="blog-ads-slot mb-8">
          <Suspense fallback={<div className="h-48 bg-muted animate-pulse rounded"/>}>
            <AdSlot adSlot="5780382954" format="responsive"/>
          </Suspense>
        </div>

        <div className="text-center">
          <Button
            asChild
            variant="default"
            size="lg"
            className="px-8 py-4 bg-black hover:bg-gray-800 text-white"
          >
            <Link href="/artikel" className="flex items-center justify-center">
              View All Articles
              <ChevronRight className="ml-2 h-5 w-5"/>
            </Link>
          </Button>
        </div>
      </main>
    </>
  );
}