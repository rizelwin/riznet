// components/header.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { useRouter, usePathname } from "next/navigation";
import { LogOut, UserIcon, Menu, X, Loader2, Shield } from "lucide-react";
import { toast } from "sonner";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkUser = async () => {
      try {
        const supabase = createClient();
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (!mounted) return;
        
        if (error) {
          console.error("Session check error:", error);
          setUser(null);
        } else {
          setUser(session?.user || null);
        }
        
        setLoading(false);
      } catch (error) {
        if (!mounted) return;
        console.error("User check error:", error);
        setUser(null);
        setLoading(false);
      }
    };

    checkUser();

    const supabase = createClient();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      
      console.log("Auth state changed:", event);
      setUser(session?.user || null);
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      
      console.log("✅ Logout successful");
      toast.success("Logged out successfully", {
        description: "Sampai jumpa lagi!",
      });
      
      setUser(null);
      setIsMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch (error: any) {
      console.error("❌ Logout error:", error);
      toast.error("Logout failed", {
        description: error.message || "Please try again",
      });
    }
  };

  const isAdmin = user?.email === 'rizelwinhaner@gmail.com' || 
                  user?.user_metadata?.role === 'admin';

  const userName = user?.user_metadata?.full_name || 
                   user?.user_metadata?.name || 
                   user?.email?.split('@')[0] || 
                   'User';

  const mainNavLinks = [
    { href: "/", label: "Beranda" },
    { href: "/services", label: "Layanan" },
    { href: "/artikel", label: "Artikel" },
    { href: "/testimoni", label: "Testimoni" },
    { href: "/reviews", label: "Ulasan" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Kontak" },
  ];

  const extraNavLinks = [
    { href: "/about", label: "Tentang" },
    { href: "/garansi", label: "Garansi" },
    { href: "/privacy", label: "Privasi" },
    { href: "/terms", label: "Syarat" },
    { href: "/disclaimer", label: "Disclaimer" },
    { href: "/cookie", label: "Cookie" },
    { href: "/sitemap.xml", label: "Sitemap" },
  ];

  return (
    <header className="header-main">
      <div className="container mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-sm sm:rounded-md flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-[10px] sm:text-sm">RN</span>
            </div>
            <span className="font-bold text-base sm:text-lg text-white group-hover:text-blue-200 transition-colors">
              RizNet
            </span>
          </Link>

          <nav className="hidden md:flex nav-links gap-1">
            {mainNavLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}

            <div className="relative group">
              <button className="nav-link flex items-center gap-1">
                Lainnya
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
                  className="ml-0.5"
                >
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>
              <div className="absolute left-0 mt-1 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  {extraNavLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2 text-sm text-gray-200 hover:bg-gray-800 hover:text-white"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
            ) : user ? (
              <>
                <Link href="/dashboard" className="hidden md:block">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10 gap-1.5"
                  >
                    <UserIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">
                      {userName.split(" ")[0]}
                    </span>
                    {isAdmin && (
                      <Shield className="h-3 w-3 text-emerald-400 ml-1" />
                    )}
                  </Button>
                </Link>
                
                {isAdmin && (
                  <Link href="/admin/dashboard" className="hidden md:block">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-emerald-400 hover:bg-emerald-500/10 gap-1.5"
                    >
                      <Shield className="h-4 w-4" />
                      <span className="hidden sm:inline">Admin</span>
                    </Button>
                  </Link>
                )}
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-white hover:bg-red-500/15 gap-1.5"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Keluar</span>
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/10"
                  >
                    Masuk
                  </Button>
                </Link>
                <Link href="/signup"> {/* ✅ Fix: /register → /signup */}
                  <Button
                    size="sm"
                    className="bg-white text-gray-900 hover:bg-gray-100 font-medium"
                  >
                    Daftar
                  </Button>
                </Link>
              </>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white hover:bg-white/10 
                         w-12 h-12 min-w-[48px] min-h-[48px] 
                         flex items-center justify-center
                         p-0"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 mt-2">
            <div className="flex flex-col gap-1">
              {mainNavLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link block px-4 py-2.5 rounded-lg font-medium ${
                    pathname === item.href
                      ? "text-emerald-400 bg-emerald-500/10"
                      : "text-white"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              <div className="h-px bg-white/10 my-2" />

              {extraNavLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="nav-link block px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {loading ? (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
                </div>
              ) : user ? (
                <>
                  <div className="h-px bg-white/10 my-2" />
                  
                  <div className="px-4 py-2 text-sm text-gray-400">
                    <p className="font-medium text-white">{user.email}</p>
                    {isAdmin && (
                      <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                        <Shield className="h-3 w-3" />
                        Admin Access
                      </p>
                    )}
                  </div>
                  
                  <Link
                    href="/dashboard"
                    className="nav-link block px-4 py-2.5 rounded-lg font-medium text-white"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <UserIcon className="inline h-4 w-4 mr-2" />
                    Dashboard
                  </Link>
                  
                  {isAdmin && (
                    <Link
                      href="/admin/dashboard"
                      className="nav-link block px-4 py-2.5 rounded-lg font-medium text-emerald-400"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Shield className="inline h-4 w-4 mr-2" />
                      Admin Panel
                    </Link>
                  )}
                  
                  <button
                    onClick={handleLogout}
                    className="w-full text-left nav-link block px-4 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 font-medium"
                  >
                    <LogOut className="inline h-4 w-4 mr-2" />
                    Keluar
                  </button>
                </>
              ) : (
                <>
                  <div className="h-px bg-white/10 my-2" />
                  <Link
                    href="/login"
                    className="nav-link block px-4 py-2.5 rounded-lg font-medium text-white"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/signup"
                    className="nav-link block px-4 py-2.5 rounded-lg bg-white text-gray-900 font-bold text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}