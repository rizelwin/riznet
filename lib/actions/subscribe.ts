'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface SubscribeResult {
  success: boolean;
  isAlreadySubscribed?: boolean;
  message: string;
}

export async function subscribeToNewsletter(email: string, name: string = 'Subscriber'): Promise<SubscribeResult> {
  try {
    const supabase = await createClient();

    const { data: existing } = await supabase
      .from('subscribers')
      .select('id')
      .eq('email', email)
      .single();

    if (existing) {
      return { 
        success: false, 
        isAlreadySubscribed: true,
        message: 'Email ini sudah terdaftar dalam newsletter kami.' 
      };
    }

    const { error } = await supabase
      .from('subscribers')
      .insert({
        email,
        name,
        status: 'active',
        source: 'website_subscribe_page',
        subscribed_at: new Date().toISOString(),
      });

    if (error) {
      console.error('Supabase subscribe error:', error);
      return { success: false, message: 'Gagal memproses langganan. Silakan coba lagi.' };
    }

    revalidatePath('/subscribe');

    return { 
      success: true, 
      message: ' Berhasil berlangganan newsletter!' 
    };
  } catch (err) {
    console.error('Subscribe action error:', err);
    return { success: false, message: 'Terjadi kesalahan sistem. Silakan coba lagi nanti.' };
  }
}