'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface SessionLocation {
  city: string;
  country: string;
  country_code: string;
  region: string;
  postal_code: string | null;
  isp: string | null;
  organization: string | null;
  asn: string | null;
  connection_type: string | null;
  latitude: number;
  longitude: number;
  accuracy: number;
}

export interface Session {
  id: string;
  is_current: boolean;
  is_trusted: boolean;
  threat_level: 'low' | 'medium' | 'high' | 'critical';
  device_type: 'desktop' | 'mobile' | 'tablet' | 'smart_tv' | 'wearable' | 'gaming';
  device_brand: string | null;
  device_model: string | null;
  browser: string;
  browser_version: string;
  os: string;
  os_version: string;
  ip_address: string;
  ipv6: string | null;
  location: SessionLocation;
  screen_resolution: string | null;
  language: string;
  timezone: string;
  login_method: 'password' | 'oauth' | '2fa' | 'biometric' | 'api_key';
  created_at: string;
  last_active_at: string;
  expires_at: string;
  session_duration: number;
  requests_count: number;
  data_transferred: string | null;
  user_agent: string;
  token_hash: string;
}

export async function fetchSessions(): Promise<Session[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('last_active_at', { ascending: false });

  if (error) {
    console.error('Error fetching sessions:', error);
    throw new Error('Gagal memuat data sesi.');
  }
  
  return (data as Session[]) || [];
}

export async function revokeSession(sessionId: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('sessions')
    .delete()
    .eq('id', sessionId);

  if (error) throw new Error('Gagal mencabut sesi.');
  revalidatePath('/account/sessions');
  return { success: true };
}

export async function revokeAllOtherSessions() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  const { error } = await supabase
    .from('sessions')
    .delete()
    .eq('user_id', user.id)
    .eq('is_current', false);

  if (error) throw new Error('Gagal mencabut semua sesi lainnya.');
  revalidatePath('/account/sessions');
  return { success: true };
}

export async function toggleSessionTrust(sessionId: string, isTrusted: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('sessions')
    .update({ is_trusted: isTrusted })
    .eq('id', sessionId);

  if (error) throw new Error('Gagal memperbarui status kepercayaan.');
  revalidatePath('/account/sessions');
  return { success: true };
}

export async function captureCurrentSession(method: string) {
  return { success: true };
}