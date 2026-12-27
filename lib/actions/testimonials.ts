'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export async function submitWorldTestimonialAction(formData: FormData) {
  try {
    const supabase = await createClient();
    
    const userName = formData.get('user_name') as string;
    const userEmail = formData.get('user_email') as string;
    const rating = parseInt(formData.get('rating') as string);
    const comment = formData.get('comment') as string;
    const deviceModel = formData.get('device_model') as string;
    const serviceType = formData.get('service_type') as string;
    const photos = formData.getAll('photos') as File[];

    if (!userName || userName.trim().length < 2) {
      return { success: false, message: 'Name must be at least 2 characters.' };
    }
    if (!comment || comment.trim().length < 10) {
      return { success: false, message: 'Comment must be at least 10 characters.' };
    }
    if (rating < 1 || rating > 5) {
      return { success: false, message: 'Invalid rating.' };
    }

    const photoUrls: string[] = [];

    for (const photo of photos) {
      if (photo.size > 0) {
        if (photo.size > MAX_FILE_SIZE) {
          return { success: false, message: `File ${photo.name} exceeds 5MB limit.` };
        }
        if (!ALLOWED_TYPES.includes(photo.type)) {
          return { success: false, message: `File ${photo.name} is not a valid image (JPG, PNG, WebP).` };
        }

        const fileExt = photo.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `world-testimonials/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('testimonials')
          .upload(filePath, photo, { cacheControl: '3600', upsert: false });

        if (uploadError) {
          console.error('Upload error:', uploadError);
          return { success: false, message: 'Failed to upload image to storage.' };
        }

        const { data: { publicUrl } } = supabase.storage.from('testimonials').getPublicUrl(filePath);
        photoUrls.push(publicUrl);
      }
    }

    const { error: dbError } = await supabase.from('world_testimonials').insert({
      user_name: userName.trim(),
      user_email: userEmail?.trim() || null,
      rating,
      comment: comment.trim(),
      device_model: deviceModel?.trim() || null,
      service_type: serviceType?.trim() || null,
      photos: photoUrls,
      is_verified: false,
      created_at: new Date().toISOString(),
    });

    if (dbError) {
      console.error('DB error:', dbError);
      return { success: false, message: 'Failed to save testimonial to database.' };
    }

    revalidatePath('/testimonials-world');
    return { success: true, message: 'Testimonial submitted successfully! It will be visible after admin approval.' };
  } catch (error: any) {
    console.error('Submit testimonial error:', error);
    return { success: false, message: 'An unexpected error occurred.' };
  }
}

export async function deleteWorldTestimonialAction(id: string) {
  try {
    const supabase = await createClient();
    
    const { data, error: fetchError } = await supabase
      .from('world_testimonials')
      .select('photos')
      .eq('id', id)
      .single();

    if (!fetchError && data?.photos && Array.isArray(data.photos)) {
      const paths = data.photos.map((url: string) => {
        const parts = url.split('/');
        return `world-testimonials/${parts[parts.length - 1]}`;
      });
      
      if (paths.length > 0) {
        await supabase.storage.from('testimonials').remove(paths);
      }
    }

    const { error: dbError } = await supabase.from('world_testimonials').delete().eq('id', id);
    if (dbError) throw dbError;

    revalidatePath('/testimonials-world');
    revalidatePath('/admin/testimonials');
    return { success: true };
  } catch (error: any) {
    console.error('Delete testimonial error:', error);
    return { success: false, message: error.message };
  }
}