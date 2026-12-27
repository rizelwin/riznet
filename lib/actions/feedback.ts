'use server';

import { createClient } from '@/lib/supabase/server'; // Pastikan path ini sesuai dengan struktur project Anda
import { z } from 'zod';

const FeedbackSchema = z.object({
  page_path: z.string().min(1),
  page_title: z.string().optional(),
  feedback: z.enum(['helpful', 'not-helpful']),
  comment: z.string().max(500).optional(),
  user_agent: z.string().optional(),
  screen_resolution: z.string().optional(),
});

export async function submitFeedback(data: unknown) {
  try {
    const validatedData = FeedbackSchema.parse(data);

    const supabase = await createClient();

    const { error } = await supabase
      .from('feedback')
      .insert({
        page_path: validatedData.page_path,
        page_title: validatedData.page_title,
        feedback_type: validatedData.feedback,
        comment: validatedData.comment || null,
        user_agent: validatedData.user_agent || null,
        screen_resolution: validatedData.screen_resolution || null,
      });

    if (error) {
      console.error('Supabase feedback error:', error);
      return { success: false, message: 'Gagal menyimpan feedback.' };
    }

    return { success: true, message: 'Feedback berhasil dikirim!' };

  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, message: 'Data tidak valid.' };
    }
    
    console.error('Unexpected feedback error:', error);
    return { success: false, message: 'Terjadi kesalahan sistem.' };
  }
}