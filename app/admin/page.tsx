// app/admin/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import {
  MessageSquare,
  Star,
  Eye,
  Users,
  Settings,
  Activity,
  Database,
} from 'lucide-react';
import styles from './admin.module.css';

interface AdminModule {
  title: string;
  desc: string;
  icon: LucideIcon;
  href: string;
  color: string;
}

const MODULES: AdminModule[] = [
  {
    title: 'Komentar',
    desc: 'Moderasi komentar pengunjung di artikel',
    icon: MessageSquare,
    href: '/admin/comments',
    color: 'text-purple-400',
  },
  {
    title: 'Ulasan',
    desc: 'Verifikasi & kelola ulasan pelanggan',
    icon: Star,
    href: '/admin/reviews',
    color: 'text-blue-400',
  },
  {
    title: 'Layanan',
    desc: 'Kelola riwayat servis & perangkat diperbaiki',
    icon: Eye,
    href: '/admin/services',
    color: 'text-emerald-400',
  },
  {
    title: 'Pengguna',
    desc: 'Lihat akun terdaftar (jika ada)',
    icon: Users,
    href: '/admin/users',
    color: 'text-cyan-400',
  },
  {
    title: 'Pengaturan',
    desc: 'Konfigurasi sistem, SEO, dan kontak',
    icon: Settings,
    href: '/admin/settings',
    color: 'text-gray-400',
  },
  {
    title: 'Log Aktivitas',
    desc: 'Audit tindakan admin & sistem',
    icon: Activity,
    href: '/admin/activity',
    color: 'text-orange-400',
  },
  {
    title: 'Backup Data',
    desc: 'Ekspor & simpan data penting',
    icon: Database,
    href: '/admin/database',
    color: 'text-red-400',
  },
];

export default function AdminHomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi loading ringan
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-r-transparent" />
          <p className="text-gray-400">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hanya konten utama — tanpa layout berulang */}
      <div className={styles.statsGrid}>
        {MODULES.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="block group">
              <div
                className={`${styles.glassCard} flex h-full flex-col group-hover:shadow-xl group-hover:border-indigo-500/30 transition-all duration-300`}
              >
                <div className="mb-3 flex items-center gap-2">
                  <Icon className={`h-5 w-5 ${item.color}`} />
                  <h3 className="font-semibold text-white">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}