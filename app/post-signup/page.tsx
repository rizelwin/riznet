// app/post-signup/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Smartphone, 
  Laptop, 
  MessageCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function PostSignupPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getUser();
      
      if (!data.user) {
        router.push('/signup');
        return;
      }
      
      setUser(data.user);
      setLoading(false);
    };
    checkUser();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-950">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-cyan-500 border-r-transparent" />
          <p className="text-gray-400">Memuat...</p>
        </div>
      </div>
    );
  }

  const userName = user?.user_metadata?.full_name || 
                   user?.email?.split('@')[0] || 
                   'Pelanggan';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-950 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 mb-6 shadow-2xl shadow-cyan-500/30">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Selamat Datang, {userName}! 🎉
          </h1>
          <p className="text-lg text-gray-400">
            Akun Anda berhasil dibuat. Mari mulai perjalanan Anda bersama Riz.Net!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid md:grid-cols-3 gap-4 mb-10"
        >
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 transition-all">
            <Smartphone className="w-10 h-10 text-cyan-400 mb-3" />
            <h3 className="text-white font-semibold mb-2">Servis Cepat</h3>
            <p className="text-sm text-gray-400">
              HP, laptop, & PC diperbaiki dalam 1-2 jam oleh teknisi bersertifikat.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-emerald-500/50 transition-all">
            <Laptop className="w-10 h-10 text-emerald-400 mb-3" />
            <h3 className="text-white font-semibold mb-2">Garansi 2 Bulan</h3>
            <p className="text-sm text-gray-400">
              Setiap perbaikan hardware dilindungi garansi resmi 60 hari.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-purple-500/50 transition-all">
            <MessageCircle className="w-10 h-10 text-purple-400 mb-3" />
            <h3 className="text-white font-semibold mb-2">Konsultasi 24/7</h3>
            <p className="text-sm text-gray-400">
              WhatsApp kami selalu aktif untuk konsultasi gratis kapan saja.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-4"
        >
          <Button
            onClick={() => router.push('/services')}
            className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 py-6 text-lg font-semibold shadow-xl shadow-cyan-500/20"
          >
            <Sparkles className="mr-2 h-5 w-5"/>
            Lihat Layanan Kami
            <ArrowRight className="ml-2 h-5 w-5"/>
          </Button>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => router.push('/artikel')}
              className="py-5 border-white/20 text-white hover:bg-white/10"
            >
              Baca Artikel Tech
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/contact')}
              className="py-5 border-white/20 text-white hover:bg-white/10"
            >
              Hubungi Kami
            </Button>
          </div>

          <Button
            variant="ghost"
            onClick={() => router.push('/')}
            className="w-full text-gray-400 hover:text-white"
          >
            Lewati, lanjut ke beranda →
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center text-sm text-gray-500"
        >
          <p>
            📧 {user?.email} • 📍 Jakarta & Depok • ⭐ 4.9/5 (87 reviews)
          </p>
        </motion.div>
      </div>
    </div>
  );
}