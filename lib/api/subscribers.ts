export async function getSubscriberCount(): Promise<number> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/subscribers`
  );

  if (!response.ok) throw new Error('Failed to fetch subscriber count');
  const data = await response.json();
  return data.data.count;
}

export async function subscribe(email: string): Promise<void> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/subscribers`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to subscribe');
  }
}