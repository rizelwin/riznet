// components/ui/notification-toast.tsx
'use client';

import { X } from 'lucide-react';

export interface Notification {
  id: string;
  title: string;
  message?: string;
  description?: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

type NotificationType = 'success' | 'error' | 'warning' | 'info';

const typeStyles: Record<NotificationType, string> = {
  success:
    'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-900/30 dark:border-emerald-800/50 dark:text-emerald-200',
  error:
    'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-900/30 dark:border-rose-800/50 dark:text-rose-200',
  warning:
    'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-900/30 dark:border-amber-800/50 dark:text-amber-200',
  info:
    'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/30 dark:border-blue-800/50 dark:text-blue-200',
};

export function NotificationToast({
  notification,
  onDismiss,
}: {
  notification: Notification;
  onDismiss: () => void;
}) {
  const text = notification.message || notification.description || '';

  const styles = typeStyles[(notification.type as NotificationType) || 'info'] || typeStyles.info;

  return (
    <div
      className={`rounded-lg border p-4 shadow-lg backdrop-blur-sm transition-all duration-300 ease-out animate-in slide-in-from-top-2 fade-in-0 ${styles}`}
      role="alert"
      aria-live="polite"
      aria-label={`${notification.title} ${text}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold truncate">{notification.title}</h4>
          {text && (
            <p className="text-sm mt-1 opacity-90 dark:opacity-80">
              {text}
            </p>
          )}
        </div>
        <button
          onClick={onDismiss}
          className="flex-shrink-0 rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 dark:focus-visible:ring-blue-400"
          aria-label="Tutup notifikasi"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}