import { Notification } from '@/types/notification';

export function formatNotificationTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function getNotificationIcon(type: string): string {
  const iconMap: Record<string, string> = {
    new_message: '💬',
    system_alert: '⚠️',
    service_update: '🔧',
    review_received: '⭐',
    payment_received: '💰',
    promo_available: '🎉',
  };
  
  return iconMap[type] || '🔔';
}

export function getNotificationColor(priority: string): string {
  const colorMap: Record<string, string> = {
    low: 'text-gray-500',
    normal: 'text-blue-500',
    high: 'text-orange-500',
    urgent: 'text-red-500',
  };
  
  return colorMap[priority] || 'text-gray-500';
}