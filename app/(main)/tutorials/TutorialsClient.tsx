"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen, Search, Filter, Clock, Eye, ArrowRight,
  Sparkles, TrendingUp, Award, ChevronRight,
  Smartphone, Laptop, HardDrive, Cpu, Wifi, Shield,
  Zap, Calendar, User, Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import AdUnit from "@/components/ads/AdUnit";

interface Tutorial {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover_image: string | null;
  category: string;
  tags: string[];
  read_time: number;
  views: number;
  created_at: string;
  author?: {
    name: string;
    avatar?: string;
  };
}

interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
}

interface TutorialsClientProps {
  initialTutorials: Tutorial[];
  categories: Category[];
}

const CATEGORY_ICONS: Record<string, any> = {
  smartphone: Smartphone,
  laptop: Laptop,
  "data-recovery": HardDrive,
  hardware: Cpu,
  network: Wifi,
  security: Shield,
};

const CATEGORY_COLORS: Record<string, string> = {
  smartphone: "from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30",
  laptop: "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30",
  "data-recovery": "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
  hardware: "from-orange-500/20 to-red-500/20 text-orange-400 border-orange-500/30",
  network: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
  security: "from-red-500/20 to-pink-500/20 text-red-400 border-red-500/30",
};

export default function TutorialsClient({ initialTutorials, categories }: TutorialsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"latest" | "popular" | "trending">("latest");

  const filteredTutorials = useMemo(() => {
    let filtered = [...initialTutorials];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.excerpt?.toLowerCase().includes(query) ||
          t.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((t) => t.category === selectedCategory);
    }

    if (sortBy === "popular") {
      filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
    } else if (sortBy === "trending") {
      filtered.sort((a, b) => (b.views || 0) * 0.7 + new Date(b.created_at).getTime() * 0.0000001 - (a.views || 0) * 0.7 - new Date(a.created_at).getTime() * 0.0000001);
    } else {
      filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    return filtered;
  }, [initialTutorials, searchQuery, selectedCategory, sortBy]);

  const featuredTutorial = initialTutorials[0];
  const stats = {
    total: initialTutorials.length,
    categories: new Set(initialTutorials.map((t) => t.category)).size,
    totalViews: initialTutorials.reduce((sum, t) => sum + (t.views || 0), 0),
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative py-20 overflow-hidden border-b border-zinc-800/60">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d4aa]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent leading-tight">
              Tutorials & Guides
            </h1>

            <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
              Step-by-step guides for smartphone repair, laptop maintenance, data recovery, and more.
              Written by <span className="text-white font-medium">ATEI-Certified</span> technicians.
            </p>

            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
                <BookOpen className="w-6 h-6 text-[#00d4aa] mb-2 mx-auto" />
                <div className="text-2xl font-bold text-white mb-1">{stats.total}</div>
                <div className="text-xs text-zinc-500">Tutorials</div>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
                <Tag className="w-6 h-6 text-blue-400 mb-2 mx-auto" />
                <div className="text-2xl font-bold text-white mb-1">{stats.categories}</div>
                <div className="text-xs text-zinc-500">Categories</div>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
                <Eye className="w-6 h-6 text-purple-400 mb-2 mx-auto" />
                <div className="text-2xl font-bold text-white mb-1">{stats.totalViews.toLocaleString()}</div>
                <div className="text-xs text-zinc-500">Total Views</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 border-b border-zinc-800/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex justify-center">
            <AdUnit type="BANNER_728x90" className="w-full max-w-[728px]" />
          </div>
        </div>
      </section>

      {featuredTutorial && (
        <section className="py-12 border-b border-zinc-800/60">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-[#00d4aa]" />
              <h2 className="text-2xl font-bold text-white">Featured Tutorial</h2>
            </div>

            <Link href={`/tutorials/${featuredTutorial.slug}`}>
              <Card className="group relative overflow-hidden bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl hover:border-[#00d4aa]/30 transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative aspect-video md:aspect-auto md:h-full min-h-[300px] overflow-hidden">
                    {featuredTutorial.cover_image ? (
                      <Image
                        src={featuredTutorial.cover_image}
                        alt={featuredTutorial.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/20 to-blue-500/20 flex items-center justify-center">
                        <BookOpen className="w-20 h-20 text-[#00d4aa]/50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                  </div>

                  <CardContent className="p-8 flex flex-col justify-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#00d4aa] transition-colors">
                      {featuredTutorial.title}
                    </h3>
                    <p className="text-zinc-400 mb-6 leading-relaxed line-clamp-3">
                      {featuredTutorial.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-zinc-500 mb-6">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        <span>{featuredTutorial.read_time} min read</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Eye className="w-4 h-4" />
                        <span>{featuredTutorial.views?.toLocaleString() || 0} views</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(featuredTutorial.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                      </div>
                    </div>

                    <div className="flex items-center text-[#00d4aa] font-medium group-hover:gap-3 gap-2 transition-all">
                      Read Tutorial <ArrowRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </div>
              </Card>
            </Link>
          </div>
        </section>
      )}

      <section className="py-8 border-b border-zinc-800/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-xl p-4 backdrop-blur-sm">
            <AdUnit type="NATIVE_BANNER" className="w-full" />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-zinc-900/50 border-zinc-800 h-11"
              />
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-9 pr-10 h-11 rounded-lg bg-zinc-900/50 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 appearance-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <TrendingUp className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="pl-9 pr-10 h-11 rounded-lg bg-zinc-900/50 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 appearance-none cursor-pointer"
                >
                  <option value="latest">Latest</option>
                  <option value="popular">Most Popular</option>
                  <option value="trending">Trending</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all border",
                selectedCategory === "all"
                  ? "bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/30"
                  : "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-700"
              )}
            >
              All ({initialTutorials.length})
            </button>
            {categories.map((cat) => {
              const count = initialTutorials.filter((t) => t.category === cat.slug).length;
              const Icon = CATEGORY_ICONS[cat.slug] || BookOpen;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all border flex items-center gap-2",
                    selectedCategory === cat.slug
                      ? "bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/30"
                      : "bg-zinc-900/50 text-zinc-400 border-zinc-800 hover:border-zinc-700"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.name} ({count})
                </button>
              );
            })}
          </div>

          {filteredTutorials.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-zinc-700" />
              <h3 className="text-xl font-semibold text-zinc-300 mb-2">No tutorials found</h3>
              <p className="text-zinc-500">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTutorials.map((tutorial, index) => {
                  const Icon = CATEGORY_ICONS[tutorial.category] || BookOpen;
                  const colorClass = CATEGORY_COLORS[tutorial.category] || "from-zinc-500/20 to-zinc-600/20 text-zinc-400 border-zinc-500/30";

                  return (
                    <div key={tutorial.id}>
                      <Link href={`/tutorials/${tutorial.slug}`}>
                        <Card className="group h-full bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl hover:border-[#00d4aa]/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                          <div className="relative aspect-video overflow-hidden">
                            {tutorial.cover_image ? (
                              <Image
                                src={tutorial.cover_image}
                                alt={tutorial.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <div className={cn("absolute inset-0 bg-gradient-to-br flex items-center justify-center", colorClass.split(" ").slice(0, 2).join(" "))}>
                                <Icon className="w-16 h-16 opacity-50" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                            <div className="absolute top-3 left-3">
                              <Badge className={cn("backdrop-blur-sm border", colorClass)}>
                                <Icon className="w-3 h-3 mr-1" />
                                {tutorial.category}
                              </Badge>
                            </div>
                          </div>

                          <CardContent className="p-5">
                            <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-[#00d4aa] transition-colors">
                              {tutorial.title}
                            </h3>
                            <p className="text-sm text-zinc-400 mb-4 line-clamp-2 leading-relaxed">
                              {tutorial.excerpt}
                            </p>

                            <div className="flex items-center justify-between text-xs text-zinc-500 pt-4 border-t border-zinc-800/60">
                              <div className="flex items-center gap-3">
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  <span>{tutorial.read_time}m</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>{(tutorial.views || 0).toLocaleString()}</span>
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#00d4aa] group-hover:translate-x-1 transition-all" />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>

                      {(index === 2 || index === 8) && (
                        <div className="col-span-1 md:col-span-2 lg:col-span-3 my-6">
                          <div className="flex justify-center">
                            <AdUnit type="BANNER_728x90" className="w-full max-w-[728px]" />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-12 pt-8 border-t border-zinc-800/40">
                <div className="flex justify-center">
                  <AdUnit type="BANNER_300x250" className="w-full max-w-[300px]" />
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-6 border-t border-zinc-800/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex justify-center">
            <AdUnit type="BANNER_320x50" className="w-full max-w-[320px]" />
          </div>
        </div>
      </section>
    </div>
  );
}