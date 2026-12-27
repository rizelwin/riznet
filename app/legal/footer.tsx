'use client';

import Link from 'next/link';
import { LEGAL_CONFIG } from '@/lib/legal-config';
import { Shield, Mail, Scale, Phone, MapPin } from 'lucide-react';

export function LegalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="legal-footer border-t border-[#eff3f4] dark:border-[#2f3336] bg-white dark:bg-black mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="legal-footer-section">
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-[#536471] dark:text-[#71767b]">
              <li><Link href="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-blue-500 transition-colors">Careers</Link></li>
              <li><Link href="/press" className="hover:text-blue-500 transition-colors">Press</Link></li>
              <li><Link href="/legal/contact" className="hover:text-blue-500 transition-colors font-medium">Contact Us</Link></li>
            </ul>
          </div>

          <div className="legal-footer-section">
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-4">Products</h4>
            <ul className="space-y-2 text-sm text-[#536471] dark:text-[#71767b]">
              <li><Link href="/services" className="hover:text-blue-500 transition-colors">Services</Link></li>
              <li><Link href="/shop" className="hover:text-blue-500 transition-colors">Shop</Link></li>
              <li><Link href="/docs/api" className="hover:text-blue-500 transition-colors">API Docs</Link></li>
              <li><Link href="/pricing" className="hover:text-blue-500 transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div className="legal-footer-section">
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-[#536471] dark:text-[#71767b]">
              <li><Link href="/help" className="hover:text-blue-500 transition-colors">Help Center</Link></li>
              <li><Link href="/faq" className="hover:text-blue-500 transition-colors">FAQ</Link></li>
              <li><Link href="/status" className="hover:text-blue-500 transition-colors">System Status</Link></li>
              <li><Link href="/community" className="hover:text-blue-500 transition-colors">Community</Link></li>
            </ul>
          </div>

          <div className="legal-footer-section">
            <h4 className="font-bold text-[#0f1419] dark:text-[#e7e9ea] mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-[#536471] dark:text-[#71767b]">
              <li><Link href="/legal" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">All Policies</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-blue-500 transition-colors">Terms of Service</Link></li>
              <li><Link href="/legal/dmca" className="hover:text-blue-500 transition-colors">DMCA Policy</Link></li>
              <li><Link href="/legal/refund-policy" className="hover:text-blue-500 transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#eff3f4] dark:border-[#2f3336] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          
          <div className="legal-footer-brand max-w-md">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="font-bold text-lg text-[#0f1419] dark:text-[#e7e9ea]">{LEGAL_CONFIG.entity.name}</span>
            </div>
            <p className="text-sm text-[#536471] dark:text-[#71767b] mb-2">
              © 2021–{currentYear} <strong>{LEGAL_CONFIG.entity.name}</strong>. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-xs text-[#536471] dark:text-[#71767b]">
              <MapPin className="w-3 h-3" />
              <span>{LEGAL_CONFIG.entity.address || 'Jl. Melati No.10, Central Jakarta'}</span>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-2 text-xs text-[#536471] dark:text-[#71767b] bg-slate-100 dark:bg-white/5 px-3 py-1 rounded-full">
              <Scale className="w-3 h-3" />
              <span>GDPR • CCPA • DMCA Compliant</span>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 text-sm">
              <a
                href="mailto:legalriznet@gmail.com"
                className="flex items-center gap-2 text-[#536471] dark:text-[#71767b] hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>legalriznet@gmail.com</span>
              </a>
              
              <Link 
                href="/legal/contact"
                className="flex items-center gap-2 text-[#536471] dark:text-[#71767b] hover:text-green-600 dark:hover:text-green-400 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Support</span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}