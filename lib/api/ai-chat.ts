export async function chatWithAI(messages: Array<{ role: string; content: string }>): Promise<string> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/ai-chat`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'AI chat failed');
  }

  return response.text();
}
