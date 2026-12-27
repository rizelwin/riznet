"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  Package, 
  ArrowRight, 
  Loader2, 
  Shield, 
  Clock, 
  CheckCircle2, 
  Info 
} from "lucide-react";
import { toast } from "sonner";

export function TrackingClient() {
  const router = useRouter();
  const [trackingNumber, setTrackingNumber] = useState("");
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [showRedirectMessage, setShowRedirectMessage] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!trackingNumber.trim()) {
      toast.error("Masukkan nomor tracking atau nomor telepon Anda");
      return;
    }

    setIsRedirecting(true);
    setShowRedirectMessage(true);
    
    toast.success("Lihat detail perangkat anda...", {
      duration: 3000,
    });

    setTimeout(() => {
      router.push("/dashboard/tracking");
    }, 2000);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Loader2 className="animate-spin mx-auto text-blue-500" size={48} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white mb-8 shadow-2xl shadow-blue-500/20 ring-4 ring-blue-500/10">
            <Package size={40} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Lacak Status Servis
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Pantau progress perbaikan perangkat Anda secara real-time. 
            Masukkan nomor tracking atau nomor telepon untuk melihat detail lengkap.
          </p>
        </div>

        <form 
          onSubmit={handleTrack} 
          className="bg-white dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-10 border border-slate-200/80 dark:border-slate-700/50"
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search 
                size={22} 
                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" 
              />
              <input
                type="text"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                placeholder="Nomor Tracking (SRV...) atau No. HP"
                className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 text-slate-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-lg placeholder:text-slate-400"
                disabled={isRedirecting}
                autoComplete="off"
              />
            </div>
            <button
              type="submit"
              disabled={isRedirecting || !trackingNumber.trim()}
              className="px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-xl shadow-blue-500/20 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3 min-w-[180px] text-lg"
            >
              {isRedirecting ? (
                <>
                  <Loader2 size={22} className="animate-spin" />
                  <span>Mengarahkan...</span>
                </>
              ) : (
                <>
                  <span>Lacak</span>
                  <ArrowRight size={22} />
                </>
              )}
            </button>
          </div>

          {showRedirectMessage && (
            <div className="mt-6 flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
              <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <p className="text-blue-800 dark:text-blue-300 font-medium">
                Lihat detail perangkat anda... Mengarahkan ke dashboard.
              </p>
            </div>
          )}
          
          {!showRedirectMessage && (
            <div className="mt-6 flex items-center justify-center sm:justify-start gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Shield size={16} className="text-green-500" />
              <span>Data Anda aman dan terenkripsi. Anda akan diarahkan ke dashboard untuk melihat detail.</span>
            </div>
          )}
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-white dark:bg-slate-800/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Search className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-3">Cari Mudah</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Cukup masukkan nomor tracking atau nomor HP yang terdaftar saat servis.
            </p>
          </div>
          
          <div className="bg-white dark:bg-slate-800/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Clock className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-3">Real-time Update</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Lihat progress perbaikan dari tahap diagnosa hingga perangkat selesai.
            </p>
          </div>
          
          <div className="bg-white dark:bg-slate-800/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-lg hover:shadow-xl transition-shadow group">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-3">Akses Dashboard</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Detail lengkap, timeline, dan riwayat servis tersedia di dashboard Anda.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}