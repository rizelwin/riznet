import { createClient } from '@/lib/supabase/client';

const ANON_TOKEN_KEY = 'anon_comment_session_token';

const getAnonToken = () => {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(ANON_TOKEN_KEY);
  } catch {
    return null;
  }
};

export interface EdgeFunctionOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: any;
  requireAuth?: boolean;
  optionalAuth?: boolean;
  requireJson?: boolean;
  timeout?: number;
  signal?: AbortSignal;
}

export class EdgeFunctionError extends Error {
  public status: number;
  public details: any;

  constructor(message: string, status: number, details?: any) {
    super(message);
    this.name = 'EdgeFunctionError';
    this.status = status;
    this.details = details;
  }
}

export async function callEdgeFunction<T = any>(
  functionName: string,
  options: EdgeFunctionOptions = {}
): Promise<T> {
  const {
    method = 'POST',
    body,
    requireAuth = false,
    optionalAuth = false,
    requireJson = true,
    timeout = 30000,
    signal,
  } = options;

  const supabase = createClient();

  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_SUPABASE_ANON_KEY not set in environment variables');
  }

  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) {
    throw new Error('NEXT_PUBLIC_SUPABASE_URL not set in environment variables');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': apiKey,
  };

  const anonToken = getAnonToken();
  if (anonToken) {
    headers['x-session-token'] = anonToken;
  }

  let hasAuthToken = false;

  if (requireAuth || optionalAuth) {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (requireAuth && (error || !session)) {
        throw new EdgeFunctionError(
          'Authentication required. Please login first.',
          401
        );
      }
      
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
        hasAuthToken = true;
        console.log('[EdgeFunction] Auth token attached for:', functionName);
      } else {
        console.warn('[EdgeFunction] No access token found in session for:', functionName);
      }
    } catch (err: any) {
      if (err instanceof EdgeFunctionError) throw err;
      throw new EdgeFunctionError(
        'Failed to get session. Please login again.',
        401,
        err
      );
    }
  }

  const url = `${baseUrl}/functions/v1/${functionName}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  const combinedSignal = signal || controller.signal;

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: combinedSignal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorMessage = `Edge Function "${functionName}" failed with status ${response.status}`;
      let errorDetails: any = null;

      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.message || errorMessage;
        errorDetails = errorData;
      } catch {
        try {
          const textError = await response.text();
          if (textError) {
            errorMessage = textError;
          }
        } catch {
        }
      }

      console.error('[EdgeFunction] Request failed:', { 
        url, 
        status: response.status, 
        hasAuthToken,
        error: errorMessage 
      });

      throw new EdgeFunctionError(errorMessage, response.status, errorDetails);
    }

    const newToken = response.headers.get('x-set-session-token');
    if (newToken) {
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(ANON_TOKEN_KEY, newToken);
        } catch {
        }
      }
    }

    if (!requireJson) {
      return response.blob() as Promise<T>;
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text();
      if (!text) {
        return { success: true } as T;
      }
      throw new EdgeFunctionError(
        `Expected JSON response but got ${contentType}`,
        response.status
      );
    }

    return response.json() as Promise<T>;
  } catch (error: any) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new EdgeFunctionError(
        `Edge Function "${functionName}" timed out after ${timeout}ms`,
        408
      );
    }

    if (error instanceof EdgeFunctionError) {
      throw error;
    }

    throw new EdgeFunctionError(
      error.message || `Failed to call Edge Function "${functionName}"`,
      0,
      error
    );
  }
}

export async function getEdgeFunction<T = any>(
  functionName: string,
  options: Omit<EdgeFunctionOptions, 'method' | 'body'> = {}
): Promise<T> {
  return callEdgeFunction<T>(functionName, { ...options, method: 'GET' });
}

export async function postEdgeFunction<T = any>(
  functionName: string,
  body: any,
  options: Omit<EdgeFunctionOptions, 'method' | 'body'> = {}
): Promise<T> {
  return callEdgeFunction<T>(functionName, { ...options, method: 'POST', body });
}

export async function patchEdgeFunction<T = any>(
  functionName: string,
  body: any,
  options: Omit<EdgeFunctionOptions, 'method' | 'body'> = {}
): Promise<T> {
  return callEdgeFunction<T>(functionName, { ...options, method: 'PATCH', body });
}

export async function deleteEdgeFunction<T = any>(
  functionName: string,
  options: Omit<EdgeFunctionOptions, 'method' | 'body'> = {}
): Promise<T> {
  return callEdgeFunction<T>(functionName, { ...options, method: 'DELETE' });
}