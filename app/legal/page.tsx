import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  FileText, 
  BookOpen, 
  Handshake, 
  Copyright, 
  Cookie, 
  AlertTriangle,
  RefreshCw,
  Scale,
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Legal Center — All Policies & Disclosures',
  description: 'Complete legal documentation for Riz.Net Official including privacy, terms, editorial standards, and compliance policies.',
};

const LEGAL_PAGES = [
  {
    icon: <Shield className="w-6 h-6 text-blue-600" />,
    title: 'Privacy Policy',
    description: 'How we collect, use, and protect your personal data in compliance with GDPR and CCPA.',
    href: '/legal/privacy',
    badge: 'Essential',
  },
  {
    icon: <FileText className="w-6 h-6 text-slate-700 dark:text-slate-300" />,
    title: 'Terms of Service',
    description: 'Rules and guidelines for using Riz.Net Official services and content.',
    href: '/legal/terms',
    badge: 'Essential',
  },
  {
    icon: <BookOpen className="w-6 h-6 text-indigo-600" />,
    title: 'Editorial Policy',
    description: 'Our standards for content creation, verification, and continuous accuracy updates.',
    href: '/legal/editorial-policy',
    badge: 'Trust',
  },
  {
    icon: <Handshake className="w-6 h-6 text-emerald-600" />,
    title: 'Affiliate Disclosure',
    description: 'Transparency about affiliate partnerships and sponsored content labeling.',
    href: '/legal/affiliate-disclosure',
    badge: 'Transparency',
  },
  {
    icon: <Copyright className="w-6 h-6 text-violet-600" />,
    title: 'DMCA Policy',
    description: 'Copyright protection and takedown procedure for intellectual property rights.',
    href: '/legal/dmca',
    badge: 'Legal',
  },
  {
    icon: <Cookie className="w-6 h-6 text-amber-600" />,
    title: 'Cookie Policy',
    description: 'How we use cookies and tracking technologies for site functionality and analytics.',
    href: '/legal/cookie',
    badge: 'Privacy',
  },
  {
    icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
    title: 'Disclaimer',
    description: 'Limitation of liability and important notices about our technical advice.',
    href: '/legal/disclaimer',
    badge: 'Important',
  },
  {
    icon: <RefreshCw className="w-6 h-6 text-cyan-600" />,
    title: 'Refund Policy',
    description: 'Terms and conditions for refunds, returns, and service guarantees.',
    href: '/legal/refund-policy',
    badge: 'Commerce',
  },
  {
    icon: <Scale className="w-6 h-6 text-purple-600" />,
    title: 'Copyright Notice',
    description: 'Ownership of content, trademarks, and intellectual property rights.',
    href: '/legal/copyright',
    badge: 'Legal',
  },
];

export default function LegalCenterPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      
      <div className="text-center mb-16 space-y-4">
        <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-0 px-4 py-1.5 text-sm font-semibold tracking-wide uppercase">
          Legal Documentation
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-white dark:via-blue-200 dark:to-white bg-clip-text text-transparent pb-2">
          Legal Center
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Complete transparency about our policies, standards, and legal commitments.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {LEGAL_PAGES.map((page) => (
          <Link key={page.href} href={page.href} className="group block">
            <Card className="h-full border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm group-hover:bg-blue-50/80 dark:group-hover:bg-blue-900/20 transition-colors shadow-sm">
                    {page.icon}
                  </div>
                  <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs">
                    {page.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {page.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {page.description}
                </p>
                <div className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 font-medium">
                  <span>Read Policy</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-16 border-0 shadow-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>
        <CardContent className="p-8 md:p-12 relative z-10 text-center space-y-6">
          <Scale className="w-12 h-12 mx-auto text-blue-200" />
          <h2 className="text-3xl font-bold">Questions About Our Policies?</h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
            If you have any questions or concerns about our legal documentation, 
            our legal team is here to help.
          </p>
          <a
            href="mailto:legalriznetofficial@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl backdrop-blur-sm border border-white/30"
          >
            <span>Contact Legal Team</span>
          </a>
        </CardContent>
      </Card>

    </div>
  );
}