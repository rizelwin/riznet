import { createClient } from '@/lib/supabase/client';
import { postEdgeFunction, getEdgeFunction, callEdgeFunction } from '@/lib/api/edge-function';


export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  bio?: string;
  website?: string;
  location?: string;
  avatar_url?: string;
  provider_avatar_url?: string;
  auth_provider?: string;
  role?: string;
  is_admin?: boolean;
  created_at?: string;
  updated_at?: string;
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
  theme?: 'light' | 'dark' | 'system';
  accent_color?: string;
  font_size?: 'small' | 'medium' | 'large';
  density?: 'compact' | 'comfortable' | 'spacious';
  two_factor_enabled?: boolean;
  plan?: 'free' | 'pro' | 'enterprise';
  plan_status?: 'active' | 'trial' | 'cancelled';
  plan_expires_at?: string | null;
}

export interface UpdateProfileData {
  full_name?: string;
  phone?: string;
  bio?: string;
  website?: string;
  location?: string;
}

export interface AvatarUploadResponse {
  success: boolean;
  avatar_url: string;
  file_name?: string;
  message: string;
}

export interface AvatarDeleteResponse {
  success: boolean;
  avatar_url: string | null;
  message: string;
}

export interface AvatarSyncResponse {
  success: boolean;
  avatar_url: string;
  provider: string;
  message: string;
}

export interface AvatarInfo {
  avatar_url: string | null;
  provider_avatar_url: string | null;
  auth_provider: string | null;
}

export interface NotificationSettings {
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
}

export interface AppearanceSettings {
  theme?: 'light' | 'dark' | 'system';
  accent_color?: string;
  font_size?: 'small' | 'medium' | 'large';
  density?: 'compact' | 'comfortable' | 'spacious';
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  created_at: string;
  last_used_at?: string;
  is_active: boolean;
}

export interface Session {
  id: string;
  user_agent: string;
  ip_address: string;
  created_at: string;
  last_active_at: string;
  is_current: boolean;
}

export interface TeamMember {
  id: string;
  email: string;
  name: string;
  role: string;
  joined_at: string;
  status: 'active' | 'pending' | 'inactive';
}

export interface Subscription {
  id: string;
  plan: string;
  status: 'active' | 'inactive' | 'cancelled';
  current_period_start: string;
  current_period_end: string;
  amount: number;
}

export interface PaymentData {
  invoice_number: string;
  queue_number: string;
  reference: string;
  plan: string;
  amount: number;
  sender_name: string;
  sender_phone: string;
  payment_method: string;
  notes?: string;
}

export interface InvoiceData {
  invoice_number: string;
  customer_name: string;
  customer_email: string;
  items: Array<{
    description: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  tax?: number;
  total: number;
  due_date?: string;
  notes?: string;
}

async function requireAuth() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('Unauthorized: Please login again');
  }
  return user;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  
  if (!session?.access_token) {
    throw new Error('Unauthorized: Please login again');
  }
  
  return {
    'Authorization': `Bearer ${session.access_token}`,
    'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  };
}


export async function getProfile(): Promise<Profile> {
  const user = await requireAuth();
  const supabase = createClient();
  
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();
  
  if (error) {
    console.error('[Settings] Profile fetch error:', error.message);
    throw new Error('Failed to load profile');
  }
  
  return profile as Profile;
}

export async function updateProfile(data: UpdateProfileData): Promise<Profile> {
  return postEdgeFunction('settings-profile', data, { requireAuth: true });
}


export async function uploadAvatar(file: File): Promise<AvatarUploadResponse> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File must be an image');
  }
  
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type. Only JPG, PNG, WebP, and GIF are allowed');
  }
  
  if (file.size > 2 * 1024 * 1024) {
    throw new Error('File size must be less than 2MB');
  }
  
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) {
    throw new Error('Supabase configuration missing');
  }

  const headers = await getAuthHeaders();
  const formData = new FormData();
  formData.append('avatar', file);

  const response = await fetch(
    `${baseUrl}/functions/v1/settings-avatar?action=upload`,
    {
      method: 'POST',
      headers,
      body: formData,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function deleteAvatar(): Promise<AvatarDeleteResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) {
    throw new Error('Supabase configuration missing');
  }

  const headers = await getAuthHeaders();

  const response = await fetch(
    `${baseUrl}/functions/v1/settings-avatar?action=delete`,
    {
      method: 'POST',
      headers,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function syncProviderAvatar(): Promise<AvatarSyncResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) {
    throw new Error('Supabase configuration missing');
  }

  const headers = await getAuthHeaders();

  const response = await fetch(
    `${baseUrl}/functions/v1/settings-avatar?action=sync-provider`,
    {
      method: 'POST',
      headers,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed: ${response.status}`);
  }

  return response.json();
}

export async function getAvatarInfo(): Promise<AvatarInfo> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!baseUrl) {
    throw new Error('Supabase configuration missing');
  }

  const headers = await getAuthHeaders();

  const response = await fetch(
    `${baseUrl}/functions/v1/settings-avatar?action=get`,
    {
      method: 'GET',
      headers,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed: ${response.status}`);
  }

  const result = await response.json();
  return result.data;
}


export async function changePassword(newPassword: string): Promise<{ success: boolean }> {
  if (newPassword.length < 8) {
    throw new Error('Password must be at least 8 characters');
  }
  
  return postEdgeFunction('settings-password', { new_password: newPassword }, { requireAuth: true });
}


export async function updateNotifications(data: NotificationSettings): Promise<NotificationSettings> {
  return postEdgeFunction('settings-notifications', data, { requireAuth: true });
}



export async function updateAppearance(data: AppearanceSettings): Promise<AppearanceSettings> {
  return postEdgeFunction('settings-appearance', data, { requireAuth: true });
}


export async function getApiKeys(): Promise<ApiKey[]> {
  return getEdgeFunction('settings-api-keys', { requireAuth: true });
}

export async function createApiKey(name: string): Promise<ApiKey> {
  if (!name || name.trim().length === 0) {
    throw new Error('API key name is required');
  }
  
  return postEdgeFunction('settings-api-keys', { name: name.trim() }, { requireAuth: true });
}

export async function revokeApiKey(id: string): Promise<{ success: boolean }> {
  if (!id) {
    throw new Error('API key ID is required');
  }
  
  return callEdgeFunction('settings-api-keys', {
    method: 'DELETE',
    body: { id, action: 'revoke' },
    requireAuth: true
  });
}


export async function getSessions(): Promise<Session[]> {
  return getEdgeFunction('settings-sessions', { requireAuth: true });
}

export async function revokeSession(id: string): Promise<{ success: boolean }> {
  if (!id) {
    throw new Error('Session ID is required');
  }
  
  return callEdgeFunction('settings-sessions', {
    method: 'DELETE',
    body: { id },
    requireAuth: true
  });
}

export async function revokeAllOtherSessions(): Promise<{ success: boolean }> {
  return callEdgeFunction('settings-sessions', {
    method: 'DELETE',
    body: { revoke_all: true },
    requireAuth: true
  });
}



export async function getTeamMembers(): Promise<TeamMember[]> {
  return getEdgeFunction('settings-team', { requireAuth: true });
}

export async function inviteTeamMember(email: string, role: string): Promise<TeamMember> {
  if (!email || !email.includes('@')) {
    throw new Error('Valid email is required');
  }
  
  if (!role) {
    throw new Error('Role is required');
  }
  
  return postEdgeFunction('settings-team', { email: email.trim(), role }, { requireAuth: true });
}

export async function removeTeamMember(memberId: string): Promise<{ success: boolean }> {
  if (!memberId) {
    throw new Error('Member ID is required');
  }
  
  return callEdgeFunction('settings-team', {
    method: 'DELETE',
    body: { member_id: memberId },
    requireAuth: true
  });
}

export async function updateTeamMemberRole(memberId: string, role: string): Promise<TeamMember> {
  if (!memberId || !role) {
    throw new Error('Member ID and role are required');
  }
  
  return callEdgeFunction('settings-team', {
    method: 'PATCH',
    body: { member_id: memberId, role },
    requireAuth: true
  });
}


export async function verifySubscription(): Promise<Subscription> {
  return getEdgeFunction('settings-verify-subscription', { requireAuth: true });
}

export async function createPayment(data: PaymentData): Promise<{ payment_id: string; status: string }> {
  const requiredFields = ['invoice_number', 'queue_number', 'reference', 'plan', 'amount', 'sender_name', 'sender_phone', 'payment_method'];
  
  for (const field of requiredFields) {
    if (!data[field as keyof PaymentData]) {
      throw new Error(`${field} is required`);
    }
  }
  
  if (data.amount <= 0) {
    throw new Error('Amount must be greater than 0');
  }
  
  return postEdgeFunction('settings-create-payment', data, { requireAuth: true });
}

export async function checkPayment(reference: string): Promise<{ status: string; payment?: any }> {
  if (!reference) {
    throw new Error('Payment reference is required');
  }
  
  return postEdgeFunction('settings-check-payment', { reference }, { requireAuth: true });
}

export async function generateInvoice(data: InvoiceData): Promise<Blob> {
  if (!data.invoice_number || !data.customer_name || !data.customer_email) {
    throw new Error('Invoice number, customer name, and email are required');
  }
  
  if (!data.items || data.items.length === 0) {
    throw new Error('At least one item is required');
  }
  
  if (data.total <= 0) {
    throw new Error('Total must be greater than 0');
  }
  
  return postEdgeFunction('settings-invoice', data, { requireAuth: true, requireJson: false }) as Promise<Blob>;
}


export async function exportData(): Promise<{ download_url: string; expires_at: string }> {
  return postEdgeFunction('settings-export-data', { action: 'export' }, { requireAuth: true });
}

export async function deleteAccount(): Promise<{ success: boolean }> {
  return postEdgeFunction('settings-delete-account', { action: 'delete' }, { requireAuth: true });
}


export async function getWorkspaceSettings(): Promise<any> {
  return getEdgeFunction('settings-workspace', { requireAuth: true });
}

export async function updateWorkspaceSettings(data: any): Promise<any> {
  return postEdgeFunction('settings-workspace', data, { requireAuth: true });
}


export async function getSecuritySettings(): Promise<any> {
  return getEdgeFunction('settings-security', { requireAuth: true });
}

export async function updateSecuritySettings(data: any): Promise<any> {
  return postEdgeFunction('settings-security', data, { requireAuth: true });
}

export async function enable2FA(): Promise<{ secret: string; qr_code: string }> {
  return postEdgeFunction('settings-security', { action: 'enable_2fa' }, { requireAuth: true });
}

export async function verify2FA(code: string): Promise<{ success: boolean }> {
  if (!code || code.length !== 6) {
    throw new Error('Valid 6-digit code is required');
  }
  
  return postEdgeFunction('settings-security', { action: 'verify_2fa', code }, { requireAuth: true });
}

export async function disable2FA(password: string): Promise<{ success: boolean }> {
  if (!password) {
    throw new Error('Password is required to disable 2FA');
  }
  
  return postEdgeFunction('settings-security', { action: 'disable_2fa', password }, { requireAuth: true });
}