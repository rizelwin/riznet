'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const SubmitReviewSchema = z.object({
  user_name: z.string().min(2).max(50),
  user_email: z.string().email().optional().or(z.literal('')),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10).max(1000),
  device_type: z.string().optional(),
  page_path: z.string().optional(),
  service_id: z.string().optional(),
});

export async function submitReviewAction(formData: FormData) {
  const supabase = await createClient();
  
  const { data: setting } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'reviews_enabled')
    .single();

  if (!setting?.value?.enabled) {
    return { success: false, message: 'Fitur review sedang dinonaktifkan.' };
  }

  const rawData = {
    user_name: formData.get('user_name'),
    user_email: formData.get('user_email'),
    rating: Number(formData.get('rating')),
    comment: formData.get('comment'),
    device_type: formData.get('device_type'),
    page_path: formData.get('page_path'),
    service_id: formData.get('service_id'),
  };

  const validatedData = SubmitReviewSchema.parse(rawData);

  try {
    const { error } = await supabase.from('reviews').insert({
      user_name: validatedData.user_name,
      user_email: validatedData.user_email || null,
      rating: validatedData.rating,
      comment: validatedData.comment,
      device_type: validatedData.device_type || 'Unknown',
      page_path: validatedData.page_path || '/',
      service_id: validatedData.service_id || null,
      status: 'pending',
    });

    if (error) throw error;

    revalidatePath('/reviews');
    return { success: true, message: 'Review berhasil dikirim! Menunggu persetujuan admin.' };
  } catch (error: any) {
    console.error('Submit Review Error:', error);
    return { success: false, message: error.message || 'Gagal mengirim review.' };
  }
}

export async function voteReviewAction(reviewId: string, value: boolean) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  try {
    const { error } = await supabase.from('review_votes').insert({
      review_id: reviewId,
      user_id: user?.id || null,
      value: value,
    });

    if (error) {
      if (error.code === '23505') {
        return { success: false, message: 'Anda sudah memberikan vote pada review ini.' };
      }
      throw error;
    }

    revalidatePath('/reviews');
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateReviewStatusAction(reviewId: string, status: 'approved' | 'rejected' | 'spam', reason?: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { success: false, message: 'Unauthorized' };

  try {
    const { error } = await supabase
      .from('reviews')
      .update({
        status,
        reviewed_at: new Date().toISOString(),
        reviewed_by: user.id,
        rejection_reason: status === 'rejected' ? reason : null,
      })
      .eq('id', reviewId);

    if (error) throw error;

    revalidatePath('/dashboard/admin/reviews');
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function deleteReviewAction(reviewId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { success: false, message: 'Unauthorized' };

  try {
    const { error } = await supabase.from('reviews').delete().eq('id', reviewId);
    if (error) throw error;

    revalidatePath('/dashboard/admin/reviews');
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function toggleReviewsSettingAction(isEnabled: boolean) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return { success: false, message: 'Unauthorized' };

  try {
    const { error } = await supabase
      .from('site_settings')
      .upsert({
        key: 'reviews_enabled',
        value: { enabled: isEnabled },
        updated_at: new Date().toISOString()
      });

    if (error) throw error;

    revalidatePath('/dashboard/admin/settings');
    revalidatePath('/reviews');
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}