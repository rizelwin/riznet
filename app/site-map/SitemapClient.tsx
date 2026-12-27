'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowUpRight,
  X,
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
  Map,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { IconName } from './page';

const iconMap: Record<IconName, React.ComponentType<{ className?: string }>> = {
  home: Home,
  shoppingBag: ShoppingBag,
  wrench: Wrench,
  bookOpen: BookOpen,
  user: User,
  scale: Scale,
  users: Users,
  folder: Folder,
  newspaper: Newspaper,
  briefcase: Briefcase,
  helpCircle: HelpCircle,
  map: Map,
};

type SitemapLink = {
  href: string;
  label: string;
};

type SitemapCategory = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  color: string;
  iconColor: string;
  links: SitemapLink[];
};

interface SitemapClientProps {
  categories: SitemapCategory[];
}

export function SitemapClient({ categories }: SitemapClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    const input = document.getElementById('sitemap-search') as HTMLInputElement | null;
    if (!input) return;

    const handler = (e: Event) => {
      const target = e.target as HTMLInputElement;
      setSearchQuery(target.value.toLowerCase());
    };

    input.addEventListener('input', handler);
    return () => input.removeEventListener('input', handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.getElementById('sitemap-search') as HTMLInputElement | null;
        input?.focus();
      }
      if (e.key === 'Escape') {
        setSearchQuery('');
        const input = document.getElementById('sitemap-search') as HTMLInputElement | null;
        input?.blur();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categories;

    return categories
      .map((cat) => {
        const matchesCategory =
          cat.title.toLowerCase().includes(searchQuery) ||
          cat.description.toLowerCase().includes(searchQuery);

        const filteredLinks = cat.links.filter(
          (link) =>
            link.label.toLowerCase().includes(searchQuery) ||
            link.href.toLowerCase().includes(searchQuery)
        );

        if (matchesCategory || filteredLinks.length > 0) {
          return {
            ...cat,
            links: matchesCategory ? cat.links : filteredLinks,
          };
        }
        return null;
      })
      .filter(Boolean) as SitemapCategory[];
  }, [searchQuery, categories]);

  const totalVisibleLinks = filteredCategories.reduce(
    (acc, cat) => acc + cat.links.length,
    0
  );

  const clearSearch = () => {
    setSearchQuery('');
    const input = document.getElementById('sitemap-search') as HTMLInputElement | null;
    if (input) input.value = '';
  };

  return (
    <div className="space-y-12">
      {searchQuery && (
        <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-muted/50 border border-border/50">
          <div className="flex items-center gap-3 text-sm">
            <Search className="h-4 w-4 text-muted-foreground" />
            <span>
              Showing <span className="font-semibold text-foreground">{totalVisibleLinks}</span>{' '}
              {totalVisibleLinks === 1 ? 'result' : 'results'} for{' '}
              <span className="font-semibold text-foreground">"{searchQuery}"</span>
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="gap-1 h-8"
          >
            <X className="h-3 w-3" />
            Clear
          </Button>
        </div>
      )}

      {filteredCategories.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <Search className="h-7 w-7 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold">No pages found</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            We couldn't find any pages matching "{searchQuery}". Try a different search term or browse the categories below.
          </p>
          <Button onClick={clearSearch} variant="outline" className="mt-2">
            Clear search
          </Button>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {filteredCategories.map((category) => {
          const IconComponent = iconMap[category.icon];
          
          return (
            <Card
              key={category.id}
              className="border-border/50 bg-card/50 overflow-hidden hover:border-border transition-colors"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-12 w-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shrink-0`}
                    >
                      <IconComponent className={`h-5 w-5 ${category.iconColor}`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs shrink-0">
                    {category.links.length}
                  </Badge>
                </div>
              </CardHeader>

              <Separator />

              <CardContent className="pt-4">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {category.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                      >
                        <span className="truncate">{link.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!searchQuery && (
        <>
          <Separator className="my-8" />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Quick jump</h2>
              <span className="text-sm text-muted-foreground">
                {categories.length} sections
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const IconComponent = iconMap[category.icon];
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      const el = document.getElementById(`section-${category.id}`);
                      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border/50 bg-background hover:bg-muted/50 hover:border-border transition-all text-sm"
                  >
                    <IconComponent className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                    <span>{category.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}