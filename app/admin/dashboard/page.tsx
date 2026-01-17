'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Shield,
  Users,
  Star,
  MessageSquare,
  Activity,
  Database,
  Settings,
  Eye,
  Clock,
  UserCheck,
  Laptop,
  FileText,
} from 'lucide-react';
import styles from '../admin.module.css';

// Mock data — ganti dengan panggilan Supabase di masa depan
const MOCK_STATS = [
  { label: 'Perangkat Diperbaiki', value: '1.247+', icon: <Laptop className="h-5 w-5" />, color: 'text-cyan-400' },
  { label: 'Layanan Aktif', value: '28', icon: <Settings className="h-5 w-5" />, color: 'text-emerald-400' },
  { label: 'Ulasan Pelanggan', value: '87', icon: <Star className="h-5 w-5" />, color: 'text-yellow-400' },
  { label: 'Pengguna Terdaftar', value: '1.052', icon: <Users className="h-5 w-5" />, color: 'text-purple-400' },
];

const MOCK_ACTIVITIES = [
  { id: 1, user: 'Ahmad F.', action: 'mengajukan permintaan servis baru', time: '2 menit lalu', type: 'service' },
  { id: 2, user: 'Siti R.', action: 'memberikan ulasan 5 bintang', time: '15 menit lalu', type: 'review' },
  { id: 3, user: 'Budi S.', action: 'menyelesaikan pembayaran servis laptop', time: '1 jam lalu', type: 'payment' },
  { id: 4, user: 'Dewi L.', action: 'memperbarui informasi profil', time: '3 jam lalu', type: 'profile' },
];

const getIconByType = (type: string) => {
  switch (type) {
    case 'service': return <Settings className="h-4 w-4 text-emerald-400" />;
    case 'review': return <Star className="h-4 w-4 text-yellow-400" />;
    case 'payment': return <Database className="h-4 w-4 text-cyan-400" />;
    default: return <Activity className="h-4 w-4 text-gray-400" />;
  }
};

export default function AdminDashboard() {
  const [stats] = useState(MOCK_STATS);
  const [activities] = useState(MOCK_ACTIVITIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi loading realistis
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className={styles.pageContent}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageContent}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10">
            <Shield className="h-6 w-6 text-indigo-400" />
          </div>
          <div>
            <h1 className={styles.pageTitle}>Dashboard Administrator</h1>
            <p className="mt-1 text-sm text-gray-400">
              Selamat datang kembali! Tinjau aktivitas bisnis servis elektronik Anda hari ini.
            </p>
          </div>
        </div>
      </div>

      {/* Statistik Utama */}
      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`${styles.glassCard} ${styles.animatedSection}`}
            style={{ '--animation-delay': `${index * 0.1}s` } as React.CSSProperties}
          >
            <div className={`mb-2 flex items-center gap-2 ${stat.color}`}>
              {stat.icon}
              <span className="text-sm font-medium">{stat.label}</span>
            </div>
            <div className={styles.cardValue}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Aktivitas Terbaru */}
      <div className={`${styles.section} ${styles.animatedSection}`} style={{ '--animation-delay': '0.4s' } as React.CSSProperties}>
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-5 w-5 text-gray-400" />
          <h2 className={styles.sectionTitle}>Aktivitas Terbaru</h2>
        </div>
        <div className={styles.tableContainer}>
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-800/50">
                <th className="pb-3 text-left text-sm font-medium text-gray-400">Pengguna</th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">Aksi</th>
                <th className="pb-3 text-left text-sm font-medium text-gray-400">Waktu</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((activity) => (
                <tr key={activity.id} className="border-b border-gray-800/30 hover:bg-gray-800/20 transition-colors">
                  <td className="py-3 font-medium text-white">{activity.user}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      {getIconByType(activity.type)}
                      <span className="text-gray-300">{activity.action}</span>
                    </div>
                  </td>
                  <td className="py-3 text-sm text-gray-500">{activity.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Aksi Cepat */}
      <div className={`${styles.section} ${styles.animatedSection}`} style={{ '--animation-delay': '0.6s' } as React.CSSProperties}>
        <div className="flex items-center gap-2 mb-4">
          <FileText className="h-5 w-5 text-gray-400" />
          <h2 className={styles.sectionTitle}>Aksi Cepat</h2>
        </div>
        <div className={styles.statsGrid}>
          {[
            { title: 'Kelola Layanan', icon: <Settings className="h-5 w-5" />, href: '/admin/services' },
            { title: 'Moderasi Komentar', icon: <MessageSquare className="h-5 w-5" />, href: '/admin/comments' },
            { title: 'Lihat Ulasan', icon: <Star className="h-5 w-5" />, href: '/admin/reviews' },
            { title: 'Manajemen Pengguna', icon: <Users className="h-5 w-5" />, href: '/admin/users' },
          ].map((action, idx) => (
            <Link
              key={action.title}
              href={action.href}
              className={`${styles.glassCard} group hover:scale-[1.02] transition-all duration-200`}
              style={{ '--animation-delay': `${0.6 + idx * 0.1}s` } as React.CSSProperties}
            >
              <div className="flex items-center gap-2">
                <div className="text-indigo-400">{action.icon}</div>
                <span className="font-medium text-white">{action.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer Branding */}
      <div className="mt-12 pt-6 border-t border-gray-800/50 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} Riz.Net Official — CV Rizelwinhaner Teknologi</p>
        <p className="mt-1">Teknisi Elektronika Bersertifikat ATEI • Jl. Melati No.10, Jakarta Pusat</p>
      </div>
    </div>
  );
}