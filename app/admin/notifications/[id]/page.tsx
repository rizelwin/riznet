// app/admin/notifications/[id]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { GlassCard } from '@/components/admin/GlassCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, XCircle, Bell, Mail } from 'lucide-react';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'message';
  read: boolean;
  timestamp: string;
  details?: string;
}

export default function NotificationDetailPage() {
  const params = useParams();
  const notificationId = params.id as string;
  const [notification, setNotification] = useState<Notification | null>(null);

  // Mock data — ganti dengan fetch dari Supabase nanti
  useEffect(() => {
    // Simulasi fetch berdasarkan ID
    const mockNotifications: Record<string, Notification> = {
      '1': {
        id: '1',
        message: 'New review requires approval',
        type: 'alert',
        read: false,
        timestamp: '2026-01-15T10:30:00Z',
        details: 'A new review for "Laptop Repair Service" is pending moderation.',
      },
      '2': {
        id: '2',
        message: 'Weekly analytics report ready',
        type: 'info',
        read: true,
        timestamp: '2026-01-15T09:15:00Z',
        details: 'Your weekly traffic and engagement report is now available.',
      },
      '3': {
        id: '3',
        message: 'Comment flagged by user',
        type: 'warning',
        read: false,
        timestamp: '2026-01-15T08:00:00Z',
        details: 'A comment on article "Windows Network Reset" was reported.',
      },
    };

    const found = mockNotifications[notificationId];
    if (found) {
      setNotification(found);
    } else {
      setNotification({
        id: notificationId,
        message: 'Notification not found',
        type: 'info',
        read: true,
        timestamp: new Date().toISOString(),
      });
    }
  }, [notificationId]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <XCircle className="text-red-400" size={20} />;
      case 'warning': return <Bell className="text-yellow-400" size={20} />;
      case 'message': return <Mail className="text-blue-400" size={20} />;
      default: return <CheckCircle className="text-green-400" size={20} />;
    }
  };

  if (!notification) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <a href="/admin/notifications">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Notifications
          </a>
        </Button>
        <h1 className="text-2xl font-bold text-white">Notification Details</h1>
      </div>

      <GlassCard>
        <div className="flex items-start gap-4 p-5">
          <div className="p-2 rounded-full bg-white/10">
            {getIcon(notification.type)}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-white">{notification.message}</h2>
            <p className="text-gray-400 text-sm mt-1">
              {new Date(notification.timestamp).toLocaleString('en-US')}
            </p>
            {notification.details && (
              <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
                <p className="text-gray-300">{notification.details}</p>
              </div>
            )}
            {!notification.read && (
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="default">
                  Mark as Read
                </Button>
                <Button size="sm" variant="outline">
                  Take Action
                </Button>
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}