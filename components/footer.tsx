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
      className="inline-block mr-1.5"
    >
      <rect x="0.5" y="0.5" width="27" height="15" rx="7.5" fill="#2563eb" stroke="#1d4ed8" strokeWidth="1" />
      <circle cx="7" cy="8" r="5.5" fill="white"/>
      <circle cx="21" cy="8" r="5.5" fill="#3b82f6"/>
      <path d="M4.5 8L6.5 10L9.5 6" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 6L23 10M23 6L19 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <footer className="footer-main bg-[#0f172a] border-t border-gray-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          <div className="footer-column">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">
              Services & Repair
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/services" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>All Repair Services</Link></li>
              <li><Link href="/docs/services/smartphone" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Smartphone Repair</Link></li>
              <li><Link href="/docs/services/laptop" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Laptop & PC Repair</Link></li>
              <li><Link href="/docs/services/data-recovery" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Data Recovery</Link></li>
              <li><Link href="/tracking" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Track Service</Link></li>
              <li><Link href="/garansi" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Garansi (ID)</Link></li>
              <li><Link href="/pricing" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Pricing Plans</Link></li>
              <li><Link href="/press" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Press</Link></li>
              <li><Link href="/features" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Features</Link></li>
              <li><Link href="/llms.txt" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>AI Context</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">
              Shop & Orders
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/shop" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>All Products</Link></li>
              <li><Link href="/shop/search" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Search Products</Link></li>
              <li><Link href="/shop/wishlist" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>My Wishlist</Link></li>
              <li><Link href="/cart" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Shopping Cart</Link></li>
              <li><Link href="/checkout" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Checkout</Link></li>
              <li><Link href="/orders" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>My Orders</Link></li>
              <li><Link href="/billing" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Billing & Invoices</Link></li>
              <li><Link href="/billing/subscription" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Subscriptions</Link></li>
              <li><Link href="/billing/payment-method" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Payment Methods</Link></li>
              <li><Link href="/affiliate" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Affiliate Program</Link></li>         
              <li><Link href="/billing/transactions" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Transaction History</Link></li>

            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">
              Learn & Support
            </h3>
            <ul className="space-y-3.5">
             <li><Link href="/artikel" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Tech Articles</Link></li>
              <li><Link href="/artikel" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Tech Articles</Link></li>
              <li><Link href="/sitemap" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Sitemap</Link></li>
              <li><Link href="/tutorials" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Tutorials & Guides</Link></li>
              <li><Link href="/troubleshooting" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Troubleshooting</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Latest Updates</Link></li>
              <li><Link href="/update-news" className="text-gray-400 hover:text-cyan-400 transition-all duration-30<Paste> text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-50₀/₀ group-hover:bg-cyan-4₀ transition-all duration-3₀₀"></span>Tech Tips & News</Link></li>
              <li><Link href="/reviews" className="text-gray-4₀ hover:text-cyan-4₀ transition-all duration-3₀₀ text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-5₀/₀ group-hover:bg-cyan-4₀ transition-all duration-3₀₀"></span>Customer Reviews</Link></li>
              <li><Link href="/testimoni" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Testimonials</Link></li>            
              <li><Link href="/support" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Support Center</Link></li>
              <li><Link href="/status" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>System Status</Link></li>
              <li><Link href="/help" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>AI-Powered Support</Link></li>
              <li><Link href="/community" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Community</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">
              Developer & Docs
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/docs" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Documentation Hub</Link></li>
              <li><Link href="/docs/quick-start" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Quick Start Guide</Link></li>
              <li><Link href="/docs/booking" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Booking Guide</Link></li>
              <li><Link href="/docs/api" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>API Overview</Link></li>
              <li><Link href="/docs/api/auth" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Authentication</Link></li>
              <li><Link href="/docs/api/endpoints" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>API Endpoints</Link></li>
              <li><Link href="/docs/support" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>24/7 Support Docs</Link></li>
              <li><Link href="/docs/troubleshooting" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Troubleshooting Guide</Link></li>
              <li><Link href="/integration" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Integration</Link></li>
              <li><Link href="/llms.txt" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>LLMs Context</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 pb-2 border-b border-gray-800">
              Company & Legal
            </h3>
            <ul className="space-y-3.5">
              <li><Link href="/about" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>About Riz.Net</Link></li>
              <li><Link href="/why-choose-riznet" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Why Choose Riz.Net</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Contact Us</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Careers</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>FAQ</Link></li>
              <li><Link href="/subscribe" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Subscribe</Link></li>
              <li><Link href="/follow" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Follow Us</Link></li>
              <li><Link href="/legal/accessibility" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Accessibility Policy</Link></li>

              <li><Link href="/legal/privacy" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Terms of Service</Link></li>
              <li><Link href="/legal/editorial-policy" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Editorial Policy</Link></li>
              <li><Link href="/legal/affiliate-disclosure" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Affiliate Disclosure</Link></li>
              <li><Link href="/legal/dmca" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>DMCA Policy</Link></li>
              <li><Link href="/legal/refund-policy" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Refund Policy</Link></li>
              <li><Link href="/legal/cookie" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Cookie Policy</Link></li>
              <li><Link href="/legal/disclaimer" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Disclaimer</Link></li>
              <li><Link href="/legal/copyright" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-sm flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-cyan-500/0 group-hover:bg-cyan-400 transition-all duration-300"></span>Copyright Notice</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-8 text-sm">
            <Link href="/legal/terms" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">Terms</Link>
            <Link href="/legal/privacy" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">Privacy</Link>
            <Link href="/legal/security" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">Security</Link>
            <button 
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
                }
              }}
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-none p-0"
            >
              <PrivacyToggleIcon/>
              Your Privacy Choices
            </button>
          </div>

          <div className="text-center space-y-3">
            <p className="copyright text-gray-400 text-sm">
              <Link href="/legal/copyright" className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition-colors duration-300">
                <span>©</span>
                <span>
                  {currentYear}{' '}
                  <span className="text-cyan-400 font-semibold">
                    Riz.Net Official
                  </span>
                </span>
              </Link>
              <span className="text-gray-500"> — Professional Phone & Laptop Repair</span>.
            </p>
            <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
              <Globe className="w-4 h-4 text-cyan-500/70" />
              Jl. Melati No.10, Central Jakarta, Indonesia
            </p>
            
            <p className="text-xs text-gray-600 italic pt-2">
              <Link href="/legal/copyright" className="hover:text-cyan-400 transition-colors duration-300 underline decoration-dotted underline-offset-2">
                View Full Copyright Declaration →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}