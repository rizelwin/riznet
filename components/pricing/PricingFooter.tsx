'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export function PricingFooter() {
  return (
    <footer className="border-t border-zinc-800/60 bg-zinc-950 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-bold text-[#00d4aa] mb-4">Riz.Net Official</h3>
            <p className="text-sm text-zinc-400 mb-2">Professional Phone & Laptop Repair.</p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Jl. Melati No.10, Central Jakarta<br />
              +62 822-5766-0240<br />
              24/7 Support Available
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Product</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/features" className="hover:text-white">Features</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/integrations" className="hover:text-white">Integrations</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/api-docs" className="hover:text-white">Documentation</Link></li>
              <li><Link href="/support" className="hover:text-white">Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Legal</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><Link href="/legal/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/legal/cookies" className="hover:text-white">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-800/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">© 2026 Riz.Net Official. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="https://facebook.com" target="_blank" className="text-zinc-400 hover:text-white">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="https://twitter.com/rizelwinhaner" target="_blank" className="text-zinc-400 hover:text-white">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="https://instagram.com" target="_blank" className="text-zinc-400 hover:text-white">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="https://youtube.com" target="_blank" className="text-zinc-400 hover:text-white">
              <Youtube className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}