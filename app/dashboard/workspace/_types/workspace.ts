// Workspace Enterprise Types
// Standard: ISO 27001, SOC 2, GDPR Compliance

export type WorkspaceRole = 'owner' | 'admin' | 'member' | 'viewer' | 'billing_admin';

export type PermissionLevel = 'read' | 'write' | 'admin' | 'owner';

export type SubscriptionTier = 'free' | 'starter' | 'professional' | 'enterprise' | 'custom';

export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled' | 'unpaid';

export type AuditAction = 
  | 'user.created'
  | 'user.updated'
  | 'user.deleted'
  | 'role.changed'
  | 'permission.granted'
  | 'permission.revoked'
  | 'billing.updated'
  | 'subscription.changed'
  | 'integration.connected'
  | 'integration.disconnected'
  | 'security.setting_changed'
  | 'data.exported'
  | 'data.imported';

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
  domain?: string;
  custom_domain?: string;
  description?: string;
  industry?: string;
  size: '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1000+';
  country: string;
  timezone: string;
  language: string;
  currency: string;
  created_at: string;
  updated_at: string;
  owner_id: string;
  settings: WorkspaceSettings;
}

export interface WorkspaceSettings {
  allow_public_sharing: boolean;
  require_2fa: boolean;
  session_timeout: number; // minutes
  password_policy: PasswordPolicy;
  data_retention_days: number;
  audit_log_retention_days: number;
  ip_whitelist: string[];
  sso_enabled: boolean;
  sso_provider?: 'google' | 'microsoft' | 'okta' | 'custom';
  branding: BrandingSettings;
  notifications: NotificationSettings;
}

export interface PasswordPolicy {
  min_length: number;
  require_uppercase: boolean;
  require_lowercase: boolean;
  require_numbers: boolean;
  require_special_chars: boolean;
  max_age_days?: number;
  prevent_reuse_count?: number;
}

export interface BrandingSettings {
  primary_color: string;
  secondary_color: string;
  logo_url?: string;
  favicon_url?: string;
  custom_css?: string;
}

export interface NotificationSettings {
  email_notifications: boolean;
  push_notifications: boolean;
  slack_notifications: boolean;
  digest_frequency: 'daily' | 'weekly' | 'monthly' | 'never';
  alert_channels: AlertChannel[];
}

export interface AlertChannel {
  id: string;
  type: 'email' | 'slack' | 'webhook' | 'sms';
  name: string;
  endpoint: string;
  events: string[];
  enabled: boolean;
}

export interface TeamMember {
  id: string;
  user_id: string;
  workspace_id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: WorkspaceRole;
  permissions: Permission[];
  status: 'active' | 'pending' | 'suspended' | 'deactivated';
  joined_at: string;
  last_active_at?: string;
  invited_by?: string;
  invited_at?: string;
  department?: string;
  job_title?: string;
}

export interface Permission {
  resource: string;
  actions: PermissionLevel[];
  conditions?: Record<string, any>;
}

export interface Invitation {
  id: string;
  workspace_id: string;
  email: string;
  role: WorkspaceRole;
  invited_by: string;
  invited_at: string;
  expires_at: string;
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  accepted_at?: string;
}

export interface Subscription {
  id: string;
  workspace_id: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  trial_end?: string;
  cancel_at_period_end: boolean;
  canceled_at?: string;
  seats: number;
  seats_used: number;
  price_per_seat: number;
  total_price: number;
  currency: string;
  payment_method?: PaymentMethod;
  features: Feature[];
  addons: Addon[];
  metadata?: Record<string, any>;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank_account' | 'invoice';
  last4?: string;
  brand?: string;
  exp_month?: number;
  exp_year?: number;
  is_default: boolean;
}

export interface Feature {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  limit?: number;
  usage?: number;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface ConnectedApp {
  id: string;
  workspace_id: string;
  provider: string;
  name: string;
  icon_url?: string;
  scopes: string[];
  connected_at: string;
  connected_by: string;
  last_used_at?: string;
  status: 'active' | 'inactive' | 'error';
  metadata?: Record<string, any>;
}

export interface AuditLog {
  id: string;
  workspace_id: string;
  actor_id: string;
  actor_name: string;
  actor_email: string;
  action: AuditAction;
  resource_type: string;
  resource_id?: string;
  resource_name?: string;
  changes?: Record<string, { old: any; new: any }>;
  metadata?: Record<string, any>;
  ip_address: string;
  user_agent: string;
  location?: {
    country: string;
    city: string;
    region: string;
  };
  created_at: string;
}

export interface Session {
  id: string;
  user_id: string;
  workspace_id: string;
  device_type: 'desktop' | 'mobile' | 'tablet';
  browser: string;
  os: string;
  ip_address: string;
  location?: {
    country: string;
    city: string;
  };
  created_at: string;
  last_active_at: string;
  expires_at: string;
  is_current: boolean;
}

export interface AlertConfiguration {
  id: string;
  workspace_id: string;
  name: string;
  description?: string;
  type: 'security' | 'billing' | 'usage' | 'performance' | 'custom';
  severity: 'low' | 'medium' | 'high' | 'critical';
  conditions: AlertCondition[];
  channels: string[]; // Alert channel IDs
  enabled: boolean;
  created_at: string;
  updated_at: string;
  created_by: string;
}

export interface AlertCondition {
  field: string;
  operator: 'gt' | 'lt' | 'eq' | 'neq' | 'contains' | 'threshold';
  value: any;
  duration?: number; // minutes
}

export interface UsageMetrics {
  workspace_id: string;
  period_start: string;
  period_end: string;
  api_calls: number;
  api_calls_limit: number;
  storage_used: number; // bytes
  storage_limit: number; // bytes
  bandwidth_used: number; // bytes
  bandwidth_limit: number; // bytes
  active_users: number;
  active_users_limit: number;
  custom_metrics?: Record<string, { value: number; limit: number }>;
}