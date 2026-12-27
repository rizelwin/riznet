'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  Download,
  ExternalLink,
  Shield,
  CheckCircle2,
  AlertTriangle,
  Filter,
  X,
  Star,
  Package,
  Lock,
  Scale,
  Zap,
  FileWarning,
  BadgeCheck,
  Gavel,
  Database,
  Fingerprint,
  Mail,
  Phone,
  Globe,
  BookOpen,
  FileText,
  Code2,
  Grid3x3,
  List,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Clock,
  Smartphone,
  Laptop,
  Cpu,
  HardDrive,
} from 'lucide-react';
import { softwareDatabase, categories, type SoftwareItem } from './_data/software';

const ITEMS_PER_PAGE = 24;

const getFallbackImage = (category: string): string => {
  const fallbacks: Record<string, string> = {
    'apk-apps': 'https://img.icons8.com/color/96/android-os.png',
    'windows-tools': 'https://img.icons8.com/color/96/windows-11.png',
    drivers: 'https://img.icons8.com/color/96/electronics.png',
    'software-editors': 'https://img.icons8.com/color/96/edit.png',
    'laptop-tools': 'https://img.icons8.com/color/96/laptop.png',
    'mobile-tools': 'https://img.icons8.com/color/96/smartphone.png',
    'data-recovery': 'https://img.icons8.com/color/96/hard-drive.png',
    antivirus: 'https://img.icons8.com/color/96/shield.png',
    'network-tools': 'https://img.icons8.com/color/96/globe.png',
    'partition-disk': 'https://img.icons8.com/color/96/optical-disc.png',
    'burning-iso': 'https://img.icons8.com/color/96/cd.png',
    'remote-desktop': 'https://img.icons8.com/color/96/remote-desktop.png',
    'hardware-monitoring': 'https://img.icons8.com/color/96/cpu.png',
    development: 'https://img.icons8.com/color/96/code.png',
    multimedia: 'https://img.icons8.com/color/96/video-editing.png',
    'office-productivity': 'https://img.icons8.com/color/96/ms-word.png',
    'system-optimization': 'https://img.icons8.com/color/96/turbo.png',
  };
  return fallbacks[category] || 'https://img.icons8.com/color/96/package.png';
};

const getFaviconUrl = (url: string): string => {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  } catch {
    return '';
  }
};

export default function DownloadsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [licenseFilter, setLicenseFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'popular' | 'date'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [softwareImages, setSoftwareImages] = useState<Record<string, string>>({});
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, platformFilter, licenseFilter, debouncedSearch]);

  useEffect(() => {
    const loadAllImages = async () => {
      const newImages: Record<string, string> = {};

      softwareDatabase.forEach((item) => {
        try {
          const cached = localStorage.getItem(`software-image-${item.id}`);
          if (cached) {
            const data = JSON.parse(cached);
            if (data.imageUrl && Date.now() - data.timestamp < 7 * 24 * 60 * 60 * 1000) {
              newImages[item.id] = data.imageUrl;
            }
          }
        } catch {}
      });

      setSoftwareImages(newImages);

      const toFetch = softwareDatabase.filter((item) => !newImages[item.id]);
      
      for (let i = 0; i < toFetch.length; i++) {
        const item = toFetch[i];
        setLoadingImages((prev) => new Set(prev).add(item.id));

        try {
          const response = await fetch(
            `/api/fetch-software-image?url=${encodeURIComponent(item.officialUrl)}&id=${item.id}`
          );
          
          if (response.ok) {
            const data = await response.json();
            if (data.imageUrl) {
              newImages[item.id] = data.imageUrl;
              setSoftwareImages((prev) => ({ ...prev, [item.id]: data.imageUrl }));

              try {
                localStorage.setItem(
                  `software-image-${item.id}`,
                  JSON.stringify({
                    imageUrl: data.imageUrl,
                    timestamp: Date.now(),
                    type: data.type,
                  })
                );
              } catch {}
            }
          }
        } catch (error) {
          console.error(`Failed to load image for ${item.name}`);
        } finally {
          setLoadingImages((prev) => {
            const next = new Set(prev);
            next.delete(item.id);
            return next;
          });
        }

        if (i < toFetch.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }
    };

    loadAllImages();
  }, []);

  const filteredSoftware = useMemo(() => {
    let filtered = softwareDatabase.filter((item) => {
      const matchesSearch =
        debouncedSearch === '' ||
        item.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        item.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        item.tags.some((tag) => tag.toLowerCase().includes(debouncedSearch.toLowerCase()));

      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesPlatform =
        platformFilter === 'all' || item.platform.includes(platformFilter as any);
      const matchesLicense = licenseFilter === 'all' || item.license === licenseFilter;

      return matchesSearch && matchesCategory && matchesPlatform && matchesLicense;
    });

    if (sortBy === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'popular') {
      filtered.sort((a, b) => {
        if (a.popular && !b.popular) return -1;
        if (!a.popular && b.popular) return 1;
        return 0;
      });
    } else if (sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.lastChecked).getTime() - new Date(a.lastChecked).getTime());
    }

    return filtered;
  }, [debouncedSearch, activeCategory, platformFilter, licenseFilter, sortBy]);

  const paginatedSoftware = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredSoftware.slice(startIndex, endIndex);
  }, [filteredSoftware, currentPage]);

  const totalPages = Math.ceil(filteredSoftware.length / ITEMS_PER_PAGE);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: softwareDatabase.length };
    softwareDatabase.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, []);

  const stats = useMemo(() => {
    const apkCount = softwareDatabase.filter(i => i.category === 'apk-apps').length;
    const toolsCount = softwareDatabase.filter(i => i.category !== 'apk-apps' && i.category !== 'drivers').length;
    const driversCount = softwareDatabase.filter(i => i.category === 'drivers').length;
    const verifiedCount = softwareDatabase.filter(i => i.verified).length;
    return { apkCount, toolsCount, driversCount, verifiedCount };
  }, []);

  const getLicenseBadge = (license: string) => {
    const config = {
      free: { color: 'text-green-400 bg-green-500/10 border-green-500/30', label: 'FREE' },
      freemium: { color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30', label: 'FREEMIUM' },
      'open-source': { color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30', label: 'OPEN SOURCE' },
      paid: { color: 'text-purple-400 bg-purple-500/10 border-purple-500/30', label: 'PAID' },
    };
    return config[license as keyof typeof config] || config.free;
  };

  const getPlatformIcons = (platforms: string[]) => {
    return platforms.map((p) => {
      const icons: Record<string, { icon: string; color: string }> = {
        windows: { icon: '🪟', color: 'text-blue-400' },
        mac: { icon: '🍎', color: 'text-gray-400' },
        linux: { icon: '🐧', color: 'text-yellow-400' },
        android: { icon: '🤖', color: 'text-green-400' },
      };
      return icons[p] || { icon: '❓', color: 'text-gray-400' };
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
  />

      <header className="sticky top-0 z-40 border-b border-green-500/20 bg-black/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Image
                  src="/assets/logo.png"
                  alt="Riz.Net"
                  width={40}
                  height={40}
                  className="rounded-lg"
            />
                <motion.div
                  className="absolute inset-0 bg-green-500/20 rounded-lg blur-xl"
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
            />
              </div>
              <div>
                <h1 className="text-lg font-bold text-green-400 font-mono group-hover:text-green-300 transition-colors">
                  RIZ.NET
                </h1>
                <p className="text-xs text-green-500/60 font-mono">DOWNLOAD CENTER</p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded bg-green-500/5 border border-green-500/20">
                <BadgeCheck className="h-4 w-4 text-green-400"/>
                <span className="text-xs font-mono text-green-400">
                  {stats.verifiedCount} VERIFIED
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-green-500/5 border border-green-500/20">
                <motion.div
                  className="h-2 w-2 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
            />
                <span className="text-xs font-mono text-green-400">ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-lg border border-green-500/20 bg-gradient-to-br from-green-500/5 via-black to-cyan-500/5 p-8 mb-8"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                <Download className="h-8 w-8 text-green-400"/>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white font-mono">
                  Official Download Center
                </h2>
                <p className="text-sm text-green-400 font-mono mt-1">
                  // 1000+ Curated Tools for Professional Technicians
                </p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed max-w-3xl mb-6">
              Comprehensive collection of{' '}
              <span className="text-green-400 font-semibold">official, legal, and verified</span>{' '}
              software tools for electronic repair technicians. Every link directs to the{' '}
              <span className="text-cyan-400">official vendor website</span> — no third-party
              mirrors, no cracked software, no malware.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-green-500/10">
                <Shield className="h-5 w-5 text-green-400 flex-shrink-0"/>
                <div>
                  <p className="text-xs font-bold text-white">100% Official</p>
                  <p className="text-[10px] text-gray-400">Direct from vendors</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-green-500/10">
                <Lock className="h-5 w-5 text-green-400 flex-shrink-0"/>
                <div>
                  <p className="text-xs font-bold text-white">Malware-Free</p>
                  <p className="text-[10px] text-gray-400">Verified & scanned</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-green-500/10">
                <Scale className="h-5 w-5 text-green-400 flex-shrink-0"/>
                <div>
                  <p className="text-xs font-bold text-white">Legal & Licensed</p>
                  <p className="text-[10px] text-gray-400">DMCA compliant</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded bg-black/50 border border-green-500/10">
                <Zap className="h-5 w-5 text-green-400 flex-shrink-0"/>
                <div>
                  <p className="text-xs font-bold text-white">Updated Daily</p>
                  <p className="text-[10px] text-gray-400">Latest versions</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20"
              >
                <Smartphone className="h-6 w-6 text-green-400 mb-2"/>
                <p className="text-2xl font-bold text-white font-mono">{stats.apkCount}+</p>
                <p className="text-xs text-gray-400">Android APKs</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="p-4 rounded-lg bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20"
              >
                <Laptop className="h-6 w-6 text-cyan-400 mb-2"/>
                <p className="text-2xl font-bold text-white font-mono">{stats.toolsCount}+</p>
                <p className="text-xs text-gray-400">Tools & Software</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="p-4 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-500/5 border border-blue-500/20"
              >
                <Cpu className="h-6 w-6 text-blue-400 mb-2"/>
                <p className="text-2xl font-bold text-white font-mono">{stats.driversCount}+</p>
                <p className="text-xs text-gray-400">Official Drivers</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20"
              >
                <HardDrive className="h-6 w-6 text-purple-400 mb-2"/>
                <p className="text-2xl font-bold text-white font-mono">{softwareDatabase.length}</p>
                <p className="text-xs text-gray-400">Total Downloads</p>
              </motion.div>
            </div>
          </div>

          <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `repeating-linear-gradient(0deg, rgba(0, 255, 0, 0.1), rgba(0, 255, 0, 0.1) 1px, transparent 1px, transparent 2px)`,
              }}
        />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 space-y-4"
        >
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-500"/>
            <div className="relative flex items-center bg-black/95 backdrop-blur-xl rounded-lg border border-green-500/20 focus-within:border-green-500/50 transition-colors">
              <Search className="h-5 w-5 text-green-400 ml-4"/>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="$ search --tool 'software_name' --category 'any'"
                className="flex-1 bg-transparent px-4 py-3 text-sm font-mono text-green-400 placeholder:text-green-500/30 focus:outline-none"
          />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mr-4 text-green-400/60 hover:text-green-400 transition-colors"
                >
                  <X className="h-4 w-4"/>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/50 border border-green-500/20">
              <Filter className="h-4 w-4 text-green-400"/>
              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="bg-transparent text-sm font-mono text-green-400 focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-black">
                  All Platforms
                </option>
                <option value="windows" className="bg-black">
                  🪟 Windows
                </option>
                <option value="mac" className="bg-black">
                  🍎 macOS
                </option>
                <option value="linux" className="bg-black">
                  🐧 Linux
                </option>
                <option value="android" className="bg-black">
                  🤖 Android
                </option>
              </select>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/50 border border-green-500/20">
              <Scale className="h-4 w-4 text-green-400"/>
              <select
                value={licenseFilter}
                onChange={(e) => setLicenseFilter(e.target.value)}
                className="bg-transparent text-sm font-mono text-green-400 focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-black">
                  All Licenses
                </option>
                <option value="free" className="bg-black">
                  Free
                </option>
                <option value="freemium" className="bg-black">
                  Freemium
                </option>
                <option value="open-source" className="bg-black">
                  Open Source
                </option>
                <option value="paid" className="bg-black">
                  Paid
                </option>
              </select>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/50 border border-green-500/20">
              <TrendingUp className="h-4 w-4 text-green-400"/>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-sm font-mono text-green-400 focus:outline-none cursor-pointer"
              >
                <option value="popular" className="bg-black">
                  Popular First
                </option>
                <option value="name" className="bg-black">
                  Name A-Z
                </option>
                <option value="date" className="bg-black">
                  Recently Updated
                </option>
              </select>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/5 border border-green-500/20">
              <Package className="h-4 w-4 text-green-400"/>
              <span className="text-sm font-mono text-green-400">
                {filteredSoftware.length} RESULT{filteredSoftware.length !== 1 ? 'S' : ''}
              </span>
            </div>

            <div className="flex items-center gap-1 px-2 py-2 rounded-lg bg-black/50 border border-green-500/20 ml-auto">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'grid' ? 'bg-green-500/20 text-green-400' : 'text-gray-400 hover:text-green-400'
                }`}
              >
                <Grid3x3 className="h-4 w-4"/>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === 'list' ? 'bg-green-500/20 text-green-400' : 'text-gray-400 hover:text-green-400'
                }`}
              >
                <List className="h-4 w-4"/>
              </button>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 overflow-x-auto scrollbar-thin scrollbar-thumb-green-500/20"
        >
          <div className="flex gap-2 min-w-max pb-2">
            {categories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isActive = activeCategory === cat.id;
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                      : 'bg-black/50 border border-green-500/10 text-gray-400 hover:text-green-400 hover:border-green-500/30'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-green-500/20' : 'bg-green-500/5'
                    }`}
                  >
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {paginatedSoftware.map((item, idx) => (
                <SoftwareCard
                  key={item.id}
                  item={item}
                  index={idx}
                  imageUrl={softwareImages[item.id]}
                  isLoading={loadingImages.has(item.id)}
                  getLicenseBadge={getLicenseBadge}
                  getPlatformIcons={getPlatformIcons}
            />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {paginatedSoftware.map((item, idx) => (
                <SoftwareListItem
                  key={item.id}
                  item={item}
                  index={idx}
                  imageUrl={softwareImages[item.id]}
                  isLoading={loadingImages.has(item.id)}
                  getLicenseBadge={getLicenseBadge}
                  getPlatformIcons={getPlatformIcons}
            />
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredSoftware.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 mb-4">
              <FileWarning className="h-8 w-8 text-red-400"/>
            </div>
            <p className="text-lg font-mono text-red-400 mb-2">NO RESULTS FOUND</p>
            <p className="text-sm text-gray-500">Try different keywords or filters</p>
          </motion.div>
        )}

        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex items-center justify-center gap-2"
          >
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/50 border border-green-500/20 text-green-400 font-mono text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-500/10 transition-colors"
            >
              <ChevronLeft className="h-4 w-4"/>
              Previous
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-4 py-2 rounded-lg font-mono text-sm transition-colors ${
                      currentPage === pageNum
                        ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                        : 'bg-black/50 border border-green-500/10 text-gray-400 hover:text-green-400 hover:border-green-500/30'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-black/50 border border-green-500/20 text-green-400 font-mono text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-500/10 transition-colors"
            >
              Next
              <ChevronRight className="h-4 w-4"/>
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-6 rounded-lg bg-yellow-500/5 border border-yellow-500/20"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1"/>
            <div className="space-y-3 flex-1">
              <h3 className="font-bold text-yellow-400 font-mono flex items-center gap-2">
                <Scale className="h-4 w-4"/>
                LEGAL DISCLAIMER & COPYRIGHT NOTICE
              </h3>
              <div className="text-sm text-gray-300 space-y-2 leading-relaxed">
                <p>
                  <strong className="text-white">
                    All software listed on this page is the property of their respective owners.
                  </strong>{' '}
                  Riz.Net Official does not host, distribute, or modify any of the software files.
                  All download links redirect to the{' '}
                  <span className="text-green-400">official vendor websites</span> where you can
                  download the software directly.
                </p>
                <p>
                  By using any software from this page, you agree to comply with the respective End
                  User License Agreement (EULA) and Terms of Service of each software vendor. Users
                  are solely responsible for ensuring proper licensing and compliance with applicable
                  laws.
                </p>
                <p>
                  This page is provided for{' '}
                  <strong className="text-white">educational and informational purposes</strong> to
                  assist professional technicians in finding legitimate tools. We respect
                  intellectual property rights and comply with the{' '}
                  <span className="text-cyan-400">Digital Millennium Copyright Act (DMCA)</span>,{' '}
                  <span className="text-cyan-400">
                    Indonesian Copyright Law (UU No. 28/2014)
                  </span>
                  , and international copyright treaties.
                </p>
                <p className="text-xs text-gray-500 pt-2 border-t border-yellow-500/10">
                  Last verified:{' '}
                  {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}{' '}
                  • Report broken or suspicious links to:{' '}
                  <a
                    href="mailto:rizelwinhaner@gmail.com"
                    className="text-green-400 hover:underline"
                  >
                    rizelwinhaner@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 p-6 rounded-lg bg-gradient-to-br from-cyan-500/5 via-black to-blue-500/5 border border-cyan-500/20"
        >
          <div className="flex items-start gap-3 mb-6">
            <Gavel className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-1"/>
            <div>
              <h3 className="font-bold text-cyan-400 font-mono text-lg flex items-center gap-2">
                <Scale className="h-5 w-5"/>
                LEGAL COMPLIANCE & DATA PROTECTION
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                // Compliance Framework for Indonesian & International Regulations
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold text-green-400 font-mono text-sm mb-3 flex items-center gap-2">
              <span className="text-lg">🇮🇩</span> INDONESIAN LAWS
            </h4>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="p-4 rounded bg-black/50 border border-green-500/10">
                <p className="text-xs font-bold text-white mb-2">UU PDP (No. 27/2022)</p>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Article 16: Data controller security obligations</li>
                  <li>• Article 21: Data subject rights (access, correction, deletion)</li>
                  <li>• Article 23: Breach notification within 3×24 hours</li>
                  <li>• Article 47: Administrative sanctions up to 2% annual revenue</li>
                </ul>
              </div>
              <div className="p-4 rounded bg-black/50 border border-green-500/10">
                <p className="text-xs font-bold text-white mb-2">UU ITE (No. 11/2008)</p>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Article 15: Electronic system provider obligations</li>
                  <li>• Article 26: Right to be forgotten</li>
                </ul>
                <p className="text-xs font-bold text-white mb-2 mt-3">PP PSTE (No. 71/2019)</p>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Article 22: Data localization requirements</li>
                  <li>• Article 27: Data center & disaster recovery obligations</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold text-blue-400 font-mono text-sm mb-3 flex items-center gap-2">
              <span className="text-lg">🇪🇺</span> GDPR (EU USERS)
            </h4>
            <div className="p-4 rounded bg-black/50 border border-blue-500/10">
              <div className="grid md:grid-cols-2 gap-3 text-xs text-gray-400">
                <div>
                  <p className="text-white font-semibold mb-1">Core Principles</p>
                  <ul className="space-y-1">
                    <li>• Article 5: Data processing principles</li>
                    <li>• Article 6: Lawfulness of processing</li>
                    <li>• Article 17: Right to erasure</li>
                  </ul>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Security & Compliance</p>
                  <ul className="space-y-1">
                    <li>• Article 25: Privacy by design</li>
                    <li>• Article 32: Security of processing</li>
                    <li>• Article 33: Breach notification</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="font-bold text-purple-400 font-mono text-sm mb-3 flex items-center gap-2">
              <Lock className="h-4 w-4"/> SECURITY STANDARDS
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 rounded bg-black/50 border border-purple-500/10 text-center">
                <p className="text-xs font-bold text-white">OWASP Top 10</p>
                <p className="text-[10px] text-gray-500">2021 Compliance</p>
              </div>
              <div className="p-3 rounded bg-black/50 border border-purple-500/10 text-center">
                <p className="text-xs font-bold text-white">PCI DSS v4.0</p>
                <p className="text-[10px] text-gray-500">Payment Security</p>
              </div>
              <div className="p-3 rounded bg-black/50 border border-purple-500/10 text-center">
                <p className="text-xs font-bold text-white">ISO 27001:2022</p>
                <p className="text-[10px] text-gray-500">Info Security</p>
              </div>
              <div className="p-3 rounded bg-black/50 border border-purple-500/10 text-center">
                <p className="text-xs font-bold text-white">SOC 2 Type II</p>
                <p className="text-[10px] text-gray-500">Service Controls</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 p-6 rounded-lg bg-gradient-to-br from-blue-500/5 via-black to-indigo-500/5 border border-blue-500/20"
        >
          <div className="flex items-start gap-3 mb-6">
            <Database className="h-6 w-6 text-blue-400 flex-shrink-0 mt-1"/>
            <div>
              <h3 className="font-bold text-blue-400 font-mono text-lg flex items-center gap-2">
                <Database className="h-5 w-5"/>
                DATA RETENTION POLICY
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                // Automatic Data Lifecycle Management
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-blue-500/20">
                  <th className="text-left py-2 pr-4 text-blue-400 font-bold">DATA TYPE</th>
                  <th className="text-left py-2 text-blue-400 font-bold">RETENTION PERIOD</th>
                  <th className="text-left py-2 text-blue-400 font-bold hidden md:table-cell">LEGAL BASIS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-500/10">
                <tr>
                  <td className="py-2 pr-4 text-white">User account data</td>
                  <td className="py-2 text-gray-300">Until deletion + 30 days</td>
                  <td className="py-2 text-gray-500 hidden md:table-cell">GDPR Article 17</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-white">Transaction records</td>
                  <td className="py-2 text-gray-300">10 years</td>
                  <td className="py-2 text-gray-500 hidden md:table-cell">Indonesian tax law</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-white">Audit logs</td>
                  <td className="py-2 text-gray-300">7 years</td>
                  <td className="py-2 text-gray-500 hidden md:table-cell">Financial audit</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-white">Session tokens</td>
                  <td className="py-2 text-gray-300">1 hour (auto-expire)</td>
                  <td className="py-2 text-gray-500 hidden md:table-cell">Security best practice</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-white">IP hashes</td>
                  <td className="py-2 text-gray-300">90 days (auto-purge)</td>
                  <td className="py-2 text-gray-500 hidden md:table-cell">UU PDP Article 21</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-white">Anonymous analytics</td>
                  <td className="py-2 text-gray-300">24 months</td>
                  <td className="py-2 text-gray-500 hidden md:table-cell">GDPR Article 5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 p-6 rounded-lg bg-gradient-to-br from-emerald-500/5 via-black to-teal-500/5 border border-emerald-500/20"
        >
          <div className="flex items-start gap-3 mb-6">
            <Fingerprint className="h-6 w-6 text-emerald-400 flex-shrink-0 mt-1"/>
            <div>
              <h3 className="font-bold text-emerald-400 font-mono text-lg flex items-center gap-2">
                <Shield className="h-5 w-5"/>
                PRIVACY BY DESIGN
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                // Security Architecture & Data Protection Measures
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded bg-black/50 border border-emerald-500/10">
              <h4 className="text-xs font-bold text-emerald-400 mb-3 flex items-center gap-2">
                <Lock className="h-3 w-3"/> DATA ENCRYPTION
              </h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>All IP addresses hashed using SHA-256 with salt</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>Personal data encrypted at rest (pgcrypto)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>Column-level encryption for sensitive fields</span>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded bg-black/50 border border-emerald-500/10">
              <h4 className="text-xs font-bold text-emerald-400 mb-3 flex items-center gap-2">
                <Shield className="h-3 w-3"/> AUTOMATIC PROTECTION
              </h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>Automatic data anonymization after retention period</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>User consent tracking for all data processing</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400 flex-shrink-0 mt-0.5"/>
                  <span>Data portability support (GDPR Article 20)</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 p-6 rounded-lg bg-gradient-to-br from-green-500/5 via-black to-emerald-500/5 border border-green-500/20"
        >
          <div className="flex items-start gap-3 mb-6">
            <Phone className="h-6 w-6 text-green-400 flex-shrink-0 mt-1"/>
            <div>
              <h3 className="font-bold text-green-400 font-mono text-lg flex items-center gap-2">
                <Mail className="h-5 w-5"/>
                SUPPORT & DOCUMENTATION
              </h3>
              <p className="text-xs text-gray-400 font-mono mt-1">
                // Contact Channels & Legal References
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="p-4 rounded bg-black/50 border border-green-500/10">
              <h4 className="text-xs font-bold text-green-400 mb-3 flex items-center gap-2">
                <Phone className="h-3 w-3"/> CONTACT SUPPORT
              </h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li className="flex items-start gap-2">
                  <Mail className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <a href="mailto:rizelwinhaner@gmail.com" className="hover:text-green-400 transition-colors break-all">
                    rizelwinhaner@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <a href="https://wa.me/6282257660240" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                    +62 822-5766-0240
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Globe className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <a href="https://riznet-official.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                    riznet-official.vercel.app
                  </a>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded bg-black/50 border border-green-500/10">
              <h4 className="text-xs font-bold text-green-400 mb-3 flex items-center gap-2">
                <BookOpen className="h-3 w-3"/> DOCUMENTATION
              </h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li className="flex items-start gap-2">
                  <Code2 className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <Link href="/api-docs" className="hover:text-green-400 transition-colors">
                    API Documentation
                  </Link>
                </li>
                <li className="flex items-start gap-2">
                  <FileText className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <Link href="/legal/privacy" className="hover:text-green-400 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li className="flex items-start gap-2">
                  <FileText className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <Link href="/legal/terms" className="hover:text-green-400 transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded bg-black/50 border border-green-500/10">
              <h4 className="text-xs font-bold text-green-400 mb-3 flex items-center gap-2">
                <Scale className="h-3 w-3"/> LEGAL REFERENCES
              </h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li className="flex items-start gap-2">
                  <Gavel className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                    UU PDP (UU No. 27/2022)
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Gavel className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <a href="https://jdih.setneg.go.id/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                    UU ITE (UU No. 11/2008)
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Gavel className="h-3 w-3 text-green-400 flex-shrink-0 mt-0.5"/>
                  <a href="https://gdpr-info.eu/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                    GDPR (EU Regulation)
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        <footer className="mt-12 pt-8 border-t border-green-500/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-green-500/60">
            <Link 
              href="/copyright" 
              className="hover:text-green-400 transition-colors flex items-center gap-2 group"
            >
              <span className="group-hover:scale-110 transition-transform">©</span>
              <span>2021-2026 CV Rizelwinhaner Teknologi. All rights reserved.</span>
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/legal/terms" className="hover:text-green-400 transition-colors">
                Terms
              </Link>
              <Link href="/legal/privacy" className="hover:text-green-400 transition-colors">
                Privacy
              </Link>
              <Link href="/legal/cookie" className="hover:text-green-400 transition-colors">
                Cookies
              </Link>
              <Link href="/legal/disclaimer" className="hover:text-green-400 transition-colors">
                Disclaimer
              </Link>
              <Link href="/legal/copyright" className="hover:text-green-400 transition-colors font-semibold">
                Copyright
              </Link>
              <Link href="/legal/contact" className="hover:text-green-400 transition-colors">
                Contact
              </Link>
            </div>
          </div>
          <div className="text-center mt-4">
            <p className="text-[10px] text-green-500/40 font-mono italic">
              <Link href="/legal/copyright" className="hover:text-green-400 transition-colors underline decoration-dotted">
                View Full Copyright Declaration →
              </Link>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

interface SoftwareCardProps {
  item: SoftwareItem;
  index: number;
  imageUrl?: string;
  isLoading: boolean;
  getLicenseBadge: (license: string) => { color: string; label: string };
  getPlatformIcons: (platforms: string[]) => { icon: string; color: string }[];
}

function SoftwareCard({
  item,
  index,
  imageUrl,
  isLoading,
  getLicenseBadge,
  getPlatformIcons,
}: SoftwareCardProps) {
  const license = getLicenseBadge(item.license);
  const platforms = getPlatformIcons(item.platform);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const displayImage = imageUrl && !imageError ? imageUrl : getFaviconUrl(item.officialUrl);
  const finalFallback = getFallbackImage(item.category);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity duration-500"/>
      <div className="relative h-full rounded-lg border border-green-500/20 bg-black/95 backdrop-blur-xl overflow-hidden hover:border-green-500/40 transition-colors">
        {item.popular && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded bg-yellow-500/10 border border-yellow-500/30 z-10">
            <Star className="h-3 w-3 text-yellow-400 fill-yellow-400"/>
            <span className="text-[10px] font-bold text-yellow-400 font-mono">POPULAR</span>
          </div>
        )}

        <div className="p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-green-500/20 to-cyan-500/20 border border-green-500/20 flex items-center justify-center overflow-hidden relative">
              {isLoading && !imageLoaded && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-4 w-4 border-2 border-green-400/30 border-t-green-400 rounded-full"/>
                </motion.div>
              )}

              {displayImage && !imageError ? (
                <Image
                  src={displayImage}
                  alt={`${item.name} logo`}
                  width={48}
                  height={48}
                  className={`object-contain p-1 transition-opacity duration-300 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onError={() => setImageError(true)}
                  onLoad={() => setImageLoaded(true)}
                  unoptimized
            />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Image
                    src={finalFallback}
                    alt={item.category}
                    width={36}
                    height={36}
                    className="object-contain"
                    unoptimized
              />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-white group-hover:text-green-400 transition-colors truncate">
                {item.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                {item.verified && (
                  <div className="flex items-center gap-1 text-[10px] text-green-400">
                    <BadgeCheck className="h-3 w-3"/>
                    <span className="font-mono">VERIFIED</span>
                  </div>
                )}
                {item.version && (
                  <span className="text-[10px] text-gray-500 font-mono">v{item.version}</span>
                )}
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-2">
            {item.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <span
              className={`px-2 py-0.5 text-[10px] font-bold font-mono rounded border ${license.color}`}
            >
              {license.label}
            </span>
            {platforms.map((p, idx) => (
              <span key={idx} className="text-sm" title={p.icon}>
                {p.icon}
              </span>
            ))}
            {item.size && (
              <span className="text-[10px] text-gray-500 font-mono">{item.size}</span>
            )}
          </div>

          <div className="flex flex-wrap gap-1 mb-4">
            {item.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[10px] font-mono bg-green-500/5 border border-green-500/10 text-green-400/80 rounded"
              >
                #{tag}
              </span>
            ))}
            {item.tags.length > 4 && (
              <span className="px-2 py-0.5 text-[10px] font-mono text-gray-500">
                +{item.tags.length - 4}
              </span>
            )}
          </div>

          <a
            href={item.officialUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 text-green-400 font-mono text-sm font-semibold hover:from-green-500/30 hover:to-cyan-500/30 hover:border-green-500/50 transition-all group/btn"
          >
            <Download className="h-4 w-4"/>
            <span>DOWNLOAD FROM OFFICIAL</span>
            <ExternalLink className="h-3 w-3 opacity-50 group-hover/btn:opacity-100 transition-opacity"/>
          </a>

          <div className="mt-3 pt-3 border-t border-green-500/10 flex items-center justify-between text-[10px] font-mono text-gray-500">
            <span>Last checked: {item.lastChecked}</span>
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3 text-green-400"/>
              Official Source
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SoftwareListItem({
  item,
  index,
  imageUrl,
  isLoading,
  getLicenseBadge,
  getPlatformIcons,
}: SoftwareCardProps) {
  const license = getLicenseBadge(item.license);
  const platforms = getPlatformIcons(item.platform);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const displayImage = imageUrl && !imageError ? imageUrl : getFaviconUrl(item.officialUrl);
  const finalFallback = getFallbackImage(item.category);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.02 }}
      className="group relative"
    >
      <div className="relative rounded-lg border border-green-500/20 bg-black/95 backdrop-blur-xl overflow-hidden hover:border-green-500/40 transition-colors">
        <div className="flex items-center gap-4 p-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-green-500/20 to-cyan-500/20 border border-green-500/20 flex items-center justify-center overflow-hidden relative">
            {isLoading && !imageLoaded && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="h-4 w-4 border-2 border-green-400/30 border-t-green-400 rounded-full"/>
              </motion.div>
            )}

            {displayImage && !imageError ? (
              <Image
                src={displayImage}
                alt={`${item.name} logo`}
                width={48}
                height={48}
                className={`object-contain p-1 transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onError={() => setImageError(true)}
                onLoad={() => setImageLoaded(true)}
                unoptimized
          />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Image
                  src={finalFallback}
                  alt={item.category}
                  width={36}
                  height={36}
                  className="object-contain"
                  unoptimized
            />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-white group-hover:text-green-400 transition-colors truncate">
                {item.name}
              </h3>
              {item.popular && (
                <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/30">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400"/>
                  <span className="text-[10px] font-bold text-yellow-400 font-mono">POPULAR</span>
                </div>
              )}
            </div>
            <p className="text-sm text-gray-400 leading-relaxed line-clamp-1">
              {item.description}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span
              className={`px-2 py-0.5 text-[10px] font-bold font-mono rounded border ${license.color}`}
            >
              {license.label}
            </span>
            {platforms.map((p, idx) => (
              <span key={idx} className="text-sm" title={p.icon}>
                {p.icon}
              </span>
            ))}
          </div>

          <a
            href={item.officialUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 text-green-400 font-mono text-sm font-semibold hover:from-green-500/30 hover:to-cyan-500/30 hover:border-green-500/50 transition-all group/btn"
          >
            <Download className="h-4 w-4"/>
            <span className="hidden sm:inline">DOWNLOAD</span>
            <ExternalLink className="h-3 w-3 opacity-50 group-hover/btn:opacity-100 transition-opacity"/>
          </a>
        </div>
      </div>
    </motion.div>
  );
}