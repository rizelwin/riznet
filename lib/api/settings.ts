import { callEdgeFunction } from './client';
import { createClient } from '@/lib/supabase/client';

// ==================== TYPES ====================

// Tambahkan properties ini ke interface Profile di lib/api/settings.ts

export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  bio?: string;
  website?: string;
  location?: string;
  avatar_url?: string;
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

// ==================== HELPER FUNCTIONS ====================

async function getSession() {
  const supabase = createClient();
  const { data: { session }, error } = await supabase.auth.getSession();
  
  if (error || !session) {
    throw new Error('Unauthorized: Please login again');
  }
  
  return session;
}

async function getCurrentUser() {
  const supabase = createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  
  if (error || !user) {
    throw new Error('Unauthorized: Please login again');
  }
  
  return user;
}

async function authenticatedFetch(
  endpoint: string,
  options: RequestInit & { requireJson?: boolean } = {}
) {
  const session = await getSession();
  const { requireJson = true, ...fetchOptions } = options;
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/${endpoint}`,
    {
      ...fetchOptions,
      headers: {
        'Authorization': `Bearer ${session.access_token}`,
        ...(fetchOptions.headers || {}),
      },
    }
  );
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `Request failed: ${response.status}`);
  }
  
  return requireJson ? response.json() : response;
}

// ==================== PROFILE ====================

export async function getProfile(): Promise<Profile> {
  const supabase = createClient();
  const user = await getCurrentUser();
  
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
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-profile', {
    method: 'PATCH',
    requireAuth: true,
    body: data,
  });
}

// ==================== AVATAR ====================

export async function uploadAvatar(file: File): Promise<{ avatar_url: string }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File must be an image');
  }
  
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('File size must be less than 5MB');
  }
  
  const formData = new FormData();
  formData.append('avatar', file);
  
  return authenticatedFetch('settings-avatar', {
    method: 'POST',
    body: formData,
    headers: {},
  });
}

// ==================== PASSWORD ====================

export async function changePassword(newPassword: string): Promise<{ success: boolean }> {
  if (newPassword.length < 8) {
    throw new Error('Password must be at least 8 characters');
  }
  
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-password', {
    method: 'PATCH',
    requireAuth: true,
    body: { new_password: newPassword },
  });
}

// ==================== NOTIFICATIONS ====================

export async function updateNotifications(data: NotificationSettings): Promise<NotificationSettings> {
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-notifications', {
    method: 'PATCH',
    requireAuth: true,
    body: data,
  });
}

// ==================== APPEARANCE ====================

export async function updateAppearance(data: AppearanceSettings): Promise<AppearanceSettings> {
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-appearance', {
    method: 'PATCH',
    requireAuth: true,
    body: data,
  });
}

// ==================== API KEYS ====================

export async function getApiKeys(): Promise<ApiKey[]> {
  return callEdgeFunction('settings-api-keys', {
    method: 'GET',
    requireAuth: true,
  });
}

export async function createApiKey(name: string): Promise<ApiKey> {
  if (!name || name.trim().length === 0) {
    throw new Error('API key name is required');
  }
  
  return callEdgeFunction('settings-api-keys', {
    method: 'POST',
    requireAuth: true,
    body: { name: name.trim() },
  });
}

export async function revokeApiKey(id: string): Promise<{ success: boolean }> {
  if (!id) {
    throw new Error('API key ID is required');
  }
  
  return callEdgeFunction('settings-api-keys', {
    method: 'DELETE',
    requireAuth: true,
    body: { id },
  });
}

// ==================== SESSIONS ====================

export async function getSessions(): Promise<Session[]> {
  return callEdgeFunction('settings-sessions', {
    method: 'GET',
    requireAuth: true,
  });
}

export async function revokeSession(id: string): Promise<{ success: boolean }> {
  if (!id) {
    throw new Error('Session ID is required');
  }
  
  return callEdgeFunction('settings-sessions', {
    method: 'DELETE',
    requireAuth: true,
    body: { id },
  });
}

export async function revokeAllOtherSessions(): Promise<{ success: boolean }> {
  return callEdgeFunction('settings-sessions', {
    method: 'DELETE',
    requireAuth: true,
    body: { revoke_all: true },
  });
}

// ==================== TEAM ====================

export async function getTeamMembers(): Promise<TeamMember[]> {
  return callEdgeFunction('settings-team', {
    method: 'GET',
    requireAuth: true,
  });
}

export async function inviteTeamMember(email: string, role: string): Promise<TeamMember> {
  if (!email || !email.includes('@')) {
    throw new Error('Valid email is required');
  }
  
  if (!role) {
    throw new Error('Role is required');
  }
  
  return callEdgeFunction('settings-team', {
    method: 'POST',
    requireAuth: true,
    body: { email: email.trim(), role },
  });
}

export async function removeTeamMember(memberId: string): Promise<{ success: boolean }> {
  if (!memberId) {
    throw new Error('Member ID is required');
  }
  
  return callEdgeFunction('settings-team', {
    method: 'DELETE',
    requireAuth: true,
    body: { member_id: memberId },
  });
}

export async function updateTeamMemberRole(memberId: string, role: string): Promise<TeamMember> {
  if (!memberId || !role) {
    throw new Error('Member ID and role are required');
  }
  
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-team', {
    method: 'PATCH',
    requireAuth: true,
    body: { member_id: memberId, role },
  });
}

// ==================== BILLING ====================

export async function verifySubscription(): Promise<Subscription> {
  return callEdgeFunction('settings-verify-subscription', {
    method: 'GET',
    requireAuth: true,
  });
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
  
  return callEdgeFunction('settings-create-payment', {
    method: 'POST',
    requireAuth: true,
    body: data,
  });
}

export async function checkPayment(reference: string): Promise<{ status: string; payment?: any }> {
  if (!reference) {
    throw new Error('Payment reference is required');
  }
  
  return callEdgeFunction('settings-check-payment', {
    method: 'GET',
    requireAuth: true,
    body: { reference },
  });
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
  
  return authenticatedFetch('settings-invoice', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
    requireJson: false,
  });
}

// ==================== PRIVACY ====================

export async function exportData(): Promise<{ download_url: string; expires_at: string }> {
  return callEdgeFunction('settings-privacy', {
    method: 'POST',
    requireAuth: true,
    body: { action: 'export' },
  });
}

export async function deleteAccount(): Promise<{ success: boolean }> {
  return callEdgeFunction('settings-privacy', {
    method: 'POST',
    requireAuth: true,
    body: { action: 'delete' },
  });
}

// ==================== WORKSPACE (ADMIN ONLY) ====================

export async function getWorkspaceSettings(): Promise<any> {
  return callEdgeFunction('settings-workspace', {
    method: 'GET',
    requireAuth: true,
  });
}

export async function updateWorkspaceSettings(data: any): Promise<any> {
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-workspace', {
    method: 'PATCH',
    requireAuth: true,
    body: data,
  });
}

// ==================== SECURITY ====================

export async function getSecuritySettings(): Promise<any> {
  return callEdgeFunction('settings-security', {
    method: 'GET',
    requireAuth: true,
  });
}

export async function updateSecuritySettings(data: any): Promise<any> {
  // ✅ GANTI PUT → PATCH
  return callEdgeFunction('settings-security', {
    method: 'PATCH',
    requireAuth: true,
    body: data,
  });
}

export async function enable2FA(): Promise<{ secret: string; qr_code: string }> {
  return callEdgeFunction('settings-security', {
    method: 'POST',
    requireAuth: true,
    body: { action: 'enable_2fa' },
  });
}

export async function verify2FA(code: string): Promise<{ success: boolean }> {
  if (!code || code.length !== 6) {
    throw new Error('Valid 6-digit code is required');
  }
  
  return callEdgeFunction('settings-security', {
    method: 'POST',
    requireAuth: true,
    body: { action: 'verify_2fa', code },
  });
}

export async function disable2FA(password: string): Promise<{ success: boolean }> {
  if (!password) {
    throw new Error('Password is required to disable 2FA');
  }
  
  return callEdgeFunction('settings-security', {
    method: 'POST',
    requireAuth: true,
    body: { action: 'disable_2fa', password },
  });
}