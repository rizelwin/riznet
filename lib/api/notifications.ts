import { createClient } from '@/lib/supabase/client';

export async function createNotification(data: {
  type?: string;
  title: string;
  message: string;
  link?: string;
  targetUserId?: string;
  priority?: string;
  metadata?: any;
}): Promise<any> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/notifications`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session?.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create notification');
  }

  return response.json();
}