import { createClient } from '@/lib/supabase/client';

const supabase = createClient();

export interface SessionLocation {
  country: string;
  country_code: string;
  region: string;
  city: string;
  postal_code?: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  isp?: string;
  organization?: string;
  asn?: string;
  connection_type?: string;
}

export interface Session {
  id: string;
  user_id: string;
  token_hash: string;
  ip_address: string;
  ipv6?: string;
  user_agent: string;
  browser: string;
  browser_version: string;
  os: string;
  os_version: string;
  device_type: 'desktop' | 'mobile' | 'tablet' | 'smart_tv' | 'wearable' | 'gaming';
  device_brand?: string;
  device_model?: string;
  screen_resolution?: string;
  language: string;
  timezone: string;
  location: SessionLocation;
  created_at: string;
  last_active_at: string;
  expires_at: string;
  is_current: boolean;
  is_trusted: boolean;
  threat_level: 'low' | 'medium' | 'high' | 'critical';
  login_method: 'password' | 'oauth' | '2fa' | 'biometric' | 'api_key';
  session_duration: number;
  requests_count: number;
  data_transferred?: string;
  revoked_at?: string;
}

export interface SessionLog {
  id: string;
  user_id: string;
  session_id: string | null;
  action: 'login' | 'logout' | 'revoke' | 'trust' | 'untrust' | 'failed_login' | 'session_expired';
  ip_address?: string;
  user_agent?: string;
  metadata: Record<string, any>;
  created_at: string;
}

async function invokeSessionsFunction(action: string, body?: any, params?: Record<string, string>) {
  const { data: { session } } = await supabase.auth.getSession();
  
  const searchParams = new URLSearchParams();
  searchParams.set('action', action);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      searchParams.set(key, value);
    });
  }

  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/settings-sessions?${searchParams}`;
  
  const options: RequestInit = {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to execute action');
  }

  return response.json();
}

export async function fetchSessions(): Promise<Session[]> {
  const result = await invokeSessionsFunction('list');
  return result.data || [];
}

export async function createSession(data: {
  token_hash: string;
  ip_address: string;
  user_agent: string;
  login_method: string;
  language?: string;
}): Promise<Session> {
  const result = await invokeSessionsFunction('create', data);
  return result.data;
}

export async function revokeSession(sessionId: string): Promise<void> {
  await invokeSessionsFunction('revoke', { session_id: sessionId });
}

export async function revokeAllOtherSessions(): Promise<void> {
  await invokeSessionsFunction('revoke-all');
}

export async function toggleSessionTrust(sessionId: string, isTrusted: boolean): Promise<void> {
  await invokeSessionsFunction('trust', { session_id: sessionId, is_trusted: isTrusted });
}

export async function updateSessionActivity(
  sessionId: string,
  requestsCount: number,
  dataTransferred?: string
): Promise<void> {
  await invokeSessionsFunction('update-activity', {
    session_id: sessionId,
    requests_count: requestsCount,
    data_transferred: dataTransferred,
  });
}

export async function fetchSessionLogs(limit = 50): Promise<SessionLog[]> {
  const result = await invokeSessionsFunction('logs', undefined, { limit: limit.toString() });
  return result.data || [];
}

export async function captureCurrentSession(loginMethod: string = 'password') {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Not authenticated');

  const ipResponse = await fetch('https://api.ipify.org?format=json');
  const { ip } = await ipResponse.json();

  const tokenHash = `sha256:${session.access_token.substring(0, 32)}`;
  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : 'Unknown';
  const language = typeof navigator !== 'undefined' ? navigator.language : 'en-US';

  return createSession({
    token_hash: tokenHash,
    ip_address: ip,
    user_agent: userAgent,
    login_method: loginMethod,
    language,
  });
}