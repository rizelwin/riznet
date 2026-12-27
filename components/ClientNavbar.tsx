"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import type { RealtimePostgresInsertPayload } from "@supabase/supabase-js";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";

import UserMenu from '@/app/auth/components/UserMenu';
import { NotificationBell } from "@/components/notifications/NotificationBell";

import { useAuth } from "@/hooks/useAuth";

interface NotificationPayload {
  title: string;
  message?: string;
  link?: string;
  user_id?: string;
}

interface NavLink {
  href: string;
  label: string;
}

type SubscribeStatus = 'SUBSCRIBED' | 'CHANNEL_ERROR' | 'TIMED_OUT' | 'CLOSED';

const MAIN_NAV_LINKS: NavLink[] = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/artikel", label: "Artikel" },
  { href: "/testimoni", label: "Testimoni" },
  { href: "/tracking", label: "Lacak Status Service Anda" },
  { href: "/ulasan", label: "Ulasan" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

const EXTRA_NAV_LINKS: NavLink[] = [
  { href: "/about", label: "Tentang Kami" },
  { href: "/legal/privacy", label: "Privasi" },
  { href: "/legal/terms", label: "Syarat & Ketentuan" },
];


export function ClientNavbar() {
  const router = useRouter();
  const { user } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);


  const isDark = useMemo(() => resolvedTheme === 'dark', [resolvedTheme]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!user?.id) return;

    const supabase = getSupabaseBrowserClient();

    const channel = supabase
      .channel("client-navbar-notifications")
      .on(
        "postgres_changes",
        { 
          event: "INSERT", 
          schema: "public", 
          table: "notifications",
          filter: `user_id=eq.${user.id}`
        },
        (payload: RealtimePostgresInsertPayload<NotificationPayload>) => {
          const newNotif = payload.new;
          
          toast.success(newNotif.title, {
            description: newNotif.message,
            duration: 5000,
            action: newNotif.link ? {
              label: "Lihat",
              onClick: () => router.push(newNotif.link!),
            } : undefined,
          });
        }
      )
      .subscribe((status: SubscribeStatus) => {
        if (status === 'CHANNEL_ERROR') {
          console.error('[ClientNavbar] Realtime channel error');
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user?.id, router]);

  useEffect(() => {
    setIsOpen(false);
  }, [router]);


  const toggleTheme = useCallback(() => {
    setTheme(isDark ? 'light' : 'dark');
  }, [isDark, setTheme]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);


  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--color-background)] shadow-md border-b border-[var(--color-border)]"
          : "bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]/50"
      }`}
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link 
            href="/" 
            className="flex items-center space-x-2" 
            onClick={closeMenu}
          >
            <img src="/logo.webp" alt="Riz.Net" className="h-8 w-8 rounded-full"/>
            <span className="text-xl font-bold text-[var(--color-primary)]">RizNet</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            {MAIN_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] font-medium transition-colors"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative group">
              <button
                className="flex items-center text-[var(--color-foreground)] hover:text-[var(--color-primary)] font-medium transition-colors"
                aria-haspopup="true"
                aria-expanded={false}
              >
                Lainnya
                <svg
                  className="ml-1 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-[var(--color-popover)] rounded-md shadow-lg py-2 hidden group-hover:block border border-[var(--color-border)]">
                {EXTRA_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-sm text-[var(--color-foreground)] hover:bg-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-12 h-12 flex items-center justify-center rounded-lg bg-[var(--color-input)] text-[var(--color-foreground)] hover:bg-[var(--color-input)]/80 transition-colors"
            >
              {mounted && isDark ? <Moon size={20}/> : <Sun size={20}/>}
            </button>

            {user && (
              <NotificationBell />
            )}

            {user ? (
              <div className="hidden md:block">
                <UserMenu/>
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden md:flex px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-primary)] hover:opacity-90 text-white transition-all items-center justify-center"
                onClick={closeMenu}
              >
                Sign In
              </Link>
            )}

            <button
              onClick={toggleMenu}
              aria-label={isOpen ? "Tutup menu" : "Buka menu navigasi"}
              aria-expanded={isOpen}
              className="md:hidden w-12 h-12 flex items-center justify-center text-[var(--color-foreground)] hover:bg-[var(--color-muted)] rounded-lg transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
            >
              {isOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-background)]"
            role="menu"
          >
            <div className="flex flex-col space-y-3 py-4">
              {MAIN_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-6 py-3 text-[var(--color-foreground)] hover:text-[var(--color-primary)] font-medium transition-colors"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}

              <div className="border-t border-[var(--color-border)] my-2 mx-6"/>

              {EXTRA_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-6 py-3 text-[var(--color-foreground)] hover:text-[var(--color-primary)] font-medium transition-colors"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}

              <div className="border-t border-[var(--color-border)] my-2 mx-6"/>

              {user ? (
                <Link
                  href="/dashboard"
                  className="block mx-6 px-4 py-3 text-center font-medium rounded-lg bg-[var(--color-primary)] hover:opacity-90 text-white transition-colors"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="block mx-6 px-4 py-3 text-center font-medium rounded-lg bg-[var(--color-primary)] hover:opacity-90 text-white transition-colors"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}