import { createClient } from '@/lib/supabase/server';
import { FeedbackClient } from './FeedbackClient';

export default async function AdminFeedbackPage() {
  const supabase = await createClient();
  
  const { data: feedbacks } = await supabase
    .from('feedback')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="p-6">
      <FeedbackClient initialFeedbacks={feedbacks || []} />
    </div>
  );
}