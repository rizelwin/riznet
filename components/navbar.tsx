"use client";

import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Moon, Sun, Menu, X, Smartphone } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from 'next-themes';
import type { 
  RealtimePostgresInsertPayload 
} from "@supabase/supabase-js";

import UserMenu from '@/app/auth/components/UserMenu';
import { NotificationBell } from '@/components/notifications/NotificationBell';

import { useAuth } from '@/hooks/useAuth';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

type ThemeMode = 'light' | 'dark';

interface NotificationPayload {
  title: string;
  message?: string;
  link?: string;
}

interface NavLink {
  href: string;
  label: string;
  badge?: string;
  external?: boolean;
}

type SubscribeStatus = 'SUBSCRIBED' | 'CHANNEL_ERROR' | 'TIMED_OUT' | 'CLOSED';


const MAIN_NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/artikel', label: 'Articles' },
  { href: '/contact', label: 'Contact' },
];

const EXTRA_NAV_LINKS: NavLink[] = [
  { href: '/downloads', label: 'Software Downloads', badge: 'NEW' },
  { href: '/legal/privacy', label: 'Privacy' },
  { href: '/legal/copyright', label: 'Copyright' },
  { href: '/docs', label: 'Documentations', external: true },
];

const APP_DOWNLOAD_URL = '/RiznetV1.0.apk';


export function Navbar() {
  const { user } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  
  const moreRef = useRef<HTMLDivElement>(null);

  const currentTheme = useMemo<ThemeMode>(
    () => (resolvedTheme || 'light') as ThemeMode,
    [resolvedTheme]
  );

  const isDarkMode = currentTheme === 'dark';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!user?.id) return;

    const supabase = getSupabaseBrowserClient();

    const channel = supabase
      .channel('navbar-notifications')
      .on(
        'postgres_changes',
        { 
          event: 'INSERT', 
          schema: 'public', 
          table: 'notifications',
          filter: `user_id=eq.${user.id}`
        },
        (payload: RealtimePostgresInsertPayload<NotificationPayload>) => {
          const newNotif = payload.new;
          
          toast.success(newNotif.title, {
            description: newNotif.message,
            duration: 5000,
            action: newNotif.link ? {
              label: 'Lihat',
              onClick: () => router.push(newNotif.link!),
            } : undefined,
          });
        }
      )
      .subscribe((status: SubscribeStatus) => {
        if (status === 'CHANNEL_ERROR') {
          console.error('[Navbar] Realtime channel error');
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user?.id, router]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsMoreOpen(false);
  }, [pathname]);

  const toggleTheme = useCallback(() => {
    setTheme(isDarkMode ? 'light' : 'dark');
  }, [isDarkMode, setTheme]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  }, [searchQuery, router]);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const toggleMore = useCallback(() => {
    setIsMoreOpen(prev => !prev);
  }, []);

  return (
    <nav
      className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200/60 dark:border-gray-800/60 transition-all duration-500"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link
            href="/"
            className="flex items-center gap-2 group transition-all duration-300"
            onClick={closeMenu}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-md flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-sm tracking-tight">RN</span>
            </div>
            <span className="font-bold text-lg transition-all duration-300 text-gray-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-300">
              RizNet
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {MAIN_NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center justify-center min-w-[60px] ${
                    isActive
                      ? 'text-teal-600 dark:text-teal-300 bg-teal-100 dark:bg-teal-500/10'
                      : 'text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-300 hover:bg-gray-100 dark:hover:bg-white/5'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-teal-500 dark:bg-teal-400" />
                  )}
                </Link>
              );
            })}

            <div className="relative" ref={moreRef}>
              <button
                onClick={toggleMore}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1 min-w-[72px] ${
                  isMoreOpen
                    ? 'text-teal-600 dark:text-teal-300 bg-teal-100 dark:bg-teal-500/10'
                    : 'text-gray-700 dark:text-gray-200 hover:text-teal-600 dark:hover:text-teal-300 hover:bg-gray-100 dark:hover:bg-white/5'
                }`}
                aria-haspopup="true"
                aria-expanded={isMoreOpen}
                aria-label="More menu"
              >
                More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`ml-0.5 transition-transform duration-300 ${isMoreOpen ? 'rotate-180' : ''}`}
                >
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>

              {isMoreOpen && (
                <div
                  className="absolute left-0 mt-2 w-48 rounded-xl shadow-xl z-50 overflow-hidden bg-white dark:bg-gray-900/95 border border-gray-200 dark:border-gray-700 transition-all duration-300 ease-out"
                  role="menu"
                  style={{ animation: 'fadeInUp 0.3s ease-out' }}
                >
                  <div className="py-1">
                    {EXTRA_NAV_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        target={item.external ? '_blank' : '_self'}
                        rel={item.external ? 'noopener noreferrer nofollow' : undefined}
                        className="flex items-center justify-between px-4 py-2.5 text-sm transition-colors text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800/70 hover:text-white"
                        role="menuitem"
                        onClick={() => {
                          setIsMoreOpen(false);
                          closeMenu();
                        }}
                      >
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 text-xs font-semibold rounded bg-teal-100 dark:bg-teal-500/20 text-teal-700 dark:text-teal-300">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 min-w-[220px] justify-end">
            <a
              href={APP_DOWNLOAD_URL}
              download
              className="hidden lg:flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 bg-black/5 dark:bg-white/10 text-gray-900 dark:text-white hover:bg-black/10 dark:hover:bg-white/20 border border-black/10 dark:border-white/20 backdrop-blur-sm hover:scale-105"
              aria-label="Download Riznet App"
            >
              <Smartphone className="h-4 w-4" />
              <span>Get App</span>
            </a>

            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
              className="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10"
            >
              {mounted && isDarkMode ? (
                <Moon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <div className="w-10 h-10 flex items-center justify-center">
              <NotificationBell/>
            </div>

            <div className="min-w-[80px] flex items-center justify-center">
              {user ? (
                <UserMenu />
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:block px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 min-w-[80px] flex items-center justify-center bg-teal-600 hover:bg-teal-700 dark:hover:bg-teal-500 text-white"
                  aria-label="Sign in"
                  onClick={closeMenu}
                >
                  Sign In
                </Link>
              )}
            </div>

            <button
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className="md:hidden rounded-b-2xl overflow-hidden bg-white/95 dark:bg-black/95 border-t border-gray-200 dark:border-gray-800"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation menu"
            style={{ animation: 'slideInUp 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards' }}
          >
            <form onSubmit={handleSubmit} className="px-4 pt-4 pb-3">
              <div className="flex gap-2">
                <label htmlFor="mobile-search" className="sr-only">
                  Search articles
                </label>
                <input
                  id="mobile-search"
                  type="search"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 py-2.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                />
                <button
                  type="submit"
                  className="w-11 h-11 flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </form>

            <div className="flex flex-col gap-1 px-2 pb-4">
              {MAIN_NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-3 font-medium rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'text-teal-600 dark:text-teal-300 bg-teal-100 dark:bg-teal-500/10'
                        : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5'
                    }`}
                    role="menuitem"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="h-px my-2 mx-4 bg-gray-200 dark:bg-gray-800" role="separator" />

              {EXTRA_NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : '_self'}
                  rel={link.external ? 'noopener noreferrer nofollow' : undefined}
                  className="block px-4 py-3 rounded-lg transition-colors text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/70"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}

              <div className="h-px my-2 mx-4 bg-gray-200 dark:bg-gray-800" role="separator" />

              {user ? (
                <Link
                  href="/dashboard"
                  className="block px-4 py-3 text-center font-medium rounded-lg transition-colors bg-teal-600 hover:bg-teal-700 dark:hover:bg-teal-500 text-white"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="block px-4 py-3 text-center font-medium rounded-lg transition-colors bg-teal-600 hover:bg-teal-700 dark:hover:bg-teal-500 text-white"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Sign In
                </Link>
              )}

              <a
                href={APP_DOWNLOAD_URL}
                download
                className="flex items-center justify-center gap-2 px-4 py-3.5 font-semibold rounded-xl transition-all duration-300 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white shadow-lg shadow-teal-500/20 transform hover:-translate-y-0.5 mt-2"
                role="menuitem"
                onClick={closeMenu}
              >
                <Smartphone className="h-5 w-5" />
                Download Android App (v1.0)
              </a>
            </div>
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes slideInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </nav>
  );
}