import { createClient } from '@/lib/supabase/client';

export async function getSubscriberCount(): Promise<number> {
  const supabase = createClient();
  
  const { data, error } = await supabase.rpc('get_active_subscriber_count');
  
  if (error) {
    console.error('Error fetching subscriber count:', error);
    return 0;
  }
  
  return data || 0;
}

export async function subscribe(email: string, name: string = 'Subscriber') {
  const supabase = createClient();
  
  const { error } = await supabase
    .from('subscribers')
    .insert({ email, name, status: 'active', source: 'website' });

  if (error) throw error;
  return { success: true };
}