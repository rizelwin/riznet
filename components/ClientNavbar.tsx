"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Sun, Moon, Menu, X } from "lucide-react";

export function ClientNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);


  useEffect(() => {
    const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const savedTheme = localStorage.getItem("theme");
    const dark = savedTheme === "dark" || (savedTheme === null && isSystemDark);
    setIsDark(dark);
    if (dark) document.documentElement.classList.add("dark");
  }, []);

  const toggleTheme = useCallback(() => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--color-background)] shadow-md border-b border-[var(--color-border)]"
          : "bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]/50"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2" onClick={closeMenu}>
            <img src="/logo.png" alt="Riz.Net" className="h-8 w-8 rounded-full"/>
            <span className="text-xl font-bold text-[var(--color-primary)]">RizNet</span>
          </Link>


          <div className="hidden md:flex items-center space-x-6">
            {[
              { href: "/", label: "Beranda" },
              { href: "/layanan", label: "Layanan" },
              { href: "/artikel", label: "Artikel" },
              { href: "/testimoni", label: "Testimoni" },
              { href: "/ulasan", label: "Ulasan" },
              { href: "/faq", label: "FAQ" },
              { href: "/kontak", label: "Kontak" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[var(--color-foreground)] hover:text-[var(--color-primary)] font-medium transition-colors"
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
                {[
                  { href: "/about", label: "Tentang Kami" },
                  { href: "/privacy", label: "Privasi" },
                  { href: "/terms", label: "Syarat & Ketentuan" },
                ].map((item) => (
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
              {isDark ? <Moon size={20} /> : <Sun size={20} />}
            </button>


            <button
              onClick={() => setIsOpen(!isOpen)}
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
              {[
                { href: "/", label: "Beranda" },
                { href: "/layanan", label: "Layanan" },
                { href: "/artikel", label: "Artikel" },
                { href: "/testimoni", label: "Testimoni" },
                { href: "/ulasan", label: "Ulasan" },
                { href: "/faq", label: "FAQ" },
                { href: "/kontak", label: "Kontak" },
              ].map((item) => (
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

              {[
                { href: "/about", label: "Tentang Kami" },
                { href: "/privacy", label: "Privasi" },
                { href: "/terms", label: "Syarat & Ketentuan" },
              ].map((item) => (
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
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}