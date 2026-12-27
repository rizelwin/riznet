import { createClient } from '@/lib/supabase/client';
import { Notification, NotificationFilter } from '@/types/notification';
import { DEFAULT_LIMIT } from '../constants';

const supabase = createClient();

export const notificationApi = {
  async fetchNotifications(filter: NotificationFilter = {}): Promise<Notification[]> {
    let query = supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(filter.limit || DEFAULT_LIMIT);

    if (filter.userId) query = query.eq('user_id', filter.userId);
    if (filter.status) query = query.eq('status', filter.status);
    if (filter.channel) query = query.eq('channel', filter.channel);
    if (filter.offset) query = query.range(filter.offset, filter.offset + (filter.limit || DEFAULT_LIMIT) - 1);

    const { data, error } = await query;
    
    if (error) throw error;
    return data as Notification[];
  },

  async fetchUnreadCount(userId: string): Promise<number> {
    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('status', 'pending');

    if (error) throw error;
    return count || 0;
  },

  async markAsRead(id: string): Promise<void> {
    const { error } = await supabase
      .from('notifications')
      .update({ status: 'read', read_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
  },

  async markAllAsRead(userId: string): Promise<void> {
    const { error } = await supabase
      .from('notifications')
      .update({ status: 'read', read_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('status', 'pending');

    if (error) throw error;
  },

  async deleteNotification(id: string): Promise<void> {
    const { error } = await supabase
      .from('notifications')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};