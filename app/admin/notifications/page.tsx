// app/admin/notifications/page.tsx
'use client';

import { useState } from 'react';
import { Bell, CheckCircle, XCircle, Mail } from 'lucide-react';
import styles from '../admin.module.css';

interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'alert' | 'message';
  read: boolean;
  timestamp: string;
}

export default function NotificationsPage() {
  const [notifications] = useState<Notification[]>([
    {
      id: '1',
      message: 'New review requires approval',
      type: 'alert',
      read: false,
      timestamp: '5 mins ago',
    },
    {
      id: '2',
      message: 'Weekly analytics report ready',
      type: 'info',
      read: true,
      timestamp: '1 hour ago',
    },
    {
      id: '3',
      message: 'Comment flagged by user',
      type: 'warning',
      read: false,
      timestamp: '2 hours ago',
    },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <XCircle size={16} />;
      case 'warning': return <Bell size={16} />;
      case 'message': return <Mail size={16} />;
      default: return <CheckCircle size={16} />;
    }
  };

  const getColorClass = (type: string) => {
    switch (type) {
      case 'alert': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'message': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default: return 'bg-green-500/20 text-green-400 border-green-500/30';
    }
  };

  return (
    <>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Notifications</h1>
        <p className="text-gray-400">Manage your alerts and messages</p>
      </div>

      <div className={styles.glassCard}>
        {notifications.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No notifications</p>
        ) : (
          <div className="space-y-4">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-4 rounded-lg border ${getColorClass(n.type)} ${
                  !n.read ? 'border-l-4 border-l-current' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-full ${getColorClass(n.type)}`}>
                    {getIcon(n.type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">{n.message}</p>
                    <p className="text-xs text-gray-400 mt-1">{n.timestamp}</p>
                  </div>
                  {!n.read && (
                    <button className="text-gray-400 hover:text-white transition-colors">
                      <CheckCircle size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}