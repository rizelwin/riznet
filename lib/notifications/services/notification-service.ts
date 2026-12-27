// lib/notifications/service

import type { Notification, NotificationFilter } from '@/types/notification';
import { notificationApi } from './notification-api';
import { notificationCache } from '../cache';
import { getNotificationRealtime } from '../realtime'; 
import { CACHE_KEYS } from '../constants';

class NotificationService {
  private currentUserId: string | null = null;

  private get realtime() {
    return getNotificationRealtime();
  }

  async init(userId: string): Promise<void> {
    this.currentUserId = userId;
    this.realtime?.subscribe(userId);
    await this.fetchUnreadCount();
  }

  async fetchNotifications(filter: NotificationFilter = {}): Promise<Notification[]> {
    const cacheKey = `${CACHE_KEYS.NOTIFICATIONS_LIST}:${JSON.stringify(filter)}`;
    const cached = notificationCache.get<Notification[]>(cacheKey);
    
    if (cached) return cached;

    try {
      const notifications = await notificationApi.fetchNotifications(filter);
      notificationCache.set(cacheKey, notifications);
      return notifications;
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
      throw error;
    }
  }

  async markAsRead(id: string): Promise<void> {
    try {
      await notificationApi.markAsRead(id);
      notificationCache.invalidatePattern(CACHE_KEYS.NOTIFICATIONS_LIST);
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      throw error;
    }
  }

  async markAllAsRead(): Promise<void> {
    if (!this.currentUserId) return;
    
    try {
      await notificationApi.markAllAsRead(this.currentUserId);
      notificationCache.invalidatePattern(CACHE_KEYS.NOTIFICATIONS_LIST);
      notificationCache.invalidate(CACHE_KEYS.UNREAD_COUNT);
    } catch (error) {
      console.error('Failed to mark all as read:', error);
      throw error;
    }
  }

  async fetchUnreadCount(): Promise<number> {
    if (!this.currentUserId) return 0;
    
    try {
      const count = await notificationApi.fetchUnreadCount(this.currentUserId);
      notificationCache.set(CACHE_KEYS.UNREAD_COUNT, count, 10000);
      return count;
    } catch (error) {
      console.error('Failed to fetch unread count:', error);
      return 0;
    }
  }

  destroy(): void {
    this.realtime?.unsubscribe();
    notificationCache.clear();
    this.currentUserId = null;
  }
}

export const notificationService = new NotificationService();