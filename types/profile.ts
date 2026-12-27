import type { UserRole } from "./permission";
import type { User } from '@supabase/supabase-js';

export type AuthProvider = 'email' | 'google' | 'facebook' | 'github' | 'apple' | 'twitter' | 'discord';

export type AvatarFileType = 'image/jpeg' | 'image/jpg' | 'image/png' | 'image/webp' | 'image/gif';

export interface AvatarConfig {
  maxSize: number;
  allowedTypes: AvatarFileType[];
  allowedExtensions: string[];
  maxWidth: number;
  maxHeight: number;
  defaultPath: string;
  bucketName: string;
  folderPath: string;
}

export interface AvatarUploadOptions {
  file: File;
  compress?: boolean;
  quality?: number;
  maxWidth?: number;
  maxHeight?: number;
}

export interface AvatarUploadResult {
  success: boolean;
  avatar_url: string;
  file_name?: string;
  file_size?: number;
  message: string;
}

export interface AvatarDeleteResult {
  success: boolean;
  avatar_url: string | null;
  message: string;
}

export interface AvatarSyncResult {
  success: boolean;
  avatar_url: string;
  provider: AuthProvider;
  message: string;
}

export interface AvatarInfo {
  avatar_url: string | null;
  provider_avatar_url: string | null;
  auth_provider: AuthProvider | null;
  has_custom_avatar: boolean;
  last_updated: string | null;
}

export const AVATAR_CONFIG: AvatarConfig = {
  maxSize: 2 * 1024 * 1024,
  allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'],
  allowedExtensions: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
  maxWidth: 1024,
  maxHeight: 1024,
  defaultPath: '/placeholder-avatar.webp',
  bucketName: 'user-data',
  folderPath: 'avatars',
};

export const PROVIDER_CONFIG: Record<AuthProvider, {
  name: string;
  color: string;
  icon: string;
  supportsAvatar: boolean;
}> = {
  email: {
    name: 'Email',
    color: 'bg-green-500/10 text-green-500 border-green-500/20',
    icon: 'mail',
    supportsAvatar: false,
  },
  google: {
    name: 'Google',
    color: 'bg-red-500/10 text-red-500 border-red-500/20',
    icon: 'chrome',
    supportsAvatar: true,
  },
  facebook: {
    name: 'Facebook',
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    icon: 'facebook',
    supportsAvatar: true,
  },
  github: {
    name: 'GitHub',
    color: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
    icon: 'github',
    supportsAvatar: true,
  },
  apple: {
    name: 'Apple',
    color: 'bg-black/10 text-black border-black/20',
    icon: 'apple',
    supportsAvatar: false,
  },
  twitter: {
    name: 'Twitter',
    color: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
    icon: 'twitter',
    supportsAvatar: true,
  },
  discord: {
    name: 'Discord',
    color: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    icon: 'message-circle',
    supportsAvatar: true,
  },
};

export function getUserDisplayName(user: User | null, profile?: UserProfile | null): string {
  if (!user) return 'User';
  
  return (
    profile?.full_name ||
    (user.user_metadata?.full_name as string) ||
    (user.user_metadata?.name as string) ||
    user.email?.split('@')[0] ||
    'User'
  );
}

export interface UserProfile {
  id: string;
  email: string;
  username?: string | null;
  full_name?: string | null;
  avatar_url?: string | null;
  provider_avatar_url?: string | null;
  auth_provider?: AuthProvider | null;
  role: UserRole;
  is_admin?: boolean;
  email_verified?: boolean;
  two_factor_enabled?: boolean;
  created_at: string;
  updated_at: string;
  last_sign_in_at?: string | null;
  deleted_at?: string | null;
  banned_at?: string | null;
  suspended_at?: string | null;

  provider?: string | null;
  provider_id?: string | null;
  identities?: string[] | null;

  phone?: string | null;
  bio?: string | null;
  website?: string | null;
  location?: string | null;
  address?: string | null;
  country?: string | null;
  city?: string | null;
  postal_code?: string | null;

  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
  notification_sound?: boolean;

  theme?: "light" | "dark" | "system";
  accent_color?: string;
  font_size?: "small" | "medium" | "large";
  density?: "compact" | "comfortable" | "spacious";
  language?: string;
  timezone?: string;

  plan?: "free" | "pro" | "enterprise" | null;
  plan_status?: "active" | "trial" | "cancelled" | "expired" | "past_due" | null;
  plan_expires_at?: string | null;
  plan_started_at?: string | null;
  subscription_id?: string | null;
  payment_method?: string | null;

  followers_count?: number;
  following_count?: number;
  posts_count?: number;
  reputation?: number;
  is_verified?: boolean;
  verified_at?: string | null;

  metadata?: Record<string, any> | null;
  tags?: string[] | null;

  data_export_requested_at?: string | null;
  data_export_completed_at?: string | null;
  account_deletion_requested_at?: string | null;
  gdpr_consent_given_at?: string | null;
  marketing_consent_given_at?: string | null;
}

export type ProfileUpdate = Partial<
  Omit<
    UserProfile,
    | "id"
    | "email"
    | "created_at"
    | "role"
    | "provider"
    | "provider_id"
    | "deleted_at"
    | "banned_at"
    | "suspended_at"
    | "is_verified"
    | "verified_at"
  >
>;

export type ProfileCreate = Omit<
  UserProfile,
  | "created_at"
  | "updated_at"
  | "last_sign_in_at"
  | "deleted_at"
  | "banned_at"
  | "suspended_at"
  | "followers_count"
  | "following_count"
  | "posts_count"
  | "reputation"
  | "is_verified"
  | "verified_at"
  | "metadata"
  | "data_export_requested_at"
  | "data_export_completed_at"
  | "account_deletion_requested_at"
> & {
  id?: string;
};

export interface ProfileResponse {
  profile: UserProfile | null;
  error?: string;
  success?: boolean;
}

export interface ProfileListResponse {
  profiles: UserProfile[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: string;
  timezone?: string;
  notifications: {
    email: boolean;
    push: boolean;
    sms?: boolean;
    marketing?: boolean;
    security?: boolean;
    sound?: boolean;
  };
  appearance?: {
    accent_color?: string;
    font_size?: "small" | "medium" | "large";
    density?: "compact" | "comfortable" | "spacious";
  };
}

export interface UserStats {
  loginCount: number;
  lastLoginAt: string;
  createdAt: string;
  updatedAt?: string;
  totalSessions?: number;
  failedLoginAttempts?: number;
  lastFailedLoginAt?: string | null;
}

export interface UserActivityStats {
  totalPosts?: number;
  totalComments?: number;
  totalLikes?: number;
  totalShares?: number;
  totalViews?: number;
  totalDownloads?: number;
  lastActiveAt?: string | null;
  streakDays?: number;
}

export interface ProfileApiResponse {
  id: string;
  email: string;
  username?: string | null;
  full_name?: string | null;
  avatar_url?: string | null;
  provider_avatar_url?: string | null;
  auth_provider?: AuthProvider | null;
  role?: string;
  is_admin?: boolean;
  email_verified?: boolean;
  two_factor_enabled?: boolean;
  created_at?: string;
  updated_at?: string;
  last_sign_in_at?: string | null;
  deleted_at?: string | null;
  banned_at?: string | null;
  suspended_at?: string | null;
  provider?: string | null;
  provider_id?: string | null;
  phone?: string | null;
  bio?: string | null;
  website?: string | null;
  location?: string | null;
  address?: string | null;
  country?: string | null;
  city?: string | null;
  postal_code?: string | null;
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
  notification_sound?: boolean;
  theme?: string;
  accent_color?: string;
  font_size?: string;
  density?: string;
  language?: string;
  timezone?: string;
  plan?: string | null;
  plan_status?: string | null;
  plan_expires_at?: string | null;
  plan_started_at?: string | null;
  subscription_id?: string | null;
  payment_method?: string | null;
  followers_count?: number;
  following_count?: number;
  posts_count?: number;
  reputation?: number;
  is_verified?: boolean;
  verified_at?: string | null;
  metadata?: Record<string, any> | null;
  tags?: string[] | null;
  data_export_requested_at?: string | null;
  data_export_completed_at?: string | null;
  account_deletion_requested_at?: string | null;
  gdpr_consent_given_at?: string | null;
  marketing_consent_given_at?: string | null;
}

export interface AdminProfileView extends UserProfile {
  last_ip?: string | null;
  last_user_agent?: string | null;
  total_logins?: number;
  failed_login_attempts?: number;
  is_online?: boolean;
  online_since?: string | null;
  notes?: string | null;
  flagged_reason?: string | null;
  flagged_at?: string | null;
}

export interface ProfileFilter {
  role?: UserRole | UserRole[];
  is_admin?: boolean;
  is_verified?: boolean;
  plan?: "free" | "pro" | "enterprise";
  plan_status?: "active" | "trial" | "cancelled" | "expired" | "past_due";
  email_verified?: boolean;
  banned?: boolean;
  suspended?: boolean;
  deleted?: boolean;
  auth_provider?: AuthProvider | AuthProvider[];
  has_custom_avatar?: boolean;
  search?: string;
  created_after?: string;
  created_before?: string;
  last_login_after?: string;
  last_login_before?: string;
}

export interface ProfileSort {
  field: keyof UserProfile;
  direction: "asc" | "desc";
}

export function isUserProfile(data: any): data is UserProfile {
  return (
    data &&
    typeof data === "object" &&
    typeof data.id === "string" &&
    typeof data.email === "string" &&
    typeof data.role === "string" &&
    typeof data.created_at === "string" &&
    typeof data.updated_at === "string"
  );
}

export function isAdminProfile(profile: UserProfile | null): boolean {
  if (!profile) return false;
  return (
    profile.is_admin === true ||
    profile.role === "admin" ||
    profile.role === "super_admin"
  );
}

export function isProfileActive(profile: UserProfile | null): boolean {
  if (!profile) return false;
  return (
    !profile.deleted_at &&
    !profile.banned_at &&
    !profile.suspended_at
  );
}

export function isProfileVerified(profile: UserProfile | null): boolean {
  if (!profile) return false;
  return profile.email_verified === true || profile.is_verified === true;
}

export function hasActiveSubscription(profile: UserProfile | null): boolean {
  if (!profile) return false;
  return (
    profile.plan !== null &&
    profile.plan !== "free" &&
    profile.plan_status === "active"
  );
}

export function getProfileDisplayName(profile: UserProfile | null): string {
  if (!profile) return "Unknown User";
  return profile.full_name || profile.username || profile.email || "Unknown User";
}

export function getProfileInitials(profile: UserProfile | null): string {
  if (!profile) return "??";
  const name = profile.full_name || profile.username || profile.email || "";
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "??";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function getProfileAvatarUrl(
  profile: UserProfile | null,
  fallback?: string
): string {
  if (profile?.avatar_url) return profile.avatar_url;
  return fallback || AVATAR_CONFIG.defaultPath;
}

export function hasCustomAvatar(profile: UserProfile | null): boolean {
  if (!profile?.avatar_url) return false;
  return (
    profile.avatar_url !== profile.provider_avatar_url &&
    profile.avatar_url.includes(`/${AVATAR_CONFIG.bucketName}/`)
  );
}

export function getAuthProviderConfig(provider: AuthProvider | null | undefined) {
  if (!provider) return PROVIDER_CONFIG.email;
  return PROVIDER_CONFIG[provider] || PROVIDER_CONFIG.email;
}

export function isValidAvatarFile(file: File): { valid: boolean; error?: string } {
  if (!file.type.startsWith('image/')) {
    return { valid: false, error: 'File must be an image' };
  }

  if (!AVATAR_CONFIG.allowedTypes.includes(file.type as AvatarFileType)) {
    return { 
      valid: false, 
      error: `Invalid file type. Allowed: ${AVATAR_CONFIG.allowedExtensions.join(', ')}` 
    };
  }

  if (file.size > AVATAR_CONFIG.maxSize) {
    const maxSizeMB = AVATAR_CONFIG.maxSize / (1024 * 1024);
    return { 
      valid: false, 
      error: `File size must be less than ${maxSizeMB}MB` 
    };
  }

  return { valid: true };
}

export function getAvatarExtension(file: File): string {
  const typeMap: Record<string, string> = {
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };
  return typeMap[file.type] || 'jpg';
}

export function generateAvatarPath(userId: string, file: File): string {
  const ext = getAvatarExtension(file);
  const timestamp = Date.now();
  const uuid = crypto.randomUUID();
  return `${AVATAR_CONFIG.folderPath}/${userId}/${timestamp}_${uuid}.${ext}`;
}

export function extractAvatarPathFromUrl(url: string): string | null {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/');
    const bucketIndex = pathParts.indexOf(AVATAR_CONFIG.bucketName);
    if (bucketIndex === -1) return null;
    return pathParts.slice(bucketIndex + 1).join('/');
  } catch {
    return null;
  }
}

export function isAvatarFromProvider(profile: UserProfile | null): boolean {
  if (!profile) return false;
  if (!profile.avatar_url) return false;
  if (profile.auth_provider === 'email') return false;
  return profile.avatar_url === profile.provider_avatar_url;
}

export function getProviderAvatarUrl(profile: UserProfile | null): string | null {
  if (!profile) return null;
  return profile.provider_avatar_url || null;
}

export function canSyncProviderAvatar(profile: UserProfile | null): boolean {
  if (!profile) return false;
  if (!profile.auth_provider) return false;
  if (profile.auth_provider === 'email') return false;
  return PROVIDER_CONFIG[profile.auth_provider]?.supportsAvatar || false;
}

export const DEFAULT_USER_PREFERENCES: UserPreferences = {
  theme: "system",
  language: "id",
  timezone: "Asia/Jakarta",
  notifications: {
    email: true,
    push: true,
    sms: false,
    marketing: false,
    security: true,
    sound: true,
  },
  appearance: {
    accent_color: "#00d4aa",
    font_size: "medium",
    density: "comfortable",
  },
};

export const DEFAULT_USER_PROFILE: Partial<UserProfile> = {
  role: "user",
  is_admin: false,
  email_verified: false,
  two_factor_enabled: false,
  auth_provider: "email",
  email_notifications: true,
  sms_notifications: false,
  push_notifications: true,
  marketing_emails: false,
  security_alerts: true,
  notification_sound: true,
  theme: "system",
  font_size: "medium",
  density: "comfortable",
  language: "id",
  timezone: "Asia/Jakarta",
  plan: "free",
  plan_status: "active",
  followers_count: 0,
  following_count: 0,
  posts_count: 0,
  reputation: 0,
  is_verified: false,
};

export function validateProfileUpdate(
  data: ProfileUpdate
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (data.username !== undefined && data.username !== null) {
    if (data.username.length < 3 || data.username.length > 30) {
      errors.push("Username must be between 3 and 30 characters");
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(data.username)) {
      errors.push("Username can only contain letters, numbers, underscores, and hyphens");
    }
  }

  if (data.full_name !== undefined && data.full_name !== null && data.full_name.length > 100) {
    errors.push("Full name must be less than 100 characters");
  }

  if (data.bio !== undefined && data.bio !== null && data.bio.length > 500) {
    errors.push("Bio must be less than 500 characters");
  }

  if (data.phone !== undefined && data.phone) {
    if (!/^\+?[1-9]\d{1,14}$/.test(data.phone)) {
      errors.push("Invalid phone number format");
    }
  }

  if (data.website !== undefined && data.website) {
    try {
      new URL(data.website);
    } catch {
      errors.push("Invalid website URL");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validateAvatarUpload(file: File): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!file) {
    errors.push("No file selected");
    return { valid: false, errors };
  }

  if (!file.type.startsWith('image/')) {
    errors.push("File must be an image");
  }

  if (!AVATAR_CONFIG.allowedTypes.includes(file.type as AvatarFileType)) {
    errors.push(`Invalid file type. Allowed: ${AVATAR_CONFIG.allowedExtensions.join(', ')}`);
  }

  if (file.size > AVATAR_CONFIG.maxSize) {
    const maxSizeMB = AVATAR_CONFIG.maxSize / (1024 * 1024);
    errors.push(`File size must be less than ${maxSizeMB}MB`);
  }

  if (file.size === 0) {
    errors.push("File is empty");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}