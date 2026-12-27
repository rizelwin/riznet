// lib/notifications-client.ts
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

export async function createNotificationClient(options: CreateNotificationOptions) {
  try {
    const response = await fetch('/api/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(options),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      console.error('[Notification Client] Failed:', result.error);
      return { success: false, error: result.error, data: null };
    }

    return { success: true, error: null, data: result.data };
  } catch (error: any) {
    console.error('[Notification Client] Unexpected error:', error);
    return { success: false, error: error.message, data: null };
  }
}


export async function notifyNewArticleClient(title: string, slug: string, excerpt?: string) {
  return createNotificationClient({
    title: `Artikel Baru: ${title}`,
    message: excerpt || `Baca artikel terbaru kami tentang ${title}`,
    link: `/artikel/${slug}`,
    type: 'article_new',
    priority: 'high',
  });
}

export async function notifyArticleUpdateClient(title: string, slug: string, changes?: string) {
  return createNotificationClient({
    title: `Artikel Diperbarui: ${title}`,
    message: changes || `Artikel "${title}" telah diperbarui`,
    link: `/artikel/${slug}`,
    type: 'article_update',
    priority: 'normal',
  });
}

export async function notifySystemAnnouncementClient(title: string, message: string, link?: string) {
  return createNotificationClient({
    title: ` ${title}`,
    message,
    link,
    type: 'system_announcement',
    priority: 'high',
  });
}

export async function notifyPromoClient(title: string, message: string, link: string) {
  return createNotificationClient({
    title: ` ${title}`,
    message,
    link,
    type: 'promo',
    priority: 'high',
  });
}

export async function notifyMaintenanceClient(title: string, message: string, scheduledTime?: string) {
  return createNotificationClient({
    title: ` ${title}`,
    message: scheduledTime ? `${message}\n\nDijadwalkan: ${scheduledTime}` : message,
    type: 'maintenance',
    priority: 'high',
  });
}

export async function notifyNewCommentClient(articleTitle: string, articleSlug: string, commenterName: string) {
  return createNotificationClient({
    title: ` Komentar Baru`,
    message: `${commenterName} mengomentari "${articleTitle}"`,
    link: `/artikel/${articleSlug}#comments`,
    type: 'comment_new',
    priority: 'normal',
  });
}

export async function notifyNewReviewClient(serviceName: string, rating: number, reviewerName: string) {
  const stars = '⭐'.repeat(rating);
  return createNotificationClient({
    title: `⭐ Review Baru: ${stars}`,
    message: `${reviewerName} memberikan review untuk ${serviceName}`,
    link: `/reviews`,
    type: 'review_new',
    priority: 'normal',
  });
}


export const notifyNewArticle = notifyNewArticleClient;
export const notifyArticleUpdate = notifyArticleUpdateClient;
export const notifySystemAnnouncement = notifySystemAnnouncementClient;
export const notifyPromo = notifyPromoClient;
export const notifyMaintenance = notifyMaintenanceClient;
export const notifyNewComment = notifyNewCommentClient;
export const notifyNewReview = notifyNewReviewClient;