// lib/notifications.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export type NotificationType = 
  | 'article_new'
  | 'article_update'
  | 'comment_new'
  | 'comment_reply'
  | 'review_new'
  | 'service_update'
  | 'system_announcement'
  | 'user_welcome'
  | 'promo'
  | 'maintenance'
  | 'custom';

export interface CreateNotificationOptions {
  title: string;
  message: string;
  link?: string;
  type?: NotificationType;
  targetUserId?: string | null;
  priority?: 'low' | 'normal' | 'high';
  metadata?: Record<string, any>;
}

async function getServerSupabase() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => 
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}

export async function createNotification(options: CreateNotificationOptions) {
  const {
    title,
    message,
    link,
    type = 'custom',
    targetUserId = null,
    priority = 'normal',
    metadata = {},
  } = options;

  try {
    const supabase = await getServerSupabase();

    const { data, error } = await supabase
      .from('notifications')
      .insert({
        user_id: targetUserId,
        title,
        message,
        link,
        type,
        priority,
        metadata,
      })
      .select()
      .single();

    if (error) {
      console.error('[Notification] Failed to create:', error);
      return { success: false, error: error.message, data: null };
    }

    console.log('[Notification] Created successfully:', data.id);
    return { success: true, error: null, data };
  } catch (error: any) {
    console.error('[Notification] Unexpected error:', error);
    return { success: false, error: error.message, data: null };
  }
}

export async function notifyNewArticle(title: string, slug: string, excerpt?: string) {
  return createNotification({
    title: ` Artikel Baru: ${title}`,
    message: excerpt || `Baca artikel terbaru kami tentang ${title}`,
    link: `/artikel/${slug}`,
    type: 'article_new',
    priority: 'high',
  });
}

export async function notifyArticleUpdate(title: string, slug: string, changes?: string) {
  return createNotification({
    title: `Artikel Diperbarui: ${title}`,
    message: changes || `Artikel "${title}" telah diperbarui`,
    link: `/artikel/${slug}`,
    type: 'article_update',
    priority: 'normal',
  });
}

export async function notifyNewComment(articleTitle: string, articleSlug: string, commenterName: string) {
  return createNotification({
    title: ` Komentar Baru`,
    message: `${commenterName} mengomentari "${articleTitle}"`,
    link: `/artikel/${articleSlug}#comments`,
    type: 'comment_new',
    priority: 'normal',
  });
}

export async function notifyCommentReply(articleTitle: string, articleSlug: string, replierName: string) {
  return createNotification({
    title: `↩ Balasan Komentar`,
    message: `${replierName} membalas komentar Anda di "${articleTitle}"`,
    link: `/artikel/${articleSlug}#comments`,
    type: 'comment_reply',
    priority: 'normal',
  });
}

export async function notifyNewReview(serviceName: string, rating: number, reviewerName: string) {
  const stars = '⭐'.repeat(rating);
  return createNotification({
    title: `⭐ Review Baru: ${stars}`,
    message: `${reviewerName} memberikan review untuk ${serviceName}`,
    link: `/reviews`,
    type: 'review_new',
    priority: 'normal',
  });
}

export async function notifyServiceUpdate(serviceName: string, status: string, trackingId?: string) {
  return createNotification({
    title: ` Update Service: ${serviceName}`,
    message: `Status service Anda: ${status}`,
    link: trackingId ? `/tracking?id=${trackingId}` : '/tracking',
    type: 'service_update',
    priority: 'high',
  });
}

export async function notifySystemAnnouncement(title: string, message: string, link?: string) {
  return createNotification({
    title: ` ${title}`,
    message,
    link,
    type: 'system_announcement',
    priority: 'high',
  });
}

export async function notifyWelcome(userName: string) {
  return createNotification({
    title: ` Selamat Datang, ${userName}!`,
    message: 'Terima kasih telah bergabung dengan Riz.Net. Jelajahi layanan dan artikel kami!',
    link: '/services',
    type: 'user_welcome',
    targetUserId: null,
    priority: 'normal',
  });
}

export async function notifyPromo(title: string, message: string, link: string) {
  return createNotification({
    title: ` ${title}`,
    message,
    link,
    type: 'promo',
    priority: 'high',
  });
}

export async function notifyMaintenance(title: string, message: string, scheduledTime?: string) {
  return createNotification({
    title: ` ${title}`,
    message: scheduledTime ? `${message}\n\nDijadwalkan: ${scheduledTime}` : message,
    type: 'maintenance',
    priority: 'high',
  });
}