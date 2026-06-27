'use client';

import Link from 'next/link';

const BASE_URL = 'https://riznetofficial.com/';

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
      <rect
        x="0.5"
        y="0.5"
        width="27"
        height="15"
        rx="7.5"
        fill="#2563eb"
        stroke="#1d4ed8"
        strokeWidth="1"
      />
      <circle cx="7" cy="8" r="5.5" fill="white"/>
      <circle cx="21" cy="8" r="5.5" fill="#3b82f6"/>
      <path
        d="M4.5 8L6.5 10L9.5 6"
        stroke="#2563eb"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 6L23 10M23 6L19 10"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <footer className="footer-main bg-[#0f172a] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          <div className="footer-column">
            <h3 className="text-lg font-bold text-white mb-5 pb-2 border-b border-gray-700 inline-block">
              Our Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Phone & Laptop Repair
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  AI-Powered Support
                </Link>
              </li>
              <li>
                <Link href="/services#diagnostic" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Free Diagnostic
                </Link>
              </li>
                <Link href="/tracking" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Track Service
                </Link>
              <li>
                <Link href="/why-choose-riznet" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Why Choose Riz Net
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-lg font-bold text-white mb-5 pb-2 border-b border-gray-700 inline-block">
              Articles & Help
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/artikel" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Tech Articles
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/testimoni" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Customer Testimonials
                </Link>
                </li>
                <Link href="/blog" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Latest Updates
                </Link>
              <li>
                <Link href="/update-news" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Tech Tips & News
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Find a Solution
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-lg font-bold text-white mb-5 pb-2 border-b border-gray-700 inline-block">
              Legal & Security
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/cookie" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Copyright
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-lg font-bold text-white mb-5 pb-2 border-b border-gray-700 inline-block">
              Contact & Social
            </h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/subscribe" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Subsrcibe Me
                </Link>
              </li>
              <li>
              </li>
                <Link href="/follow" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  Follow Me For More
                </Link>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm">
                  About Riz.Net
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8">
          <div className="flex flex-wrap items-center gap-1 mb-6 text-sm">
            <Link href="/terms" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
              Terms
            </Link>
            <span className="text-gray-600 mx-2"></span>
            <Link href="/privacy" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
              Privacy
            </Link>
            <span className="text-gray-600 mx-2"></span>
            <Link href="/security" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
              Security
            </Link>
            <span className="text-gray-600 mx-2"></span>
            <button 
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('open-cookie-preferences'));
                }
              }}
              className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 inline-flex items-center gap-1 cursor-pointer bg-transparent border-none p-0"
            >
              <PrivacyToggleIcon/>
              Your Privacy Choices
            </button>
          </div>
          <div className="text-center">
            <p className="copyright text-gray-400 text-sm mb-2">
              <Link 
                href="/copyright" 
                className="inline-flex items-center gap-1 hover:text-cyan-400 transition-colors"
              >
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
            <p className="text-gray-500 text-sm mb-3">
              Jl. Melati No.10, Central Jakarta
            </p>
            <p className="text-xs text-gray-600 italic">
              <Link 
                href="/copyright" 
                className="hover:text-cyan-400 transition-colors underline decoration-dotted underline-offset-2"
              >
                View Full Copyright Declaration →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}