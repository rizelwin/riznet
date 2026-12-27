'use client';

import { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCheck, 
  Newspaper, 
  MessageCircle, 
  Star, 
  Wrench, 
  Megaphone, 
  Gift, 
  AlertTriangle, 
  Loader2 
} from 'lucide-react';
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
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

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

export function NotificationBell() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  
  const { user } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead, isLoading } = useNotifications();

  useEffect(() => {
    const checkTheme = () => {
      const root = document.documentElement;
      const theme = root.classList.contains('dark') || 
                    root.getAttribute('data-theme') === 'dark' ||
                    window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(theme);
    };

    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { 
      attributes: true, 
      attributeFilter: ['class', 'data-theme'] 
    });

    return () => observer.disconnect();
  }, []);

  const handleNotificationClick = (notif: any) => {
    const isRead = notif.is_read ?? notif.read ?? false;
    
    if (!isRead) {
      markAsRead(notif.id);
    }
    
    if (notif.link) {
      setOpen(false);
      if (notif.link.startsWith('http')) {
        window.open(notif.link, '_blank');
      } else {
        router.push(notif.link);
      }
    }
  };

  if (!user) return null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "relative w-10 h-10 rounded-full transition-colors",
            isDark 
              ? "text-gray-300 hover:text-white hover:bg-white/10" 
              : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
          )}
          aria-label={`Notifikasi ${unreadCount > 0 ? `(${unreadCount} belum dibaca)` : ''}`}
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-red-500 hover:bg-red-600 text-white border-0 shadow-sm"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent 
        className={cn(
          "w-80 sm:w-96 p-0 overflow-hidden border",
          isDark 
            ? "bg-gray-900 border-gray-800 text-white shadow-xl shadow-black/50" 
            : "bg-white border-gray-200 text-gray-900 shadow-xl shadow-gray-200/50"
        )}
        align="end"
        sideOffset={8}
      >
        <div className={cn(
          "flex items-center justify-between p-4 border-b",
          isDark ? "border-gray-800/50" : "border-gray-200"
        )}>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-sm">Notifikasi</h4>
            {unreadCount > 0 && (
              <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-teal-500/10 text-teal-500 border-teal-500/20">
                {unreadCount} baru
              </Badge>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-7 text-xs",
                isDark 
                  ? "text-teal-400 hover:text-teal-300 hover:bg-teal-500/10" 
                  : "text-teal-600 hover:text-teal-700 hover:bg-teal-50"
              )}
              onClick={markAllAsRead}
            >
              <CheckCheck className="h-3 w-3 mr-1" />
              Tandai semua
            </Button>
          )}
        </div>

        <ScrollArea className="h-80 sm:h-96">
          {isLoading ? (
            <div className={cn(
              "flex flex-col items-center justify-center py-12",
              isDark ? "text-gray-400" : "text-gray-500"
            )}>
              <Loader2 className="h-6 w-6 mb-2 animate-spin" />
              <p className="text-sm">Memuat notifikasi...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className={cn(
              "flex flex-col items-center justify-center py-12 px-4 text-center",
              isDark ? "text-gray-400" : "text-gray-500"
            )}>
              <div className={cn(
                "w-16 h-16 rounded-full flex items-center justify-center mb-3",
                isDark ? "bg-gray-800" : "bg-gray-100"
              )}>
                <Bell className="h-8 w-8 opacity-50" />
              </div>
              <p className={cn("text-sm font-medium", isDark ? "text-gray-300" : "text-gray-700")}>
                Belum ada notifikasi
              </p>
              <p className={cn("text-xs mt-1", isDark ? "text-gray-500" : "text-gray-400")}>
                Notifikasi baru akan muncul di sini
              </p>
            </div>
          ) : (
            <div className="flex flex-col">
              {notifications.map((notif: any) => {
                const isRead = notif.is_read ?? notif.read ?? false;
                const title = notif.title ?? 'Notifikasi';
                const message = notif.message ?? notif.content ?? notif.body ?? '';
                const type = notif.type ?? 'default';
                const createdAt = notif.created_at ?? notif.timestamp ?? new Date().toISOString();

                return (
                  <div key={notif.id}>
                    <button
                      onClick={() => handleNotificationClick(notif)}
                      className={cn(
                        "w-full text-left p-4 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:ring-inset",
                        isDark 
                          ? "hover:bg-gray-800/50 active:bg-gray-800" 
                          : "hover:bg-gray-50 active:bg-gray-100",
                        !isRead && (
                          isDark ? "bg-teal-500/5" : "bg-teal-50/50"
                        )
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          "mt-0.5 flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
                          isDark ? "bg-gray-800" : "bg-gray-100",
                          getNotificationColor(type, isDark)
                        )}>
                          {getNotificationIcon(type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className={cn(
                              "text-sm font-medium truncate",
                              !isRead && (isDark ? "text-white" : "text-gray-900"),
                              isRead && (isDark ? "text-gray-300" : "text-gray-700")
                            )}>
                              {title}
                            </p>
                            {!isRead && (
                              <div className="mt-1.5 h-2 w-2 rounded-full bg-teal-500 flex-shrink-0 animate-pulse" />
                            )}
                          </div>
                          <p className={cn(
                            "text-xs mt-1 line-clamp-2",
                            isDark ? "text-gray-400" : "text-gray-600"
                          )}>
                            {message}
                          </p>
                          <p className={cn(
                            "text-[10px] mt-2",
                            isDark ? "text-gray-500" : "text-gray-400"
                          )}>
                            {new Date(createdAt).toLocaleDateString('id-ID', {
                              day: 'numeric', 
                              month: 'short', 
                              hour: '2-digit', 
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                    </button>
                    <Separator className={isDark ? "bg-gray-800/50" : "bg-gray-100"} />
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>

        {notifications.length > 0 && (
          <div className={cn(
            "p-3 border-t",
            isDark ? "border-gray-800/50 bg-gray-900/50" : "border-gray-100 bg-gray-50/50"
          )}>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "w-full h-8 text-xs",
                isDark 
                  ? "text-gray-400 hover:text-white hover:bg-white/5" 
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              )}
              onClick={() => {
                setOpen(false);
                router.push('/dashboard/notifications');
              }}
            >
              Lihat semua notifikasi
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}