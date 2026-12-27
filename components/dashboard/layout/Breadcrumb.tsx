'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbProps {
  isAdmin?: boolean;
}

export function Breadcrumb({ isAdmin = false }: BreadcrumbProps) {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  const getLabel = (segment: string) => {
    const labels: Record<string, string> = {
      dashboard: 'Dashboard',
      admin: 'Admin',
      subscriptions: 'Subscriptions',
      orders: 'Orders',
      billing: 'Billing',
      users: 'Users',
      analytics: 'Analytics',
      revenue: 'Revenue',
      settings: 'Settings',
      reviews: 'Reviews',
      comments: 'Comments',
      services: 'Services',
      notifications: 'Notifications',
      database: 'Database',
      activity: 'Activity Logs',
      maintenance: 'Maintenance',
      announcements: 'Announcements',
    };
    return labels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
  };

  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
      <Link href={isAdmin ? '/dashboard/admin' : '/dashboard'} className="hover:text-foreground transition-colors">
        <Home className="h-4 w-4" />
      </Link>
      {segments.map((segment, index) => {
        const isLast = index === segments.length - 1;
        const href = '/' + segments.slice(0, index + 1).join('/');
        return (
          <div key={index} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4" />
            {isLast ? (
              <span className="font-medium text-foreground">{getLabel(segment)}</span>
            ) : (
              <Link href={href} className="hover:text-foreground transition-colors">
                {getLabel(segment)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
