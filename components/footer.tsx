'use client';

import Link from 'next/link';
import { ShieldCheck, Globe, Zap, Award } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const PrivacyToggleIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="16"
      viewBox="0 0 28 16"
      fill="none"
      className="inline-block mr-1.5 shrink-0 align-middle"
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="27" height="15" rx="7.5" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1" />
      <circle cx="7" cy="8" r="5.5" fill="white" />
      <circle cx="21" cy="8" r="5.5" fill="#3b82f6" />
      <path d="M4.5 8L6.5 10L9.5 6" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 6L23 10M23 6L19 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <footer className="footer-main bg-slate-50 dark:bg-[#0b1120] border-t border-slate-200 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          <div className="footer-column">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
              Services & Repair
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/services" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>All Repair Services</Link></li>
              <li><Link href="/docs/services/smartphone" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Smartphone Repair</Link></li>
              <li><Link href="/docs/services/laptop" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Laptop & PC Repair</Link></li>
              <li><Link href="/docs/services/data-recovery" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Data Recovery</Link></li>
              <li><Link href="/docs/services/motherboard" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Microsoldering & IC</Link></li>
              <li><Link href="/tracking" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Track Service</Link></li>
              <li><Link href="/garansi" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Garansi Resmi (ID)</Link></li>
              <li><Link href="/pricing" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Pricing Plans</Link></li>
              <li><Link href="/press" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Press Release</Link></li>
              <li><Link href="/features" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Diagnostic Features</Link></li>
              <li><Link href="/llms.txt" target="_blank" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>AI Context (llms.txt)</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
              Shop & Orders
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/shop" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>All Products</Link></li>
              <li><Link href="/shop/search" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Search Products</Link></li>
              <li><Link href="/shop/wishlist" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>My Wishlist</Link></li>
              <li><Link href="/cart" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Shopping Cart</Link></li>
              <li><Link href="/checkout" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Checkout</Link></li>
              <li><Link href="/checkout/payment" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Payment Methods</Link></li>
              <li><Link href="/orders" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>My Orders</Link></li>
              <li><Link href="/billing/invoices" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Billing & Invoices</Link></li>
              <li><Link href="/billing/subscription" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Subscriptions</Link></li>
              <li><Link href="/affiliate" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Affiliate Program</Link></li>
              <li><Link href="/billing/transactions" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Transaction History</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
              Learn & Support
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/artikel" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Tech Articles</Link></li>
              <li><Link href="/site-map" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Sitemap</Link></li>
              <li><Link href="/portfolio" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Portfolio</Link></li>
              <li><Link href="/tutorials" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Tutorials & Guides</Link></li>
              <li><Link href="/troubleshooting" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Troubleshooting</Link></li>
              <li><Link href="/blog" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Latest Updates</Link></li>
              <li><Link href="/jasa-website-murah-cepat-amanah" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Web Development</Link></li>
              <li><Link href="/update-news" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Tech Tips & News</Link></li>
              <li><Link href="/reviews" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Customer Reviews</Link></li>
              <li><Link href="/testimoni" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Testimonials</Link></li>
              <li><Link href="/support" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Support Center</Link></li>
              <li><Link href="/status" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>System Status</Link></li>
              <li><Link href="/help" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>AI-Powered Support</Link></li>
              <li><Link href="/spesifikasi-hp" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Speek Hp</Link></li>
              <li><Link href="/community" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Community</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
              Developer & Docs
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/docs" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Documentation Hub</Link></li>
              <li><Link href="/docs/quick-start" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Quick Start Guide</Link></li>
              <li><Link href="/docs/booking" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Booking Guide</Link></li>
              <li><Link href="/docs/api" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>API Overview</Link></li>
              <li><Link href="/docs/api/auth" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Authentication</Link></li>
              <li><Link href="/docs/api/endpoints" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>API Endpoints</Link></li>
              <li><Link href="/account/api" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>API Keys Management</Link></li>
              <li><Link href="/docs/support" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>24/7 Support Docs</Link></li>
              <li><Link href="/docs/troubleshooting" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Troubleshooting Guide</Link></li>
              <li><Link href="/integration" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Integration</Link></li>
              <li><Link href="/world-news" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>World News</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6 pb-2 border-b border-slate-200 dark:border-slate-800">
              Company & Legal
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/about" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>About Riz.Net</Link></li>
              <li><Link href="/why-choose-riznet" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Why Choose Riz.Net</Link></li>
              <li><Link href="/contact" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Contact Us</Link></li>
              <li><Link href="/careers" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Careers</Link></li>
              <li><Link href="/faq" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>FAQ</Link></li>
              <li><Link href="/subscribe" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Subscribe</Link></li>
              <li><Link href="/follow" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Follow Us</Link></li>
              <li><Link href="/legal/security" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Security Architecture</Link></li>
              <li><Link href="/legal/accessibility" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Accessibility Policy</Link></li>
              <li><Link href="/legal/privacy" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Terms of Service</Link></li>
              <li><Link href="/legal/editorial-policy" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Editorial Policy</Link></li>
              <li><Link href="/legal/affiliate-disclosure" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Affiliate Disclosure</Link></li>
              <li><Link href="/legal/dmca" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>DMCA Policy</Link></li>
              <li><Link href="/legal/refund-policy" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Refund Policy</Link></li>
              <li><Link href="/legal/cookie" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Cookie Policy</Link></li>
              <li><Link href="/legal/disclaimer" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Disclaimer</Link></li>
              <li><Link href="/legal/copyright" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500 transition-all duration-300"></span>Copyright Notice</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-8 text-sm">
            <Link href="/legal/terms" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300">Terms</Link>
            <Link href="/legal/privacy" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300">Privacy</Link>
            <Link href="/legal/security" className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300">Security</Link>
            <button 
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
                }
              }}
              className="text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-none p-0"
            >
              <PrivacyToggleIcon/>
              Your Privacy Choices
            </button>
          </div>

          <div className="text-center space-y-3">
            <p className="copyright text-slate-700 dark:text-slate-400 text-sm">
              <Link href="/legal/copyright" className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300">
                <span>©</span>
                <span>
                  {currentYear}{' '}
                  <span className="text-cyan-600 dark:text-cyan-400 font-semibold">
                    Riz.Net Official
                  </span>
                </span>
              </Link>
              <span className="text-slate-500 dark:text-slate-500"> — Professional Phone & Laptop Repair</span>.
            </p>
            <p className="text-slate-500 dark:text-slate-500 text-sm flex items-center justify-center gap-2">
              <Globe className="w-4 h-4 text-cyan-600/80 dark:text-cyan-400/80" />
              Jl. Melati No.10, Central Jakarta, Indonesia
            </p>
            
            <p className="text-xs text-slate-500 dark:text-slate-600 italic pt-2">
              <Link href="/legal/copyright" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors duration-300 underline decoration-dotted underline-offset-2">
                View Full Copyright Declaration →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
