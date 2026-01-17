// components/admin/Sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  MessageSquare,
  Star,
  Settings,
  Bell,
  FileText,
  ClipboardList,
} from 'lucide-react';
import Image from 'next/image';

const menuItems = [
  { name: 'Dashboard', href: '/admin', icon: Home },
  { name: 'Pengguna', href: '/admin/users', icon: Users },
  { name: 'Komentar', href: '/admin/comments', icon: MessageSquare },
  { name: 'Ulasan', href: '/admin/reviews', icon: Star },
  { name: 'Layanan', href: '/admin/services', icon: ClipboardList },
  { name: 'Log Aktivitas', href: '/admin/activity', icon: FileText },
  { name: 'Notifikasi', href: '/admin/notifications', icon: Bell },
  { name: 'Pengaturan', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex flex-col bg-gray-900/80 backdrop-blur-xl border-r border-gray-800/50 h-screen fixed left-0 top-0 z-40">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-800/50">
        <Link href="/admin" className="flex items-center gap-3 group">
          <div className="relative h-9 w-9 rounded-lg bg-white/5 overflow-hidden">
            <Image
              src="https://riznet-official.vercel.app/assets/logo.png"
              alt="Riz.Net Logo"
              fill
              sizes="36px"
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="text-lg font-semibold tracking-tight text-white group-hover:text-indigo-400 transition-colors">
              Riz.Net Admin
            </span>
            <p className="mt-0.5 text-[0.6875rem] leading-none text-gray-400">
              Professional • Trusted
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 mt-2">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const IconComponent = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-indigo-500/10 text-indigo-400 shadow-[0_4px_12px_0_rgba(99,102,241,0.15)]'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <IconComponent
                    size={18}
                    className={`shrink-0 transition-colors ${
                      isActive ? 'text-indigo-400' : 'text-gray-400 group-hover:text-white'
                    }`}
                  />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="mt-auto px-3 pb-4">
        <div className="text-center text-[0.6875rem] text-gray-500">
          © {new Date().getFullYear()} Riz.Net
        </div>
      </div>
    </aside>
  );
}