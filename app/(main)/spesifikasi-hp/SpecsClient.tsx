// app/(main)/spesifikasi-hp/SpecsClient.tsx
'use client';

import { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { SafeImage } from '@/components/safe-image';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Smartphone,
  Laptop,
  Monitor,
  Tablet,
  Gamepad2,
  Camera,
  Coins,
  BatteryCharging,
  Crown,
  Search,
  ExternalLink,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle,
  XCircle,
  SlidersHorizontal,
  Flame,
  MessageSquare,
  X,
  Maximize2,
  HardDrive,
  Activity,
  Fan,
  ZoomIn,
  Wifi,
  Scale,
  Calendar,
  Check,
} from 'lucide-react';

function getProcessor(specs: any): string {
  return specs?.processor || specs?.chipset || 'Spesifikasi chipset belum dicatat';
}

function getDisplay(specs: any): string {
  return specs?.display || specs?.screen || 'Spesifikasi layar belum dicatat';
}

function getRamStorage(specs: any): string {
  return specs?.ramStorage || 'Spesifikasi RAM/Storage belum dicatat';
}

function getBattery(specs: any): string {
  return specs?.batteryPower || specs?.batteryCharging || 'Spesifikasi baterai belum dicatat';
}

function getCamera(specs: any): string {
  if (specs?.cameraAudio) return specs.cameraAudio;
  const parts = [];
  if (specs?.rearCamera) parts.push(`Belakang: ${specs.rearCamera}`);
  if (specs?.frontCamera) parts.push(`Depan: ${specs.frontCamera}`);
  return parts.length > 0 ? parts.join(' | ') : 'Kamera tidak tersedia / N/A';
}

function getConnectivity(specs: any): string {
  return specs?.connectivityPorts || specs?.network || 'Konektivitas standar';
}

function getCooling(specs: any): string {
  return specs?.coolingDimensions || 'Pendingin standar pabrikan';
}

function getOs(specs: any): string {
  return specs?.os || 'Sistem operasi terpasang';
}

interface SpecsClientProps {
  initialSpecs: any[];
}

export default function SpecsClient({ initialSpecs }: SpecsClientProps) {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedBadge, setSelectedBadge] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [activeModalDevice, setActiveModalDevice] = useState<any | null>(null);

  useEffect(() => {
    if (activeModalDevice) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [activeModalDevice]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalDevice(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const availableBrands = useMemo(() => {
    const unique = Array.from(
      new Set(
        (initialSpecs || [])
          .map((item) => item?.brand)
          .filter((b): b is string => Boolean(b))
      )
    ).sort();
    return ['all', ...unique];
  }, [initialSpecs]);

  const filteredSpecs = useMemo(() => {
    return (initialSpecs || []).filter((item) => {
      const type = item?.deviceType || 'smartphone';
      const matchType = selectedType === 'all' || type === selectedType;

      const badges = item?.categoryBadges || [];
      const matchBadge = selectedBadge === 'all' || badges.includes(selectedBadge);

      const matchBrand = selectedBrand === 'all' || item?.brand === selectedBrand;

      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        item?.name?.toLowerCase().includes(q) ||
        item?.brand?.toLowerCase().includes(q) ||
        getProcessor(item?.specs).toLowerCase().includes(q) ||
        getDisplay(item?.specs).toLowerCase().includes(q) ||
        getRamStorage(item?.specs).toLowerCase().includes(q) ||
        item?.verdict?.toLowerCase().includes(q);

      return matchType && matchBadge && matchBrand && matchSearch;
    });
  }, [initialSpecs, selectedType, selectedBadge, selectedBrand, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-zinc-100 selection:bg-emerald-500 selection:text-white transition-colors duration-300">
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/10 dark:bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Spesifikasi &amp; Diagnostik Hardware
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            Katalog terlengkap smartphone, laptop gaming, mini PC, tablet, dan konsol handheld. Dilengkapi rincian benchmark dan audit kemudahan servis oleh teknisi Riz.Net.
          </p>

          <div className="relative max-w-xl mx-auto pt-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Cari perangkat (cth: S25 Ultra, Legion, Dimensity 9300, Ryzen 7)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 rounded-2xl border-slate-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm focus-visible:ring-emerald-500 text-sm sm:text-base"
            />
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: 'all', label: 'Semua Kategori', icon: <Layers className="w-4 h-4" /> },
              { id: 'smartphone', label: 'Smartphone', icon: <Smartphone className="w-4 h-4" /> },
              { id: 'laptop', label: 'Laptop', icon: <Laptop className="w-4 h-4" /> },
              { id: 'pc', label: 'Mini PC / Desktop', icon: <Monitor className="w-4 h-4" /> },
              { id: 'tablet', label: 'Tablet', icon: <Tablet className="w-4 h-4" /> },
              { id: 'handheld', label: 'Gaming Handheld', icon: <Gamepad2 className="w-4 h-4" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
                  selectedType === tab.id
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 hover:border-emerald-500'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all', label: 'Semua Fitur' },
                { id: 'flagship', label: 'Flagship' },
                { id: 'gaming', label: 'Gaming Max' },
                { id: 'battery-king', label: 'Baterai Jumbo' },
                { id: 'camera-pro', label: 'Kamera Pro' },
                { id: 'value', label: 'Best Value' },
              ].map((badge) => (
                <button
                  key={badge.id}
                  onClick={() => setSelectedBadge(badge.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedBadge === badge.id
                      ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {badge.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-zinc-400 font-medium">Brand:</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value="all">Semua Merek</option>
                {availableBrands
                  .filter((b) => b !== 'all')
                  .map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mb-4 text-xs font-semibold text-slate-500 dark:text-zinc-400 flex items-center justify-between">
          <span>Menampilkan {filteredSpecs.length} perangkat</span>
          {(selectedType !== 'all' || selectedBadge !== 'all' || selectedBrand !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedType('all');
                setSelectedBadge('all');
                setSelectedBrand('all');
                setSearchQuery('');
              }}
              className="text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Reset Filter
            </button>
          )}
        </div>

        {filteredSpecs.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-white/10 p-8">
            <Cpu className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-zinc-200">
              Tidak ada perangkat yang cocok
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
              Coba ganti kata kunci pencarian atau reset filter kategori &amp; brand di atas.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSpecs.map((device: any) => (
              <DeviceCard
                key={device.id}
                device={device}
                onOpenDetails={() => setActiveModalDevice(device)}
              />
            ))}
          </div>
        )}

        <div className="mt-12">
          <AdsterraBannerSlot />
        </div>
      </div>

      <section className="border-t border-slate-200 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md py-10 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white">
            Butuh Bantuan Service atau Upgrade Hardware?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Teknisi Lab Riz.Net melayani reparasi hardware profesional, reballing chipset, penggantian LCD original, ekspansi thermal liquid metal, perbaikan motherboard short, dan upgrade memori.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="https://wa.me/6282257660240?text=Halo%20Teknisi%20RizNet,%20saya%20butuh%20bantuan%20servis/tanya%20spesifikasi"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              Tanya Teknisi via WA
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs sm:text-sm transition-all shadow-md"
            >
              Ambil Tiket Servis
            </Link>
          </div>
        </div>
      </section>

      {activeModalDevice && (
        <RiznetModal
          device={activeModalDevice}
          onClose={() => setActiveModalDevice(null)}
        />
      )}
    </main>
  );
}

function DeviceCard({
  device,
  onOpenDetails,
}: {
  device: any;
  onOpenDetails: () => void;
}) {
  const processor = getProcessor(device?.specs);
  const display = getDisplay(device?.specs);
  const ramStorage = getRamStorage(device?.specs);
  const battery = getBattery(device?.specs);
  const deviceType = device?.deviceType || 'smartphone';

  const antutu = device?.benchmarkScore?.antutu || device?.antutuScore;
  const cinebench = device?.benchmarkScore?.cinebenchR23Multi;
  const timespy = device?.benchmarkScore?.timespyGraphics;
  const geekbench = device?.benchmarkScore?.geekbench6Multi;

  return (
    <div className="group relative flex flex-col justify-between bg-white dark:bg-zinc-900/90 rounded-3xl border border-slate-200 dark:border-white/10 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300">
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div
            onClick={onOpenDetails}
            className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 bg-slate-50 dark:bg-zinc-800/80 rounded-2xl p-2 border border-slate-100 dark:border-white/5 flex items-center justify-center overflow-hidden cursor-pointer group-hover:scale-105 transition-transform"
          >
            <SafeImage
              src={device.image}
              alt={device.name}
              width={112}
              height={112}
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold gap-1">
              <Maximize2 className="w-3.5 h-3.5" />
              Detail
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
              <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 dark:bg-zinc-800 text-slate-800 dark:text-zinc-200">
                {device.brand}
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {deviceType}
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                • {device.releaseYear || '2025'}
              </span>
            </div>

            <h3
              onClick={onOpenDetails}
              className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white truncate cursor-pointer hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              title={device.name}
            >
              {device.name}
            </h3>

            <div className="text-emerald-600 dark:text-emerald-400 font-extrabold text-sm sm:text-base mt-0.5">
              {device.priceEst || 'Harga cek toko'}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-2">
              {antutu && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                  <Flame className="w-3 h-3" /> AnTuTu: {antutu}
                </span>
              )}
              {geekbench && !antutu && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold">
                  <Activity className="w-3 h-3" /> GB6: {geekbench}
                </span>
              )}
              {cinebench && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 text-[10px] font-bold">
                  <Flame className="w-3 h-3" /> CB R23: {cinebench}
                </span>
              )}
              {timespy && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-bold">
                  <Flame className="w-3 h-3" /> 3DMark: {timespy}
                </span>
              )}
            </div>
          </div>
        </div>

        {device.verdict && (
          <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-2 italic mb-4 pl-2.5 border-l-2 border-emerald-500">
            &ldquo;{device.verdict}&rdquo;
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs py-3 border-y border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-zinc-800/30 rounded-2xl px-3.5 mb-4">
          <div className="space-y-0.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Cpu className="w-3 h-3 text-emerald-500" /> Prosesor
            </span>
            <p className="text-slate-800 dark:text-zinc-200 font-medium line-clamp-1">{processor}</p>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3 h-3 text-blue-500" /> Layar
            </span>
            <p className="text-slate-800 dark:text-zinc-200 font-medium line-clamp-1">{display}</p>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <HardDrive className="w-3 h-3 text-purple-500" /> RAM &amp; Storage
            </span>
            <p className="text-slate-800 dark:text-zinc-200 font-medium line-clamp-1">{ramStorage}</p>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <BatteryCharging className="w-3 h-3 text-emerald-500" /> Daya &amp; Baterai
            </span>
            <p className="text-slate-800 dark:text-zinc-200 font-medium line-clamp-1">{battery}</p>
          </div>
        </div>

        {device.technicianVerdict && (
          <div className="mb-4 p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Catatan Ketahanan Lab
              </span>
              {device.technicianVerdict.repairabilityScore && (
                <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                  Skor: {device.technicianVerdict.repairabilityScore} / 10
                </span>
              )}
            </div>
            {device.technicianVerdict.repairabilityNote && (
              <p className="text-slate-600 dark:text-zinc-400 line-clamp-2 text-[11px] leading-relaxed">
                {device.technicianVerdict.repairabilityNote}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          onClick={onOpenDetails}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          Lihat Spesifikasi Lengkap (Riznet View)
        </button>

        {device.affiliateUrl ? (
          <Link
            href={device.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white text-xs font-bold transition-all shadow-sm"
          >
            Toko Resmi
            <ExternalLink className="w-3 h-3" />
          </Link>
        ) : (
          <button
            onClick={onOpenDetails}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 text-xs font-bold transition-all"
          >
            Detail Specs
          </button>
        )}
      </div>
    </div>
  );
}

function SpecRow({
  label,
  value,
  icon,
}: {
  label: string;
  value?: string;
  icon?: React.ReactNode;
}) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-2.5 sm:py-3 px-3 sm:px-5 hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors">
      <div className="sm:col-span-4 flex items-center gap-2 text-slate-500 dark:text-zinc-400 font-medium text-xs">
        {icon}
        <span>{label}</span>
      </div>
      <div className="sm:col-span-8 text-slate-900 dark:text-zinc-100 font-semibold text-xs sm:text-sm leading-relaxed">
        {value}
      </div>
    </div>
  );
}

function RiznetModal({
  device,
  onClose,
}: {
  device: any;
  onClose: () => void;
}) {
  const [isPhotoZoomed, setIsPhotoZoomed] = useState<boolean>(false);

  const processor = getProcessor(device?.specs);
  const display = getDisplay(device?.specs);
  const ramStorage = getRamStorage(device?.specs);
  const battery = getBattery(device?.specs);
  const camera = getCamera(device?.specs);
  const connectivity = getConnectivity(device?.specs);
  const cooling = getCooling(device?.specs);
  const os = getOs(device?.specs);

  const antutu = device?.benchmarkScore?.antutu || device?.antutuScore;
  const cinebench = device?.benchmarkScore?.cinebenchR23Multi;
  const timespy = device?.benchmarkScore?.timespyGraphics;
  const geekbench = device?.benchmarkScore?.geekbench6Multi;

  const waAskUrl = `https://wa.me/6282257660240?text=${encodeURIComponent(
    `Halo teknisi Riz.Net, saya mau konsultasi spesifikasi dan servis untuk ${device?.name}`
  )}`;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 top-0 left-0 right-0 bottom-0 z-[999999] w-screen h-[100dvh] bg-slate-100 dark:bg-[#070b14] overflow-y-auto overscroll-contain select-text"
      style={{ margin: 0, padding: 0 }}
      onClick={(e) => e.stopPropagation()}
    >
      {isPhotoZoomed && (
        <div
          className="fixed inset-0 z-[1000000] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4"
          onClick={() => setIsPhotoZoomed(false)}
        >
          <button
            onClick={() => setIsPhotoZoomed(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
            aria-label="Tutup Zoom Foto"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-4xl max-h-[85vh] p-4 flex items-center justify-center">
            <SafeImage
              src={device.image}
              alt={device.name}
              width={900}
              height={900}
              className="max-w-full max-h-[80vh] object-contain drop-shadow-2xl"
            />
          </div>
          <span className="text-xs text-zinc-400 mt-2 font-mono">
            {device.name} — Klik di mana saja untuk kembali
          </span>
        </div>
      )}

      <header className="sticky top-0 z-50 w-full px-4 sm:px-8 py-3 bg-[#111827] text-white border-b border-slate-700/80 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors"
          >
            ← Kembali
          </button>
          <span className="px-2 py-0.5 rounded bg-emerald-500 text-zinc-950 text-[10px] sm:text-xs font-black uppercase tracking-wider">
            {device.brand}
          </span>
          <span className="text-slate-400 text-xs hidden sm:inline">|</span>
          <h2 className="font-extrabold text-xs sm:text-sm md:text-base text-white truncate max-w-[240px] sm:max-w-md">
            {device.name}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline-block text-xs text-slate-400">
            Tekan <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono border border-slate-700">ESC</kbd> untuk menutup
          </span>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-white transition-colors cursor-pointer"
            aria-label="Tutup Halaman Spesifikasi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-20">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-white/10 p-5 sm:p-7 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex flex-col items-center">
              <div
                onClick={() => setIsPhotoZoomed(true)}
                className="group relative w-full aspect-square max-w-[240px] bg-slate-50 dark:bg-zinc-800/60 rounded-2xl p-4 border border-slate-200 dark:border-white/10 flex items-center justify-center cursor-zoom-in hover:border-emerald-500 transition-all shadow-inner"
                title="Klik untuk zoom foto besar"
              >
                <SafeImage
                  src={device.image}
                  alt={device.name}
                  width={240}
                  height={240}
                  className="max-h-[200px] object-contain group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 text-white text-[11px] flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Perbesar
                </span>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300">
                  {device.deviceType || 'Perangkat'}
                </span>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  Rilis {device.releaseYear || '2025'}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                {device.name}
              </h1>

              <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {device.priceEst || 'Harga Belum Ditentukan'}
              </div>

              {device.verdict && (
                <p className="text-xs sm:text-sm italic text-slate-600 dark:text-zinc-400 border-l-2 border-emerald-500 pl-3 py-1">
                  &ldquo;{device.verdict}&rdquo;
                </p>
              )}

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={waAskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  Konsultasi Spesifikasi
                </a>
                {device.affiliateUrl && (
                  <a
                    href={device.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 font-bold text-xs shadow-md transition-all"
                  >
                    Beli di Toko Resmi
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 bg-slate-50 dark:bg-zinc-800/60 border-b border-slate-200 dark:border-white/10 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-emerald-500" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Spesifikasi Lengkap Perangkat
            </h3>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-white/5 text-xs sm:text-sm">
            <SpecRow label="Dapur Pacu / Chipset" value={processor} icon={<Cpu className="w-4 h-4 text-emerald-500" />} />
            <SpecRow label="Layar & Panel" value={display} icon={<Layers className="w-4 h-4 text-blue-500" />} />
            <SpecRow label="Memori & Penyimpanan" value={ramStorage} icon={<HardDrive className="w-4 h-4 text-purple-500" />} />
            <SpecRow label="Baterai & Pengisian" value={battery} icon={<BatteryCharging className="w-4 h-4 text-emerald-500" />} />
            <SpecRow label="Sistem Kamera / Audio" value={camera} icon={<Camera className="w-4 h-4 text-amber-500" />} />
            <SpecRow label="Konektivitas & Port" value={connectivity} icon={<Wifi className="w-4 h-4 text-cyan-500" />} />
            <SpecRow label="Sistem Pendingin / Dimensi" value={cooling} icon={<Fan className="w-4 h-4 text-indigo-500" />} />
            <SpecRow label="Sistem Operasi" value={os} icon={<ShieldCheck className="w-4 h-4 text-rose-500" />} />
          </div>
        </div>

        {(antutu || cinebench || timespy || geekbench) && (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-sm space-y-3">
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-500" />
              Hasil Pengujian Benchmark
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {antutu && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-slate-400">AnTuTu v10</span>
                  <div className="text-sm sm:text-base font-extrabold text-amber-500 mt-0.5">{antutu}</div>
                </div>
              )}
              {geekbench && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Geekbench 6 Multi</span>
                  <div className="text-sm sm:text-base font-extrabold text-blue-500 mt-0.5">{geekbench}</div>
                </div>
              )}
              {cinebench && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Cinebench R23</span>
                  <div className="text-sm sm:text-base font-extrabold text-rose-500 mt-0.5">{cinebench}</div>
                </div>
              )}
              {timespy && (
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-white/10">
                  <span className="text-[10px] uppercase font-bold text-slate-400">3DMark TimeSpy</span>
                  <div className="text-sm sm:text-base font-extrabold text-purple-500 mt-0.5">{timespy}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {device.technicianVerdict && (
          <div className="bg-emerald-500/5 dark:bg-emerald-500/[0.03] rounded-2xl border border-emerald-500/20 p-5 sm:p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                  Audit Ketahanan &amp; Kemudahan Servis Lab RizNet
                </h3>
              </div>
              {device.technicianVerdict.repairabilityScore && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-zinc-950 font-black text-xs">
                  Skor Reparasi: {device.technicianVerdict.repairabilityScore} / 10
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {device.technicianVerdict.pros && (
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-800 dark:text-zinc-300">
                    Kelebihan Konstruksi &amp; Servis:
                  </span>
                  {device.technicianVerdict.pros.map((pro: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-slate-600 dark:text-zinc-400">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{pro}</span>
                    </div>
                  ))}
                </div>
              )}

              {device.technicianVerdict.cons && (
                <div className="space-y-1.5">
                  <span className="text-xs font-bold text-slate-800 dark:text-zinc-300">
                    Catatan Kelemahan:
                  </span>
                  {device.technicianVerdict.cons.map((con: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-slate-600 dark:text-zinc-400">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{con}</span>
                    </div>
                  ))}
                </div>
              )}

              {device.technicianVerdict.repairabilityNote && (
                <div className="pt-2 border-t border-emerald-500/20 md:col-span-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-zinc-300 block mb-1">
                    Akses Reparasi &amp; Ketersediaan Suku Cadang:
                  </span>
                  <p className="text-slate-600 dark:text-zinc-400 leading-relaxed bg-white/70 dark:bg-zinc-800/70 p-3 rounded-xl border border-emerald-500/10">
                    {device.technicianVerdict.repairabilityNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="pt-4 pb-12 flex justify-center">
          <Button
            onClick={onClose}
            variant="outline"
            className="px-8 py-3 rounded-2xl font-bold text-xs sm:text-sm bg-white dark:bg-zinc-800 border-slate-300 dark:border-zinc-700 cursor-pointer"
          >
            Tutup Spesifikasi Riznet
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function AdsterraBannerSlot() {
  const adScript = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key': 'd58a5be7163836d50fc878a8be1cf305',
            'format': 'iframe',
            'height': 90,
            'width': 728,
            'params': {}
          };
        </script>
        <script type="text/javascript" src="//www.highperformanceformat.com/d58a5be7163836d50fc878a8be1cf305/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <div className="w-full my-6 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl p-4 shadow-sm">
      <span className="text-[10px] text-slate-400 dark:text-zinc-500 mb-2 uppercase tracking-wider">
        Iklan Sponsor
      </span>
      <iframe
        srcDoc={adScript}
        title="Adsterra 728x90"
        width={728}
        height={90}
        className="max-w-full border-0 overflow-hidden rounded-xl"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
    </div>
  );
}

function AdsterraRectangleSlot() {
  const adScript = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          atOptions = {
            'key': '4293f9c6d708ee6ef3fcb81d764ab6ff',
            'format': 'iframe',
            'height': 250,
            'width': 300,
            'params': {}
          };
        </script>
        <script type="text/javascript" src="//www.highperformanceformat.com/4293f9c6d708ee6ef3fcb81d764ab6ff/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <div className="w-full my-6 flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl p-4 shadow-sm">
      <span className="text-[10px] text-slate-400 dark:text-zinc-500 mb-2 uppercase tracking-wider">
        Iklan Sponsor
      </span>
      <iframe
        srcDoc={adScript}
        title="Adsterra Rectangle"
        width={300}
        height={250}
        className="max-w-full border-0 overflow-hidden rounded-xl"
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
    </div>
  );
}
