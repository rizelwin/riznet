export async function submitFeedback(data: {
  page_path: string;
  page_title?: string;
  feedback: 'helpful' | 'not-helpful';
  comment?: string;
  user_agent?: string;
  screen_resolution?: string;
}): Promise<void> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/feedback`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to submit feedback');
  }
}