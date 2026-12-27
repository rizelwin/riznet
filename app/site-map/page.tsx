import { Metadata } from 'next';
import Link from 'next/link';
import {
  Home,
  ShoppingBag,
  Wrench,
  BookOpen,
  User,
  Scale,
  Users,
  Folder,
  Newspaper,
  Briefcase,
  HelpCircle,
  ArrowUpRight,
  Search,
  FileText,
  Map,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SitemapClient } from './SitemapClient';

export const metadata: Metadata = {
  title: 'Sitemap | Riz.Net Official',
  description:
    'Complete sitemap of Riz.Net Official. Find all pages, products, services, documentation, and resources in one place.',
  robots: {
    index: true,
    follow: true,
  },
};

export type IconName = 
  | 'home' 
  | 'shoppingBag' 
  | 'wrench' 
  | 'bookOpen' 
  | 'user' 
  | 'scale' 
  | 'users' 
  | 'folder' 
  | 'newspaper' 
  | 'briefcase' 
  | 'helpCircle' 
  | 'map';

const sitemapData = [
  {
    id: 'main',
    title: 'Main',
    description: 'Core pages and navigation',
    icon: 'home' as IconName,
    color: 'from-blue-500/20 to-blue-500/5',
    iconColor: 'text-blue-500',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About Us' },
      { href: '/blog', label: 'Blog' },
      { href: '/artikel', label: 'Articles (ID)' },
      { href: '/features', label: 'Features' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/demo', label: 'Product Demos' },
      { href: '/demo/ecommerce-pro', label: 'Demo: E-commerce Pro' },
      { href: '/demo/personal-site', label: 'Demo: Personal Site' },
      { href: '/demo/saas-platform', label: 'Demo: SaaS Platform' },
    ],
  },
  {
    id: 'shop',
    title: 'Shop & Products',
    description: 'Browse our product catalog',
    icon: 'shoppingBag' as IconName,
    color: 'from-emerald-500/20 to-emerald-500/5',
    iconColor: 'text-emerald-500',
    links: [
      { href: '/shop', label: 'All Products' },
      { href: '/shop/search', label: 'Product Search' },
      { href: '/shop/wishlist', label: 'Wishlist' },
      { href: '/cart', label: 'Shopping Cart' },
      { href: '/checkout', label: 'Checkout' },
      { href: '/orders', label: 'Order History' },
      { href: '/tracking', label: 'Order Tracking' },
    ],
  },
  {
    id: 'services',
    title: 'Services',
    description: 'Professional tech services',
    icon: 'wrench' as IconName,
    color: 'from-orange-500/20 to-orange-500/5',
    iconColor: 'text-orange-500',
    links: [
      { href: '/services', label: 'All Services' },
      { href: '/docs/services', label: 'Service Overview' },
      { href: '/docs/services/laptop', label: 'Laptop Repair' },
      { href: '/docs/services/smartphone', label: 'Smartphone Repair' },
      { href: '/docs/services/data-recovery', label: 'Data Recovery' },
      { href: '/garansi', label: 'Warranty Information' },
      { href: '/docs/warranty', label: 'Warranty Details' },
    ],
  },
  {
    id: 'docs',
    title: 'Documentation',
    description: 'Guides, tutorials & API docs',
    icon: 'bookOpen' as IconName,
    color: 'from-violet-500/20 to-violet-500/5',
    iconColor: 'text-violet-500',
    links: [
      { href: '/docs', label: 'Documentation Hub' },
      { href: '/docs/quick-start', label: 'Quick Start Guide' },
      { href: '/docs/api', label: 'API Reference' },
      { href: '/docs/api/auth', label: 'Authentication API' },
      { href: '/docs/api/endpoints', label: 'API Endpoints' },
      { href: '/docs/booking', label: 'Booking System' },
      { href: '/docs/support', label: 'Support Docs' },
      { href: '/docs/troubleshooting', label: 'Troubleshooting' },
      { href: '/tutorials', label: 'All Tutorials' },
    ],
  },
  {
    id: 'account',
    title: 'Account',
    description: 'Manage your account settings',
    icon: 'user' as IconName,
    color: 'from-pink-500/20 to-pink-500/5',
    iconColor: 'text-pink-500',
    links: [
      { href: '/login', label: 'Sign In' },
      { href: '/signup', label: 'Create Account' },
      { href: '/account', label: 'Account Dashboard' },
      { href: '/account/profile', label: 'Profile Settings' },
      { href: '/account/security', label: 'Security' },
      { href: '/account/privacy', label: 'Privacy Settings' },
      { href: '/account/billing', label: 'Billing' },
      { href: '/account/subscriptions', label: 'Subscriptions' },
      { href: '/account/notifications', label: 'Notifications' },
      { href: '/account/api', label: 'API Keys' },
    ],
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Admin & workspace tools',
    icon: 'briefcase' as IconName,
    color: 'from-cyan-500/20 to-cyan-500/5',
    iconColor: 'text-cyan-500',
    links: [
      { href: '/dashboard', label: 'Dashboard Home' },
      { href: '/dashboard/orders', label: 'Orders Management' },
      { href: '/dashboard/billing', label: 'Billing Overview' },
      { href: '/dashboard/subscriptions', label: 'Subscriptions' },
      { href: '/dashboard/tracking', label: 'Tracking' },
      { href: '/dashboard/workspace', label: 'Workspace' },
      { href: '/dashboard/admin', label: 'Admin Panel' },
    ],
  },
  {
    id: 'legal',
    title: 'Legal',
    description: 'Policies and compliance',
    icon: 'scale' as IconName,
    color: 'from-slate-500/20 to-slate-500/5',
    iconColor: 'text-slate-500',
    links: [
      { href: '/legal', label: 'Legal Overview' },
      { href: '/legal/terms', label: 'Terms of Service' },
      { href: '/legal/privacy', label: 'Privacy Policy' },
      { href: '/legal/cookie', label: 'Cookie Policy' },
      { href: '/legal/disclaimer', label: 'Disclaimer' },
      { href: '/legal/copyright', label: 'Copyright Notice' },
      { href: '/legal/dmca', label: 'DMCA Policy' },
      { href: '/legal/refund-policy', label: 'Refund Policy' },
      { href: '/legal/security', label: 'Security Policy' },
      { href: '/legal/editorial-policy', label: 'Editorial Policy' },
      { href: '/legal/affiliate-disclosure', label: 'Affiliate Disclosure' },
      { href: '/legal/accessibility', label: 'Accessibility Statement' },
    ],
  },
  {
    id: 'community',
    title: 'Community',
    description: 'Connect with other users',
    icon: 'users' as IconName,
    color: 'from-indigo-500/20 to-indigo-500/5',
    iconColor: 'text-indigo-500',
    links: [
      { href: '/community', label: 'Community Hub' },
      { href: '/reviews', label: 'Customer Reviews' },
      { href: '/testimoni', label: 'Testimonials' },
      { href: '/testimonials-world', label: 'Global Testimonials' },
      { href: '/follow', label: 'Follow Us' },
      { href: '/subscribe', label: 'Subscribe' },
    ],
  },
  {
    id: 'resources',
    title: 'Resources',
    description: 'Helpful tools and information',
    icon: 'folder' as IconName,
    color: 'from-amber-500/20 to-amber-500/5',
    iconColor: 'text-amber-500',
    links: [
      { href: '/downloads', label: 'Downloads' },
      { href: '/search', label: 'Site Search' },
      { href: '/help', label: 'Help Center' },
      { href: '/support', label: 'Support' },
      { href: '/faq', label: 'FAQ' },
      { href: '/troubleshooting', label: 'Troubleshooting Guide' },
      { href: '/status', label: 'System Status' },
      { href: '/integration', label: 'Integrations' },
    ],
  },
  {
    id: 'company',
    title: 'Company',
    description: 'About Riz.Net',
    icon: 'newspaper' as IconName,
    color: 'from-rose-500/20 to-rose-500/5',
    iconColor: 'text-rose-500',
    links: [
      { href: '/careers', label: 'Careers' },
      { href: '/press', label: 'Press & Media' },
      { href: '/affiliate', label: 'Affiliate Program' },
      { href: '/marketing', label: 'Marketing' },
      { href: '/why-choose-riznet', label: 'Why Choose Riz.Net' },
      { href: '/contact', label: 'Contact Us' },
      { href: '/update-news', label: 'News & Updates' },
    ],
  },
];

export default function SitemapPage() {
  const totalLinks = sitemapData.reduce((acc, cat) => acc + cat.links.length, 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.12),transparent)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:4rem_4rem]" />

        <div className="container mx-auto px-4 md:px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="px-4 py-1.5 text-xs font-medium gap-2 rounded-full">
              <Map className="h-3 w-3" />
              {sitemapData.length} categories • {totalLinks} pages
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
              Site<span className="text-muted-foreground">map</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Find every page on Riz.Net. Navigate our complete collection of products, services, documentation, and resources.
            </p>

            <div className="pt-6 max-w-xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  id="sitemap-search"
                  type="text"
                  placeholder="Search pages..."
                  className="w-full h-14 pl-12 pr-4 rounded-2xl border border-border bg-background/80 backdrop-blur-sm text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all shadow-sm"
                />
                <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:inline-flex h-6 items-center gap-1 rounded border border-border bg-muted px-2 font-mono text-[10px] font-medium text-muted-foreground">
                  K
                </kbd>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <Button asChild variant="outline" size="sm" className="gap-2">
                <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">
                  <FileText className="h-3.5 w-3.5" />
                  XML Sitemap
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="gap-2">
                <a href="/rss.xml" target="_blank" rel="noopener noreferrer">
                  <Newspaper className="h-3.5 w-3.5" />
                  RSS Feed
                </a>
              </Button>
              <Button asChild variant="outline" size="sm" className="gap-2">
                <a href="/atom.xml" target="_blank" rel="noopener noreferrer">
                  <Newspaper className="h-3.5 w-3.5" />
                  Atom Feed
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 md:px-6 max-w-6xl py-16 md:py-20">
        <SitemapClient categories={sitemapData} />

        <div className="mt-16 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span>Last updated: September 3, 2026</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Can't find what you're looking for?</span>
              <Button asChild variant="link" size="sm" className="gap-1 p-0 h-auto">
                <Link href="/contact">
                  Contact support <ArrowUpRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}