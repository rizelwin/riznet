import { createClient } from '@/lib/supabase/client';
import type { 
  Notification, 
  NotificationFilter, 
  NotificationPayload,
  NotificationChannel,
  NotificationPriority,
  NotificationStatus
} from '@/types/notification';

interface PushSubscriptionJSON {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
}

interface RegisterDeviceInput {
  device_id: string;
  platform: 'web' | 'android' | 'ios' | 'desktop';
  subscription: PushSubscriptionJSON;
  notification_types?: string[];
}

interface NotificationPreference {
  id: string;
  user_id: string;
  device_id: string;
  platform: string;
  push_endpoint?: string;
  push_p256dh?: string;
  push_auth?: string;
  notification_types: string[];
  is_enabled: boolean;
  created_at?: string;
  updated_at?: string;
  last_seen_at?: string | null;
}

async function getCurrentUserId(): Promise<string> {
  const supabase = createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    throw new Error('User not authenticated');
  }
  
  return user.id;
}

export async function getNotifications(filter: NotificationFilter) {
  const supabase = createClient();
  
  let query = supabase
    .from('notifications')
    .select('*', { count: 'exact' })
    .eq('user_id', filter.userId);

  if (filter.status) {
    query = query.eq('status', filter.status);
  }

  if (filter.channel) {
    query = query.eq('channel', filter.channel);
  }

  query = query.order('created_at', { ascending: false });

  if (filter.limit) query = query.limit(filter.limit);
  if (filter.offset) query = query.range(filter.offset, filter.offset + (filter.limit || 50) - 1);

  const { data, error, count } = await query;
  
  if (error) {
    console.error('[Notifications API] Fetch error:', error);
    throw new Error(error.message);
  }

  return { data: data || [], count: count || 0 };
}

export async function markNotificationAsRead(notificationId: string) {
  const supabase = createClient();
  
  const { error } = await supabase
    .from('notifications')
    .update({ 
      status: 'read',
      read_at: new Date().toISOString()
    })
    .eq('id', notificationId);

  if (error) {
    console.error('[Notifications API] Mark as read error:', error);
    throw new Error(error.message);
  }
}

export async function markAllNotificationsAsRead(userId: string) {
  const supabase = createClient();
  
  const { error } = await supabase
    .from('notifications')
    .update({ 
      status: 'read',
      read_at: new Date().toISOString()
    })
    .eq('user_id', userId)
    .neq('status', 'read');

  if (error) {
    console.error('[Notifications API] Mark all as read error:', error);
    throw new Error(error.message);
  }
}

export async function getUnreadNotificationsCount(userId: string) {
  const supabase = createClient();
  
  const { count, error } = await supabase
    .from('notifications')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .neq('status', 'read');

  if (error) {
    console.error('[Notifications API] Unread count error:', error);
    return 0;
  }
  
  return count || 0;
}

export async function registerDevice(input: RegisterDeviceInput) {
  const userId = await getCurrentUserId();
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('notification_preferences')
    .upsert({
      user_id: userId,
      device_id: input.device_id,
      platform: input.platform,
      push_endpoint: input.subscription.endpoint,
      push_p256dh: input.subscription.keys.p256dh,
      push_auth: input.subscription.keys.auth,
      notification_types: input.notification_types || ['all'],
      is_enabled: true,
      updated_at: new Date().toISOString(),
    }, {
      onConflict: 'user_id,device_id,platform',
    })
    .select()
    .single();

  if (error) {
    console.error('[Notifications API] Register device error:', error);
    throw new Error(error.message);
  }
  
  return data;
}

export async function unregisterDevice(deviceId: string, platform: string) {
  const userId = await getCurrentUserId();
  const supabase = createClient();
  
  const { error } = await supabase
    .from('notification_preferences')
    .delete()
    .eq('user_id', userId)
    .eq('device_id', deviceId)
    .eq('platform', platform);

  if (error) {
    console.error('[Notifications API] Unregister device error:', error);
    throw new Error(error.message);
  }
}

export async function updateNotificationPreferences(
  deviceId: string,
  platform: string,
  updates: Partial<NotificationPreference>
) {
  const userId = await getCurrentUserId();
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('notification_preferences')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .eq('device_id', deviceId)
    .eq('platform', platform)
    .select()
    .single();

  if (error) {
    console.error('[Notifications API] Update preferences error:', error);
    throw new Error(error.message);
  }
  
  return data;
}

export async function getNotificationPreferences() {
  const userId = await getCurrentUserId();
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('notification_preferences')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    console.error('[Notifications API] Get preferences error:', error);
    return [];
  }
  
  return data || [];
}

export async function sendPushNotification(
  userId: string,
  payload: NotificationPayload,
  options?: {
    channel?: NotificationChannel;
    priority?: NotificationPriority;
    type?: string;
  }
) {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('notifications')
    .insert({
      user_id: userId,
      type: options?.type || 'info',
      channel: options?.channel || 'push',
      priority: options?.priority || 'normal',
      status: 'pending',
      payload: payload,
      created_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('[Notifications API] Send push error:', error);
    throw new Error(error.message);
  }
  
  return data;
}

export async function trackNotificationClick(notificationId: string, url?: string) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  const { error } = await supabase
    .from('notification_clicks')
    .insert({
      notification_id: notificationId,
      user_id: user?.id || null,
      url: url || null,
      clicked_at: new Date().toISOString(),
    });

  if (error) {
    console.error('[Notifications API] Track click error:', error);
  }
}

export async function deleteNotification(notificationId: string) {
  const userId = await getCurrentUserId();
  const supabase = createClient();
  
  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)
    .eq('user_id', userId);

  if (error) {
    console.error('[Notifications API] Delete notification error:', error);
    throw new Error(error.message);
  }
}

export async function createNotification(input: {
  user_id: string;
  type: string;
  channel: NotificationChannel;
  priority?: NotificationPriority;
  payload: NotificationPayload;
}) {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('notifications')
    .insert({
      user_id: input.user_id,
      type: input.type,
      channel: input.channel,
      priority: input.priority || 'normal',
      status: 'pending',
      payload: input.payload,
      created_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('[Notifications API] Create notification error:', error);
    throw new Error(error.message);
  }
  
  return data;
}