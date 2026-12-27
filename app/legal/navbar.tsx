'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Shield } from 'lucide-react';

export function LegalNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/artikel', label: 'Articles' },
    { href: '/services', label: 'Services' },
    { href: '/legal/contact', label: 'Contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#eff3f4] dark:border-[#2f3336] bg-white/80 dark:bg-black/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <Link 
            href="/" 
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-lg group-hover:scale-105 transition-transform">
              RN
            </div>
            <span className="font-bold text-[#0f1419] dark:text-[#e7e9ea] text-lg hidden sm:block">
              RizNet Official
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  className="px-4 py-2 rounded-full text-sm font-medium text-[#536471] dark:text-[#71767b] hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] hover:text-[#0f1419] dark:hover:text-[#e7e9ea] transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="ml-4">
              <Link 
                href="/login" 
                className="px-5 py-2 rounded-full bg-[#0f1419] dark:bg-[#e7e9ea] text-white dark:text-black text-sm font-bold hover:opacity-90 transition-opacity"
              >
                Sign In
              </Link>
            </li>
          </ul>

          <button 
            className="md:hidden p-2 rounded-full hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] text-[#0f1419] dark:text-[#e7e9ea] transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#eff3f4] dark:border-[#2f3336] bg-white dark:bg-black animate-in slide-in-from-top-2 duration-200">
          <ul className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link 
                  href={link.href} 
                  className="block px-4 py-3 rounded-xl text-base font-medium text-[#0f1419] dark:text-[#e7e9ea] hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 mt-2 border-t border-[#eff3f4] dark:border-[#2f3336]">
              <Link 
                href="/login" 
                className="block w-full text-center px-4 py-3 rounded-xl bg-[#0f1419] dark:bg-[#e7e9ea] text-white dark:text-black font-bold hover:opacity-90 transition-opacity"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}