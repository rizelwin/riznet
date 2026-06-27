import { createClient } from '@/lib/supabase/client';

export async function callEdgeFunction(
  functionName: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    body?: any;
    requireAuth?: boolean;
  } = {}
) {
  const { method = 'POST', body, requireAuth = false } = options;
  
  const supabase = createClient();
  let headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (requireAuth) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      throw new Error('Authentication required. Please login first.');
    }
    headers['Authorization'] = `Bearer ${session.access_token}`;
  }

  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL not set');
  }

  const url = `${baseUrl}/functions/v1/${functionName}`;
  
  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    let errorMessage = `Function ${functionName} failed`;
    try {
      const error = await response.json();
      errorMessage = error.error || error.message || errorMessage;
    } catch {
      // ignore parse error
    }
    throw new Error(errorMessage);
  }

  return response.json();
}
