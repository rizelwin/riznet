'use client';

import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { Search, Moon, Sun, Menu, X } from 'lucide-react';
import UserMenu from '@/app/login/components/UserMenu';
import { NotificationBell } from '@/components/notifications/NotificationBell';
import { toast } from 'sonner';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme ?? (systemPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');

    let subscription: { unsubscribe: () => void } | null = null;

    try {
      const supabase = getSupabaseBrowserClient();
      const fetchUser = async () => {
        const { data } = await supabase.auth.getUser();
        setUser(data.user ?? null);
      };
      fetchUser();

      const { data } = supabase.auth.onAuthStateChange(
        (_event: AuthChangeEvent, session: Session | null) => {
          setUser(session?.user ?? null);
        }
      );

      subscription = data?.subscription ? { unsubscribe: () => data.subscription.unsubscribe() } : null;
    } catch (error) {
      console.error('Auth setup error:', error);
    }

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user) return;

    const supabase = getSupabaseBrowserClient();

    const channel = supabase
      .channel('navbar-notifications')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'notifications' },
        (payload) => {
          const newNotif = payload.new as any;
          
          toast.success(newNotif.title, {
            description: newNotif.message,
            duration: 5000,
            action: newNotif.link ? {
              label: 'Lihat',
              onClick: () => router.push(newNotif.link),
            } : undefined,
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, router]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  }, [theme]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsMenuOpen(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const mainNavLinks = [
    { href: '/', label: 'Home' },
    { href: '/artikel', label: 'Articles' },
    { href: '/contact', label: 'Contact' },
  ];

  const extraNavLinks = [
    { href: '/downloads', label: 'Software Downloads', badge: 'NEW' },
    { href: '/privacy', label: 'Privacy' },
    { href: '/copyright', label: 'Copyright' },
    { href: '/api-docs', label: 'API Docs', external: true },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      className={`sticky top-0 z-50 ${
        theme === 'dark'
          ? 'bg-black/80 backdrop-blur-xl border-b border-gray-800/60'
          : 'bg-white/80 backdrop-blur-xl border-b border-gray-200/60'
      } transition-all duration-500`}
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
            <span
              className={`font-bold text-lg transition-all duration-300 ${
                theme === 'dark' ? 'text-white group-hover:text-teal-300' : 'text-gray-900 group-hover:text-teal-600'
              }`}
            >
              RizNet
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center justify-center min-w-[60px] ${
                  pathname === link.href
                    ? theme === 'dark'
                      ? 'text-teal-300 bg-teal-500/10'
                      : 'text-teal-600 bg-teal-100'
                    : theme === 'dark'
                    ? 'text-gray-200 hover:text-teal-300 hover:bg-white/5'
                    : 'text-gray-700 hover:text-teal-600 hover:bg-gray-100'
                }`}
                aria-current={pathname === link.href ? 'page' : undefined}
                onClick={closeMenu}
              >
                {link.label}
                {pathname === link.href && (
                  <span
                    className={`absolute -bottom-1 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full ${
                      theme === 'dark' ? 'bg-teal-400' : 'bg-teal-500'
                    }`}
                  />
                )}
              </Link>
            ))}

            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1 min-w-[72px] ${
                  isMoreOpen
                    ? theme === 'dark'
                      ? 'text-teal-300 bg-teal-500/10'
                      : 'text-teal-600 bg-teal-100'
                    : theme === 'dark'
                    ? 'text-gray-200 hover:text-teal-300 hover:bg-white/5'
                    : 'text-gray-700 hover:text-teal-600 hover:bg-gray-100'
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
                  className={`absolute left-0 mt-2 w-48 rounded-xl shadow-xl z-50 overflow-hidden ${
                    theme === 'dark'
                      ? 'bg-gray-900/95 border border-gray-700'
                      : 'bg-white border border-gray-200'
                  } transition-all duration-300 ease-out`}
                  role="menu"
                  style={{ animation: 'fadeInUp 0.3s ease-out' }}
                >
                  <div className="py-1">
                    {extraNavLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        target={item.external ? '_blank' : '_self'}
                        rel={item.external ? 'noopener noreferrer nofollow' : ''}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          theme === 'dark'
                            ? 'text-gray-200 hover:bg-gray-800/70 hover:text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                        role="menuitem"
                        onClick={() => {
                          setIsMoreOpen(false);
                          closeMenu();
                        }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-white hover:bg-white/10'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {theme === 'dark' ? (
                 <Moon className="h-5 w-5" aria-hidden="true"/>
              ) : (
                <Sun className="h-5 w-5" aria-hidden="true"/>
              )}
            </button>

            {user && (
              <NotificationBell user={user} theme={theme} />
            )}

            {user ? (
              <UserMenu />
            ) : (
              <Link
                href="/login"
                className={`hidden sm:block px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 min-w-[80px] flex items-center justify-center ${
                  theme === 'dark'
                    ? 'bg-teal-600 hover:bg-teal-500 text-white'
                    : 'bg-teal-600 hover:bg-teal-700 text-white'
                }`}
                aria-label="Sign in"
                onClick={closeMenu}
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              className={`md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-white hover:bg-white/10'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true"/>
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true"/>
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className={`md:hidden rounded-b-2xl overflow-hidden ${
              theme === 'dark' ? 'bg-black/95 border-t border-gray-800' : 'bg-white/95 border-t border-gray-200'
            }`}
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
                  className={`flex-1 py-2.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                    theme === 'dark'
                      ? 'bg-white/10 text-white placeholder-gray-400'
                      : 'bg-gray-100 text-gray-900 placeholder-gray-500'
                  }`}
                />
                <button
                  type="submit"
                  className="w-11 h-11 flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" aria-hidden="true"/>
                </button>
              </div>
            </form>

            <div className="flex flex-col gap-1 px-2 pb-4">
              {mainNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 font-medium rounded-lg transition-all duration-300 ${
                    pathname === link.href
                      ? theme === 'dark'
                        ? 'text-teal-300 bg-teal-500/10'
                        : 'text-teal-600 bg-teal-100'
                      : theme === 'dark'
                      ? 'text-gray-200 hover:bg-white/5'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  role="menuitem"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}

              <div
                className={`h-px my-2 mx-4 ${
                  theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'
                }`}
                role="separator"
              />

              {extraNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : '_self'}
                  rel={link.external ? 'noopener noreferrer nofollow' : ''}
                  className={`block px-4 py-3 rounded-lg transition-colors ${
                    theme === 'dark'
                      ? 'text-gray-300 hover:bg-gray-800/70 hover:text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  role="menuitem"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}

              <div
                className={`h-px my-2 mx-4 ${
                  theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'
                }`}
                role="separator"
              />

              {user ? (
                <Link
                  href="/dashboard"
                  className={`block px-4 py-3 text-center font-medium rounded-lg transition-colors ${
                    theme === 'dark'
                      ? 'bg-teal-600 hover:bg-teal-500 text-white'
                      : 'bg-teal-600 hover:bg-teal-700 text-white'
                  }`}
                  role="menuitem"
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  className={`block px-4 py-3 text-center font-medium rounded-lg transition-colors ${
                    theme === 'dark'
                      ? 'bg-teal-600 hover:bg-teal-500 text-white'
                      : 'bg-teal-600 hover:bg-teal-700 text-white'
                  }`}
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

      <style jsx global>{`
        @keyframes slideInUp {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </nav>
  );
}