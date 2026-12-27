'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AdUnit from '@/components/ads/AdUnit';
import { 
  Globe, TrendingUp, Clock, Eye, Search, Filter, Zap,
  Flame, Radio, Calendar, ArrowRight, ChevronRight, MapPin,
  Newspaper, Bookmark, Share2, BookmarkCheck, Play,
  BarChart3, DollarSign, Activity, Hash, ExternalLink,
  Landmark, TrendingUp as TrendIcon, Cpu, Trophy, Microscope, 
  HeartPulse, Film, LayoutGrid, AlertCircle, Wifi
} from 'lucide-react';
import { 
  worldNews, regions, categories, liveTicker, 
  trendingTopics, marketData,
  type NewsArticle 
} from './_data/news-data';


const CategoryIcon = ({ name, className }: { name: string; className?: string }) => {
  const iconMap: Record<string, any> = {
    'all': LayoutGrid,
    'politics': Landmark,
    'economy': TrendIcon,
    'tech': Cpu,
    'sports': Trophy,
    'science': Microscope,
    'health': HeartPulse,
    'entertainment': Film,
  };
  
  const IconComponent = iconMap[name] || LayoutGrid;
  return <IconComponent className={className} />;
};

const getOptimizedThumbnail = (article: NewsArticle) => {
  if (!article.thumbnail) return '/og/default.webp';
  
  return article.thumbnail;
};

const getFallbackImage = (category: string) => {
  const fallbacks: Record<string, string> = {
    'tech': '/images/blog/emulator-banner.webp',
    'politics': '/images/logo.webp',
    'sports': '/images/blog/fixspeakerinfinix.webp',
    'science': '/images/blog/win11-25h2-banner.webp',
    'health': '/images/blog/ram-full-illustration.webp',
    'economy': '/images/blog/DPC_WATCHDOG_VIOLATION.webp',
    'entertainment': '/images/blog/blackarch-install-banner.webp',
  };
  return fallbacks[category] || '/og/default.webp';
};

const formatViews = (views: number) => {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
  return views.toString();
};

export default function WorldNewsClient() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % liveTicker.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const filteredArticles = useMemo(() => {
    return worldNews.filter((article) => {
      let matchRegion = false;
      
      if (selectedRegion === 'all') {
        matchRegion = true;
      } else if (selectedRegion === 'indonesia') {
        matchRegion = article.country === 'Indonesia' || article.region === 'indonesia';
      } else {
        matchRegion = article.region === selectedRegion;
      }

      const matchCategory = selectedCategory === 'all' || article.category === selectedCategory;
      const matchSearch = searchQuery === '' || 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
        
      return matchRegion && matchCategory && matchSearch;
    });
  }, [selectedRegion, selectedCategory, searchQuery]);

  const breakingNews = useMemo(() => {
    if (selectedRegion !== 'all' && selectedRegion !== 'indonesia') return [];
    return filteredArticles.filter(a => a.isBreaking).slice(0, 4); // Limit to 4 items
  }, [filteredArticles, selectedRegion]);

  const featuredNews = useMemo(() => {
    if (selectedRegion !== 'all') return [];
    return filteredArticles.filter(a => a.isFeatured && !a.isBreaking).slice(0, 6);
  }, [filteredArticles, selectedRegion]);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>, category: string) => {
    e.currentTarget.src = getFallbackImage(category);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-foreground font-sans selection:bg-blue-500/30">
      
      <div className="bg-gradient-to-r from-red-600 via-red-700 to-red-600 text-white py-2 overflow-hidden relative z-20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0 bg-red-800/30 px-3 py-1 rounded-full backdrop-blur-sm border border-red-500/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="font-bold text-xs uppercase tracking-wider">Breaking</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tickerIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex-1 text-sm font-medium truncate"
            >
              {liveTicker[tickerIndex].text}
            </motion.div>
          </AnimatePresence>
          <Radio className="w-4 h-4 flex-shrink-0 animate-pulse text-red-200" />
        </div>
      </div>

      <section className="relative bg-slate-900 text-white overflow-hidden pb-12 pt-16 md:pt-24">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen" />

        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
              World News<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                Real-Time Intelligence
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Comprehensive coverage from 195+ countries. From geopolitical shifts to technological breakthroughs, stay ahead of the curve.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto relative group z-10"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative flex items-center bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-2xl p-2 shadow-2xl">
              <Search className="ml-4 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, countries, or keywords..."
                className="w-full bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 px-4 py-3 text-base"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors">✕</button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12"
          >
            {[
              { icon: Globe, label: 'Countries', value: '195+' },
              { icon: Newspaper, label: 'Daily Articles', value: '500+' },
              { icon: Radio, label: 'Live Updates', value: '24/7' },
              { icon: Eye, label: 'Global Readers', value: '2.5M+' },
            ].map((stat, i) => (
              <div key={i} className="p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl text-center hover:bg-slate-800 transition-all group">
                <stat.icon className="w-6 h-6 text-blue-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 py-3 overflow-hidden sticky top-0 z-30 shadow-sm backdrop-blur-md bg-opacity-95 dark:bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-8 overflow-x-auto scrollbar-none mask-linear-fade">
            <div className="flex items-center gap-2 flex-shrink-0 pr-4 border-r border-slate-200 dark:border-slate-700">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold uppercase text-slate-600 dark:text-slate-400 tracking-wider">Markets</span>
            </div>
            {marketData.map((item, i) => (
              <div key={i} className="flex items-center gap-3 flex-shrink-0 group cursor-pointer">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-200">{item.symbol}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{item.value}</span>
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${item.up ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
                  {item.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        
        <div className="mb-8 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          <div className="flex gap-2 min-w-max">
            {regions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegion(region.id)}
                className={`group relative px-5 py-2.5 rounded-xl font-semibold text-sm transition-all whitespace-nowrap border ${
                  selectedRegion === region.id
                    ? `bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-lg scale-105`
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-700'
                }`}
              >
                <span className="mr-2 text-base filter drop-shadow-sm">{region.flag}</span>
                {region.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10 flex flex-wrap gap-2 items-center">
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
            <Filter className="w-3.5 h-3.5" />
            Topics
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all border ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-300 dark:hover:border-blue-700 border-slate-200 dark:border-slate-700'
              }`}
            >
              <CategoryIcon name={cat.id} className="w-3.5 h-3.5" />
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
          
          <div className="space-y-12">
            
            {breakingNews.length > 0 && (
              <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/20">
                    <Zap className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Breaking News</h2>
                    <p className="text-xs text-slate-500 font-medium">Latest critical updates worldwide</p>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-red-500/50 to-transparent ml-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {breakingNews.map((article) => (
                    <motion.article
                      key={article.id}
                      whileHover={{ y: -5 }}
                      onClick={() => setSelectedArticle(article)}
                      className="group cursor-pointer relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-red-500/10 hover:border-red-500/30 transition-all duration-300"
                    >
                      <div className="relative h-60 overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <Image
                          src={getOptimizedThumbnail(article)}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, 50vw"
                          onError={(e) => handleImageError(e, article.category)}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                        
                        <div className="absolute top-4 left-4 flex gap-2">
                          <Badge className="bg-red-600 hover:bg-red-700 text-white border-0 shadow-lg animate-pulse">
                            <Zap className="w-3 h-3 mr-1 fill-current" />
                            BREAKING
                          </Badge>
                          {article.views > 500000 && (
                            <Badge className="bg-orange-500 text-white border-0 shadow-lg">
                              <Flame className="w-3 h-3 mr-1 fill-current" />
                              VIRAL
                            </Badge>
                          )}
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <h3 className="text-xl font-bold text-white line-clamp-2 group-hover:text-red-300 transition-colors leading-snug mb-2">
                            {article.title}
                          </h3>
                          <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
                            <span className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">
                              <Clock className="w-3 h-3" />
                              {formatTimeAgo(article.publishedAt)}
                            </span>
                            <span className="bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">{article.source}</span>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            )}

            <div className="my-8 p-1 bg-gradient-to-b from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-lg p-4 min-h-[100px] flex items-center justify-center">
                 <AdUnit type="NATIVE_BANNER" className="w-full" />
              </div>
            </div>

            {featuredNews.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20">
                    <Flame className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Editor's Picks</h2>
                    <p className="text-xs text-slate-500 font-medium">Curated in-depth analysis</p>
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 to-transparent ml-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredNews.slice(0, 3).map((article) => (
                    <motion.article
                      key={article.id}
                      whileHover={{ y: -5 }}
                      onClick={() => setSelectedArticle(article)}
                      className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-500/30 transition-all duration-300 flex flex-col"
                    >
                      <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <Image
                          src={getOptimizedThumbnail(article)}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          onError={(e) => handleImageError(e, article.category)}
                        />
                        <div className="absolute top-3 right-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(article.id);
                            }}
                            className="p-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-full hover:scale-110 transition-transform shadow-sm"
                          >
                            {bookmarkedIds.has(article.id) ? (
                              <BookmarkCheck className="w-4 h-4 text-purple-600 fill-current" />
                            ) : (
                              <Bookmark className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-wider border-slate-300 dark:border-slate-700">
                            {article.country}
                          </Badge>
                          <Badge className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-0 text-[10px] font-bold">
                            {categories.find(c => c.id === article.category)?.name}
                          </Badge>
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors leading-snug">
                          {article.title}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100 dark:border-slate-800">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{article.source}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTimeAgo(article.publishedAt)}
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            )}

            <div className="my-10 flex justify-center overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <AdUnit type="BANNER_728x90" className="w-full max-w-[728px] min-h-[90px]" />
            </div>

            <section>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                    <Newspaper className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {selectedRegion === 'all' ? 'Global Feed' : `${regions.find(r => r.id === selectedRegion)?.name} Updates`}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium">{filteredArticles.length} articles found</p>
                  </div>
                </div>
                
                <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Sort by: Latest</span>
                </div>
              </div>

              {filteredArticles.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
                  <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">No News Found</h3>
                  <p className="text-slate-500 max-w-md mx-auto">We couldn't find any articles matching your current filters. Try adjusting your search or region.</p>
                  <button 
                    onClick={() => {setSelectedRegion('all'); setSelectedCategory('all'); setSearchQuery('')}}
                    className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredArticles.map((article, idx) => (
                    <motion.article
                      key={article.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ delay: Math.min(idx * 0.05, 0.5) }}
                      onClick={() => setSelectedArticle(article)}
                      className="group cursor-pointer bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 md:p-5 hover:shadow-lg hover:shadow-blue-500/5 hover:border-blue-500/30 transition-all duration-300"
                    >
                      <div className="flex flex-col sm:flex-row gap-5">
                        <div className="relative w-full sm:w-40 md:w-56 h-40 sm:h-32 md:h-36 flex-shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                          <Image
                            src={getOptimizedThumbnail(article)}
                            alt={article.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 640px) 100vw, 224px"
                            onError={(e) => handleImageError(e, article.category)}
                          />
                          {article.isBreaking && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-red-600 text-white border-0 text-[9px] shadow-md">
                                <Zap className="w-2.5 h-2.5 mr-0.5 fill-current" />
                                LIVE
                              </Badge>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                          <div>
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <Badge variant="outline" className="text-[10px] font-bold border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                                <span className="mr-1 text-sm">{regions.find(r => r.id === article.region)?.flag}</span> 
                                {article.country}
                              </Badge>
                              <Badge className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-0 text-[10px] font-bold">
                                {categories.find(c => c.id === article.category)?.name}
                              </Badge>
                              {article.views > 100000 && (
                                <Badge className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-0 text-[10px] font-bold">
                                  <Flame className="w-2.5 h-2.5 mr-0.5 fill-current" />
                                  Trending
                                </Badge>
                              )}
                            </div>
                            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                              {article.title}
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                              {article.excerpt}
                            </p>
                          </div>
                          
                          <div className="flex items-center justify-between text-xs text-slate-500 mt-auto pt-2">
                            <div className="flex items-center gap-3">
                              <span className="font-semibold text-slate-700 dark:text-slate-300">{article.source}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTimeAgo(article.publishedAt)}
                              </span>
                              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                              <span className="flex items-center gap-1 text-slate-400">
                                <Eye className="w-3 h-3" />
                                {formatViews(article.views)}
                              </span>
                            </div>
                            <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-600" />
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </section>

            <div className="my-8 flex justify-center overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <AdUnit type="BANNER_300x250" className="w-full max-w-[300px] min-h-[250px]" />
            </div>

          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Trending Now</h3>
              </div>
              <div className="space-y-1">
                {trendingTopics.map((topic, i) => (
                  <button
                    key={topic.tag}
                    onClick={() => setSearchQuery(topic.tag.replace('#', ''))}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        i === 0 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-md shadow-orange-500/20' :
                        i === 1 ? 'bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 text-slate-700 dark:text-slate-200' :
                        i === 2 ? 'bg-gradient-to-br from-orange-300 to-amber-500 text-white' :
                        'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}>
                        {i + 1}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-slate-900 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                          <Hash className="w-3 h-3 inline mr-0.5 opacity-50" />
                          {topic.tag.replace('#', '')}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">{topic.count} mentions</div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${topic.trend.startsWith('+') ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
                      {topic.trend}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-900/30 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 overflow-hidden flex justify-center min-h-[600px]">
              <AdUnit type="BANNER_160x600" className="w-[160px]" />
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-6 text-white shadow-xl shadow-blue-900/20">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl -ml-10 -mb-10" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 border border-white/10">
                  <Radio className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">The Daily Briefing</h3>
                <p className="text-sm text-blue-100 mb-5 leading-relaxed">Get a curated summary of world news delivered to your inbox every morning at 8 AM.</p>
                <Link 
                  href="/subscribe"
                  className="block w-full py-3 bg-white text-blue-700 font-bold rounded-xl text-center hover:bg-blue-50 transition-colors shadow-lg"
                >
                  Subscribe Free
                </Link>
                <p className="text-[10px] text-blue-200 text-center mt-3 opacity-70">No spam. Unsubscribe anytime.</p>
              </div>
            </div>

          </aside>
        </div>
      </div>

      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full my-8 overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="relative h-64 md:h-96 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Image
                  src={getOptimizedThumbnail(selectedArticle)}
                  alt={selectedArticle.title}
                  fill
                  className="object-cover"
                  onError={(e) => handleImageError(e, selectedArticle.category)}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all text-white font-bold z-10"
                >
                  ✕
                </button>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <Badge className="bg-white/20 backdrop-blur-md text-white border-0 font-semibold">
                      <span className="mr-1">{regions.find(r => r.id === selectedArticle.region)?.flag}</span> 
                      {selectedArticle.country}
                    </Badge>
                    <Badge className="bg-blue-600/80 backdrop-blur-md text-white border-0 font-semibold">
                      {categories.find(c => c.id === selectedArticle.category)?.name}
                    </Badge>
                    {selectedArticle.isBreaking && (
                      <Badge className="bg-red-600 text-white border-0 font-semibold animate-pulse">BREAKING</Badge>
                    )}
                  </div>
                  <h1 className="text-2xl md:text-4xl font-bold leading-tight text-white drop-shadow-lg">
                    {selectedArticle.title}
                  </h1>
                </div>
              </div>

              <div className="p-6 md:p-10">
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {selectedArticle.author.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{selectedArticle.author}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">{selectedArticle.source}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                        <span>{new Date(selectedArticle.publishedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleBookmark(selectedArticle.id)}
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors"
                    >
                      {bookmarkedIds.has(selectedArticle.id) ? (
                        <BookmarkCheck className="w-5 h-5 text-purple-600 fill-current" />
                      ) : (
                        <Bookmark className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                      )}
                    </button>
                    <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 transition-colors">
                      <Share2 className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                    </button>
                  </div>
                </div>

                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 italic mb-8 leading-relaxed border-l-4 border-blue-500 pl-6 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-r-xl">
                  {selectedArticle.excerpt}
                </p>

                <div 
                  className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-slate-900 dark:prose-headings:text-white prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-strong:text-slate-900 dark:prose-strong:text-white prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-img:rounded-xl"
                  dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
                />

                <div className="mt-10 pt-8 border-t border-slate-100 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Related Topics</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedArticle.tags.map(tag => (
                      <Badge 
                        key={tag} 
                        variant="secondary"
                        className="cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 px-3 py-1.5 text-sm font-medium transition-colors"
                        onClick={() => {
                          setSearchQuery(tag);
                          setSelectedArticle(null);
                        }}
                      >
                        <Hash className="w-3 h-3 mr-1 opacity-50" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-6 text-sm text-slate-500 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl">
                  <span className="flex items-center gap-2 font-medium">
                    <Eye className="w-4 h-4" />
                    {selectedArticle.views.toLocaleString()} reads
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <Clock className="w-4 h-4" />
                    {selectedArticle.readTime} min read
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}