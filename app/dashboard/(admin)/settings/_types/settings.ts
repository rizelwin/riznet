// ============================================================================
// Enterprise Settings Types
// Standard: ISO 27001, SOC 2, GDPR Compliant
// ============================================================================

export type AdminSettingsTab = 
  | "workspace" | "team" | "domains" | "branding"
  | "roles" | "sso" | "ip-whitelist"
  | "system" | "features" | "maintenance" | "backup"
  | "performance" | "audit" | "alerts"
  | "api" | "webhooks" | "integrations"
  | "billing" | "invoices" | "usage"
  | "retention" | "compliance" | "templates";

export type WorkspaceRole = 'owner' | 'admin' | 'member' | 'viewer' | 'billing_admin';
export type SubscriptionTier = 'free' | 'starter' | 'professional' | 'enterprise';
export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled' | 'unpaid';
export type AuditAction = 
  | 'user.created' | 'user.updated' | 'user.deleted'
  | 'role.changed' | 'permission.granted' | 'permission.revoked'
  | 'billing.updated' | 'subscription.changed'
  | 'integration.connected' | 'integration.disconnected'
  | 'security.setting_changed' | 'data.exported' | 'data.imported';

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  name?: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  website?: string;
  location?: string;
  role?: string;
  workspace_id?: string;
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
  theme?: "light" | "dark" | "system";
  accent_color?: string;
  font_size?: "small" | "medium" | "large";
  plan?: SubscriptionTier;
  plan_status?: SubscriptionStatus;
  plan_expires_at?: string | null;
  two_factor_enabled?: boolean;
  created_at?: string;
  last_login_at?: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
  domain?: string;
  custom_domain?: string;
  description?: string;
  industry?: string;
  size?: '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1000+';
  country?: string;
  timezone?: string;
  created_at?: string;
  settings?: WorkspaceSettings;
}

export interface WorkspaceSettings {
  allow_public_sharing: boolean;
  require_2fa: boolean;
  session_timeout: number;
  data_retention_days: number;
  ip_whitelist: string[];
}

export interface TeamMember {
  id: string;
  user_id: string;
  workspace_id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: WorkspaceRole;
  status: 'active' | 'pending' | 'suspended' | 'deactivated';
  joined_at: string;
  last_active_at?: string;
  department?: string;
  job_title?: string;
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  suffix: string;
  created_at: string;
  last_used_at?: string;
  permissions?: string[];
}

export interface Session {
  id: string;
  browser: string;
  os: string;
  device: 'desktop' | 'mobile' | 'tablet';
  location: string;
  ip_address?: string;
  last_active: string;
  current: boolean;
}

export interface AuditLog {
  id: string;
  actor_id: string;
  actor_name: string;
  actor_email?: string;
  action: AuditAction | string;
  resource_type: string;
  resource_id?: string;
  resource_name?: string;
  changes?: Record<string, any>;
  ip_address: string;
  user_agent?: string;
  location?: { country: string; city: string };
  created_at: string;
}

export interface ConnectedApp {
  id: string;
  provider: string;
  name: string;
  icon_url?: string;
  scopes: string[];
  connected_at: string;
  last_used_at?: string;
  status: 'active' | 'inactive' | 'error';
}

export interface AlertConfig {
  id: string;
  name: string;
  description?: string;
  type: 'security' | 'billing' | 'usage' | 'performance';
  severity: 'low' | 'medium' | 'high' | 'critical';
  conditions: AlertCondition[];
  channels: string[];
  enabled: boolean;
  created_at: string;
}

export interface AlertCondition {
  field: string;
  operator: 'gt' | 'lt' | 'eq' | 'neq' | 'contains' | 'threshold';
  value: any;
  duration?: number;
}

export interface Subscription {
  id: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  trial_end?: string;
  cancel_at_period_end: boolean;
  seats: number;
  seats_used: number;
  price_per_seat: number;
  total_price: number;
  currency: string;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  amount: number;
  currency: string;
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectible';
  due_date?: string;
  paid_at?: string;
  pdf_url?: string;
  created_at: string;
}

export interface UsageMetric {
  id: string;
  period_start: string;
  period_end: string;
  api_calls: number;
  api_calls_limit: number;
  storage_used_bytes: number;
  storage_limit_bytes: number;
  bandwidth_used_bytes: number;
  bandwidth_limit_bytes: number;
  active_users: number;
  active_users_limit: number;
}

export interface DataRetentionPolicy {
  id: string;
  data_type: string;
  retention_days: number;
  auto_delete: boolean;
  archive_before_delete: boolean;
  enabled: boolean;
}

export interface ComplianceReport {
  id: string;
  report_type: 'gdpr' | 'soc2' | 'iso27001' | 'hipaa' | 'pci_dss' | 'custom';
  title: string;
  generated_at: string;
  valid_until?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  pdf_url?: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  key: string;
  subject: string;
  body_html: string;
  body_text?: string;
  variables: string[];
  is_default: boolean;
}

export interface FeatureFlag {
  id: string;
  name: string;
  key: string;
  description?: string;
  enabled: boolean;
  rollout_percentage: number;
  conditions?: Record<string, any>;
}

export interface Webhook {
  id: string;
  name: string;
  url: string;
  secret?: string;
  events: string[];
  active: boolean;
  failure_count: number;
  last_triggered_at?: string;
}

export interface Domain {
  id: string;
  domain: string;
  ssl_status: 'pending' | 'provisioning' | 'active' | 'failed';
  dns_verified: boolean;
  is_primary: boolean;
  verified_at?: string;
}

export interface Branding {
  id: string;
  logo_url?: string;
  favicon_url?: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  custom_css?: string;
}

export interface SSOConfiguration {
  id: string;
  provider: 'google' | 'microsoft' | 'okta' | 'custom' | 'saml';
  enabled: boolean;
  client_id?: string;
  metadata_url?: string;
  auto_provision: boolean;
  default_role: WorkspaceRole;
}

export interface IPWhitelistEntry {
  id: string;
  ip_address: string;
  cidr_range?: string;
  description?: string;
  enabled: boolean;
}

export interface MaintenanceWindow {
  id: string;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  status: 'scheduled' | 'active' | 'completed' | 'cancelled';
  notify_users: boolean;
}

export interface Backup {
  id: string;
  name: string;
  storage_url?: string;
  size_bytes?: number;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  backup_type: 'manual' | 'scheduled' | 'auto';
  retention_days: number;
  expires_at?: string;
  created_at: string;
  completed_at?: string;
}