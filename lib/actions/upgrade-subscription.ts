'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface UpgradeResult {
  success: boolean;
  message: string;
  redirectUrl?: string;
  subscriptionId?: string;
}

export async function upgradeSubscription(planId: string): Promise<UpgradeResult> {
  try {
    const supabase = await createClient();
    
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    if (authError || !user) {
      return { 
        success: false, 
        message: 'Silakan login terlebih dahulu untuk upgrade plan.' 
      };
    }

    const { data: existingSub } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .single();

    if (existingSub) {
      const { error: updateError } = await supabase
        .from('subscriptions')
        .update({
          plan_id: planId,
          updated_at: new Date().toISOString(),
          status: 'active',
        })
        .eq('id', existingSub.id);

      if (updateError) {
        console.error('Update subscription error:', updateError);
        return { success: false, message: 'Gagal mengupdate subscription.' };
      }

      revalidatePath('/dashboard');
      revalidatePath('/account/billing');
      
      return {
        success: true,
        message: ' Berhasil upgrade plan!',
        subscriptionId: existingSub.id,
      };
    } else {
      const { data: newSub, error: insertError } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          plan_id: planId,
          status: 'active',
          current_period_start: new Date().toISOString(),
          current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 hari
        })
        .select()
        .single();

      if (insertError) {
        console.error('Insert subscription error:', insertError);
        return { success: false, message: 'Gagal membuat subscription.' };
      }

      revalidatePath('/dashboard');
      revalidatePath('/account/billing');
      
      return {
        success: true,
        message: ' Berhasil berlangganan plan baru!',
        subscriptionId: newSub.id,
      };
    }
  } catch (error) {
    console.error('Upgrade subscription error:', error);
    return { success: false, message: 'Terjadi kesalahan sistem. Silakan coba lagi.' };
  }
}

export async function cancelSubscription(subscriptionId: string): Promise<UpgradeResult> {
  try {
    const supabase = await createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return { success: false, message: 'Unauthorized' };
    }

    const { error } = await supabase
      .from('subscriptions')
      .update({ status: 'cancelled', cancelled_at: new Date().toISOString() })
      .eq('id', subscriptionId)
      .eq('user_id', user.id);

    if (error) {
      return { success: false, message: 'Gagal membatalkan subscription.' };
    }

    revalidatePath('/dashboard');
    revalidatePath('/account/billing');
    
    return { success: true, message: 'Subscription berhasil dibatalkan.' };
  } catch (error) {
    console.error('Cancel subscription error:', error);
    return { success: false, message: 'Terjadi kesalahan sistem.' };
  }
}