// components/notifications/NotificationBell.tsx
'use client';

import { useState } from 'react';
import { Bell, CheckCheck, Newspaper, MessageCircle, Star, Wrench, Megaphone, Gift, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useNotifications } from '@/hooks/useNotifications';
import type { User } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NotificationBellProps {
  user: User | null;
  theme: 'light' | 'dark';
}

function getNotificationIcon(type: string) {
  switch (type) {
    case 'article_new':
    case 'article_update':
      return <Newspaper className="h-4 w-4" />;
    case 'comment_new':
    case 'comment_reply':
      return <MessageCircle className="h-4 w-4" />;
    case 'review_new':
      return <Star className="h-4 w-4" />;
    case 'service_update':
      return <Wrench className="h-4 w-4" />;
    case 'system_announcement':
      return <Megaphone className="h-4 w-4" />;
    case 'promo':
      return <Gift className="h-4 w-4" />;
    case 'maintenance':
      return <AlertTriangle className="h-4 w-4" />;
    default:
      return <Bell className="h-4 w-4" />;
  }
}

function getNotificationColor(type: string, isDark: boolean) {
  switch (type) {
    case 'article_new':
    case 'article_update':
      return isDark ? 'text-blue-400' : 'text-blue-600';
    case 'comment_new':
    case 'comment_reply':
      return isDark ? 'text-green-400' : 'text-green-600';
    case 'review_new':
      return isDark ? 'text-yellow-400' : 'text-yellow-600';
    case 'service_update':
      return isDark ? 'text-purple-400' : 'text-purple-600';
    case 'system_announcement':
      return isDark ? 'text-red-400' : 'text-red-600';
    case 'promo':
      return isDark ? 'text-pink-400' : 'text-pink-600';
    case 'maintenance':
      return isDark ? 'text-orange-400' : 'text-orange-600';
    default:
      return isDark ? 'text-gray-400' : 'text-gray-600';
  }
}

export function NotificationBell({ user, theme }: NotificationBellProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications(user);

  const handleNotificationClick = (notif: { id: string; link?: string | null }) => {
    markAsRead(notif.id);
    if (notif.link) {
      setOpen(false);
      router.push(notif.link);
    }
  };

  if (!user) return null;

  const isDark = theme === 'dark';

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative w-10 h-10"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-red-500 hover:bg-red-600"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent 
        className={cn(
          "w-80 p-0",
          isDark ? "bg-gray-900 border-gray-800 text-white" : "bg-white border-gray-200"
        )}
        align="end"
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800/50">
          <h4 className="font-semibold text-sm">Notifikasi</h4>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 text-xs text-teal-500 hover:text-teal-400"
              onClick={markAllAsRead}
            >
              <CheckCheck className="h-3 w-3 mr-1" />
              Tandai semua dibaca
            </Button>
          )}
        </div>

        <ScrollArea className="h-80">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-gray-500">
              <Bell className="h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">Tidak ada notifikasi</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {notifications.map((notif) => (
                <div key={notif.id}>
                  <button
                    onClick={() => handleNotificationClick(notif)}
                    className={cn(
                      "w-full text-left p-4 transition-colors hover:bg-gray-800/50",
                      !notif.is_read && "bg-teal-500/5"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "mt-1 flex-shrink-0",
                        getNotificationColor(notif.type, isDark)
                      )}>
                        {getNotificationIcon(notif.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{notif.title}</p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{notif.message}</p>
                        <p className="text-[10px] text-gray-500 mt-2">
                          {new Date(notif.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                          })}
                        </p>
                      </div>
                      {!notif.is_read && (
                        <div className="mt-1 h-2 w-2 rounded-full bg-teal-500 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                  <Separator className="bg-gray-800/50" />
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}