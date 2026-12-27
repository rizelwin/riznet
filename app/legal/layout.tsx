import { Metadata } from 'next';
import Link from 'next/link';
import './legal.css';
import { ArrowLeft, Scale, Shield } from 'lucide-react';

import { LegalFooter } from './footer'; 
import { LegalNavbar } from './navbar';

export const metadata: Metadata = {
  title: {
    template: '%s | Legal — Riz.Net Official',
    default: 'Legal Center — Riz.Net Official',
  },
  description: 'Official legal documents, policies, and contact information for Riz.Net Official.',
};

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-[#0f1419] dark:text-[#e7e9ea] font-sans selection:bg-blue-500/30">
      
      <LegalNavbar />

      <div className="border-b border-[#eff3f4] dark:border-[#2f3336] bg-white dark:bg-black sticky top-16 z-40 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0f1419] dark:text-[#e7e9ea]">
            <Scale className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Legal Center</span>
          </div>
        </div>
      </div>

      <main className="flex-1 w-full">
        {children}
      </main>

      <LegalFooter />

    </div>
  );
}