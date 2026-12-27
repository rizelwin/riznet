'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

async function checkAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('Unauthorized');
  }
  
 const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  if (profile?.role !== 'admin') throw new Error('Forbidden');
  
  return supabase;
}

export async function resolveFeedbackAction(formData: FormData) {
  try {
    const supabase = await checkAdmin();
    
    const id = formData.get('id') as string;
    const response = formData.get('response') as string;

    if (!id || !response) throw new Error('Data tidak lengkap');

    const { error } = await supabase
      .from('feedback')
      .update({ 
        status: 'resolved', 
        admin_response: response,
        updated_at: new Date().toISOString()
      })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/dashboard/admin/feedback');
    return { success: true };

  } catch (error: any) {
    console.error(error);
    return { success: false, message: error.message };
  }
}

export async function deleteFeedbackAction(formData: FormData) {
  try {
    const supabase = await checkAdmin();
    const id = formData.get('id') as string;

    if (!id) throw new Error('ID tidak ditemukan');

    const { error } = await supabase
      .from('feedback')
      .delete()
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/dashboard/admin/feedback');
    return { success: true };

  } catch (error: any) {
    console.error(error);
    return { success: false, message: error.message };
  }
}