'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  CreditCard, 
  Settings, 
  Users, 
  BarChart3, 
  Bell, 
  Shield, 
  FileText, 
  Database, 
  Wrench,
  MessageSquare,
  Star,
  Megaphone,
  LogOut,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';

interface SidebarProps {
  isAdmin?: boolean;
}

const userLinks = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/subscriptions', label: 'My Subscriptions', icon: Package },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/billing', label: 'Billing', icon: CreditCard },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const adminLinks = [
  { href: '/dashboard/admin', label: 'Admin Overview', icon: LayoutDashboard },
  { href: '/dashboard/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard/admin/users', label: 'Users', icon: Users },
  { href: '/dashboard/admin/subscriptions', label: 'Subscriptions', icon: Package },
  { href: '/dashboard/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/admin/revenue', label: 'Revenue', icon: CreditCard },
  { href: '/dashboard/admin/announcements', label: 'Announcements', icon: Megaphone },
  { href: '/dashboard/admin/reviews', label: 'Reviews', icon: Star },
  { href: '/dashboard/admin/comments', label: 'Comments', icon: MessageSquare },
  { href: '/dashboard/admin/services', label: 'Services', icon: Wrench },
  { href: '/dashboard/admin/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/admin/database', label: 'Database', icon: Database },
  { href: '/dashboard/admin/activity', label: 'Activity Logs', icon: Shield },
  { href: '/dashboard/admin/maintenance', label: 'Maintenance', icon: Wrench },
  { href: '/dashboard/admin/settings', label: 'System Settings', icon: Settings },
];

export function Sidebar({ isAdmin = false }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useAuth();
  const links = isAdmin ? adminLinks : userLinks;

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error) {
      toast.error('Failed to logout');
    }
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-card hidden lg:block">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500">
            <Zap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold">Riz.Net</h1>
            <p className="text-xs text-muted-foreground">
              {isAdmin ? 'Admin Panel' : 'Dashboard'}
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-indigo-500/10 text-indigo-600'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t p-4">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}