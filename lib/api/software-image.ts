export async function fetchSoftwareImage(url: string, id?: string): Promise<{
  imageUrl: string;
  type: 'og' | 'favicon';
  id?: string;
}> {
  const params = new URLSearchParams({ url });
  if (id) params.set('id', id);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/fetch-software-image?${params}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch image');
  }

  return response.json();
}