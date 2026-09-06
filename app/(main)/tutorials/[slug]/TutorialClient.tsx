"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  BookOpen, Clock, Eye, Calendar, User, ArrowLeft,
  ArrowRight, ChevronRight, Tag, Share2, Bookmark,
  ThumbsUp, MessageCircle, Smartphone, Laptop,
  HardDrive, Cpu, Wifi, Shield, Check, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface Tutorial {
  id: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  cover_image: string | null;
  category: string;
  tags: string[];
  read_time: number;
  views: number;
  created_at: string;
  updated_at: string;
  author?: {
    name: string;
    avatar?: string;
  };
}

interface TutorialClientProps {
  tutorial: Tutorial;
  related: Tutorial[];
}

const CATEGORY_ICONS: Record<string, any> = {
  smartphone: Smartphone,
  laptop: Laptop,
  "data-recovery": HardDrive,
  hardware: Cpu,
  network: Wifi,
  security: Shield,
};

export default function TutorialClient({ tutorial, related }: TutorialClientProps) {
  const [toc, setToc] = useState<{ id: string; text: string; level: number }[]>([]);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Extract TOC from content
  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(tutorial.content, "text/html");
    const headings = doc.querySelectorAll("h2, h3");
    const items = Array.from(headings).map((h) => ({
      id: h.id || h.textContent?.toLowerCase().replace(/\s+/g, "-") || "",
      text: h.textContent || "",
      level: h.tagName === "H2" ? 2 : 3,
    }));
    setToc(items);

    // Add IDs to headings in content
    const contentEl = document.getElementById("tutorial-content");
    if (contentEl) {
      const headings = contentEl.querySelectorAll("h2, h3");
      headings.forEach((h, idx) => {
        if (!h.id) {
          h.id = items[idx]?.id || `heading-${idx}`;
        }
      });
    }
  }, [tutorial.content]);

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const headings = toc.map((item) => document.getElementById(item.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 150;

      for (let i = headings.length - 1; i >= 0; i--) {
        const heading = headings[i];
        if (heading && heading.offsetTop <= scrollPosition) {
          setActiveSection(toc[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [toc]);

  const Icon = CATEGORY_ICONS[tutorial.category] || BookOpen;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: tutorial.title,
        text: tutorial.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Hero Section */}
      <section className="relative py-16 border-b border-zinc-800/60 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 via-transparent to-transparent pointer-events-none" />
        {tutorial.cover_image && (
          <div className="absolute inset-0 opacity-20">
            <Image src={tutorial.cover_image} alt="" fill className="object-cover blur-2xl" />
            <div className="absolute inset-0 bg-zinc-950/80" />
          </div>
        )}

        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/tutorials" className="hover:text-white transition-colors">Tutorials</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-zinc-300 truncate max-w-[200px]">{tutorial.title}</span>
          </nav>

          <Link
            href="/tutorials"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-[#00d4aa] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Tutorials
          </Link>

          <Badge className={cn("mb-4 border backdrop-blur-sm", "bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20")}>
            <Icon className="w-3 h-3 mr-1" />
            {tutorial.category}
          </Badge>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {tutorial.title}
          </h1>

          <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
            {tutorial.excerpt}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-500 pb-6 border-b border-zinc-800/60">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00d4aa] to-[#00b894] flex items-center justify-center text-white text-xs font-bold">
                {tutorial.author?.name?.charAt(0) || "R"}
              </div>
              <div>
                <div className="text-zinc-300 font-medium">{tutorial.author?.name || "Rizelwinhaner"}</div>
                <div className="text-xs">ATEI-Certified Technician</div>
              </div>
            </div>

            <Separator orientation="vertical" className="h-8 bg-zinc-800" />

            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>{new Date(tutorial.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{tutorial.read_time} min read</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span>{tutorial.views?.toLocaleString() || 0} views</span>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShare}
                className="text-zinc-400 hover:text-white"
              >
                <Share2 className="w-4 h-4 mr-1" /> Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={cn("hover:text-[#00d4aa]", isBookmarked && "text-[#00d4aa]")}
              >
                <Bookmark className={cn("w-4 h-4 mr-1", isBookmarked && "fill-current")} />
                {isBookmarked ? "Saved" : "Save"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content with TOC */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-[1fr_280px] gap-12">
            {/* Main Content */}
            <article className="min-w-0">
              {/* Cover Image */}
              {tutorial.cover_image && (
                <div className="relative aspect-video rounded-xl overflow-hidden mb-8 border border-zinc-800/60">
                  <Image
                    src={tutorial.cover_image}
                    alt={tutorial.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Tutorial Content */}
              <div
                id="tutorial-content"
                className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-headings:font-bold prose-headings:scroll-mt-24 prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-b prose-h2:border-zinc-800/60 prose-h2:pb-4 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-p:text-zinc-300 prose-p:leading-relaxed prose-p:mb-6 prose-a:text-[#00d4aa] prose-a:no-underline hover:prose-a:underline prose-strong:text-white prose-code:text-[#00d4aa] prose-code:bg-zinc-900/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-[''] prose-code:after:content-[''] prose-pre:bg-zinc-900/80 prose-pre:border prose-pre:border-zinc-800/60 prose-pre:rounded-xl prose-img:rounded-xl prose-img:border prose-img:border-zinc-800/60 prose-li:text-zinc-300 prose-blockquote:border-[#00d4aa]/50 prose-blockquote:text-zinc-300"
                dangerouslySetInnerHTML={{ __html: tutorial.content }}
              />

              {/* Tags */}
              {tutorial.tags && tutorial.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-zinc-800/60">
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="w-4 h-4 text-zinc-500" />
                    <span className="text-sm font-medium text-zinc-400">Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tutorial.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-zinc-700 text-zinc-400 hover:border-[#00d4aa]/50 hover:text-[#00d4aa] transition-colors cursor-pointer">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Author Card */}
              <div className="mt-12 p-6 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4aa] to-[#00b894] flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                    {tutorial.author?.name?.charAt(0) || "R"}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-zinc-500 mb-1">Written by</div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {tutorial.author?.name || "Rizelwinhaner"}
                    </h4>
                    <p className="text-sm text-zinc-400 mb-3">
                      ATEI-Certified Electronics Technician • Founder of Riz.Net
                    </p>
                    <p className="text-sm text-zinc-500 leading-relaxed">
                      Professional repair services with 2-month warranty. 24/7 WhatsApp consultation available.
                    </p>
                  </div>
                </div>
              </div>

              {/* Related Tutorials */}
              {related.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-white mb-6">Related Tutorials</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {related.map((rel) => {
                      const RelIcon = CATEGORY_ICONS[rel.category] || BookOpen;
                      return (
                        <Link key={rel.id} href={`/tutorials/${rel.slug}`}>
                          <Card className="group h-full bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl hover:border-[#00d4aa]/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                            <div className="relative aspect-video overflow-hidden">
                              {rel.cover_image ? (
                                <Image
                                  src={rel.cover_image}
                                  alt={rel.title}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                              ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/20 to-blue-500/20 flex items-center justify-center">
                                  <RelIcon className="w-12 h-12 opacity-50" />
                                </div>
                              )}
                            </div>
                            <CardContent className="p-4">
                              <h4 className="text-sm font-semibold text-white mb-2 line-clamp-2 group-hover:text-[#00d4aa] transition-colors">
                                {rel.title}
                              </h4>
                              <div className="flex items-center gap-3 text-xs text-zinc-500">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{rel.read_time}m</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Eye className="w-3 h-3" />
                                  <span>{(rel.views || 0).toLocaleString()}</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="mt-12 p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Need Professional Help?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Our ATEI-Certified technicians are available 24/7 for smartphone, laptop, and PC repairs with 2-month warranty.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://wa.me/6282257660240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#00d4aa] hover:bg-[#00b894] text-white font-medium transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
                  >
                    View Services <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Table of Contents Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <div className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#00d4aa]" />
                    On this page
                  </h4>
                  <nav className="space-y-1">
                    {toc.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={cn(
                          "block text-sm transition-colors py-1 border-l-2 pl-3",
                          item.level === 3 && "ml-3 text-xs",
                          activeSection === item.id
                            ? "text-[#00d4aa] border-[#00d4aa] font-medium"
                            : "text-zinc-500 border-transparent hover:text-zinc-300"
                        )}
                      >
                        {item.text}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Quick Info */}
                <div className="mt-6 p-6 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <h4 className="text-sm font-semibold text-white mb-4">Tutorial Info</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Category</span>
                      <span className="text-zinc-300 capitalize">{tutorial.category}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Reading time</span>
                      <span className="text-zinc-300">{tutorial.read_time} min</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Published</span>
                      <span className="text-zinc-300">
                        {new Date(tutorial.created_at).toLocaleDateString("id-ID", { month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Views</span>
                      <span className="text-zinc-300">{tutorial.views?.toLocaleString() || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}