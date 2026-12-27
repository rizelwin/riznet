import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type { RealtimeChannel } from '@supabase/supabase-js';
import type { Notification } from '@/types/notification';

type RealtimeCallback = (notification: Notification) => void;

class NotificationRealtimeService {
  private channel: RealtimeChannel | null = null;
  private callbacks: Set<RealtimeCallback> = new Set();

  private get supabase() {
    return getSupabaseBrowserClient();
  }

  subscribe(userId: string): void {
    if (this.channel) {
      this.unsubscribe();
    }

    this.channel = this.supabase
      .channel(`notifications:${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        (payload: any) => {
          const newNotification = payload.new as Notification;
          this.notifyListeners(newNotification);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'notifications',
          filter: `user_id=eq.${userId}`,
        },
        (payload: any) => {
          const updatedNotification = payload.new as Notification;
          this.notifyListeners(updatedNotification);
        }
      )
      .subscribe((status: 'SUBSCRIBED' | 'CHANNEL_ERROR' | 'TIMED_OUT' | 'CLOSED') => {
        if (status === 'SUBSCRIBED') {
          console.log('✅ Realtime subscription active');
        } else if (status === 'CHANNEL_ERROR') {
          console.error('❌ Realtime subscription error');
        }
      });
  }

  unsubscribe(): void {
    if (this.channel) {
      this.supabase.removeChannel(this.channel);
      this.channel = null;
    }
  }

  onNotification(callback: RealtimeCallback): () => void {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  private notifyListeners(notification: Notification): void {
    this.callbacks.forEach(callback => {
      try {
        callback(notification);
      } catch (error) {
        console.error('Error in notification callback:', error);
      }
    });
  }
}

let notificationRealtimeInstance: NotificationRealtimeService | null = null;

export function getNotificationRealtime() {
  if (typeof window === 'undefined') return null;
  
  if (!notificationRealtimeInstance) {
    notificationRealtimeInstance = new NotificationRealtimeService();
  }
  
  return notificationRealtimeInstance;
}