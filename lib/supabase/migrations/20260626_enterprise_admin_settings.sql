-- ============================================================================
-- Riz.Net Enterprise Admin Settings - Complete Database Schema
-- Version: 2.0.0
-- Date: 2026-06-26
-- Description: Multi-tenant workspace management with RBAC, audit, billing
-- ============================================================================

BEGIN;

-- ============================================================================
-- 1. WORKSPACES (Organizations)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.workspaces (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    logo_url TEXT,
    domain TEXT,
    custom_domain TEXT,
    industry TEXT,
    size TEXT CHECK (size IN ('1-10', '11-50', '51-200', '201-500', '501-1000', '1000+')),
    country TEXT DEFAULT 'Indonesia',
    timezone TEXT DEFAULT 'Asia/Jakarta',
    language TEXT DEFAULT 'id',
    currency TEXT DEFAULT 'IDR',
    owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    settings JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_workspaces_slug ON public.workspaces(slug);
CREATE INDEX idx_workspaces_owner ON public.workspaces(owner_id);

-- ============================================================================
-- 2. TEAM MEMBERS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('owner', 'admin', 'member', 'viewer', 'billing_admin')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'suspended', 'deactivated')),
    department TEXT,
    job_title TEXT,
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    last_active_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, user_id)
);

CREATE INDEX idx_team_members_workspace ON public.team_members(workspace_id);
CREATE INDEX idx_team_members_user ON public.team_members(user_id);
CREATE INDEX idx_team_members_status ON public.team_members(status);

-- ============================================================================
-- 3. TEAM INVITATIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.team_invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('admin', 'member', 'viewer', 'billing_admin')),
    invited_by UUID NOT NULL REFERENCES auth.users(id),
    invited_at TIMESTAMPTZ DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'expired')),
    accepted_at TIMESTAMPTZ,
    token TEXT UNIQUE DEFAULT encode(gen_random_bytes(32), 'hex')
);

CREATE INDEX idx_team_invitations_workspace ON public.team_invitations(workspace_id);
CREATE INDEX idx_team_invitations_email ON public.team_invitations(email);
CREATE INDEX idx_team_invitations_token ON public.team_invitations(token);

-- ============================================================================
-- 4. CUSTOM DOMAINS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.workspace_domains (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    domain TEXT NOT NULL UNIQUE,
    ssl_status TEXT DEFAULT 'pending' CHECK (ssl_status IN ('pending', 'provisioning', 'active', 'failed')),
    dns_verified BOOLEAN DEFAULT FALSE,
    is_primary BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_workspace_domains_workspace ON public.workspace_domains(workspace_id);

-- ============================================================================
-- 5. BRANDING / WHITE-LABEL
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.workspace_branding (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID UNIQUE NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    logo_url TEXT,
    favicon_url TEXT,
    primary_color TEXT DEFAULT '#3b82f6',
    secondary_color TEXT DEFAULT '#8b5cf6',
    accent_color TEXT DEFAULT '#06b6d4',
    custom_css TEXT,
    custom_domain_logo TEXT,
    email_header_image TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 6. ROLES & PERMISSIONS (RBAC)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.workspace_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    permissions JSONB DEFAULT '[]'::jsonb,
    is_system BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, name)
);

CREATE TABLE IF NOT EXISTS public.role_permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role_id UUID NOT NULL REFERENCES public.workspace_roles(id) ON DELETE CASCADE,
    resource TEXT NOT NULL,
    action TEXT NOT NULL CHECK (action IN ('read', 'write', 'delete', 'admin')),
    conditions JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(role_id, resource, action)
);

CREATE INDEX idx_role_permissions_role ON public.role_permissions(role_id);

-- ============================================================================
-- 7. SSO / SAML CONFIGURATION
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.sso_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID UNIQUE NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    provider TEXT NOT NULL CHECK (provider IN ('google', 'microsoft', 'okta', 'custom', 'saml')),
    enabled BOOLEAN DEFAULT FALSE,
    client_id TEXT,
    client_secret_encrypted TEXT,
    metadata_url TEXT,
    saml_entity_id TEXT,
    saml_acs_url TEXT,
    saml_certificate TEXT,
    auto_provision BOOLEAN DEFAULT FALSE,
    default_role TEXT DEFAULT 'member',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 8. IP WHITELIST
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.ip_whitelist (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    ip_address TEXT NOT NULL,
    cidr_range TEXT,
    description TEXT,
    enabled BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, ip_address)
);

CREATE INDEX idx_ip_whitelist_workspace ON public.ip_whitelist(workspace_id);

-- ============================================================================
-- 9. SYSTEM CONFIG
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.system_config (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID UNIQUE NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    max_upload_size_mb INTEGER DEFAULT 10,
    rate_limit_per_minute INTEGER DEFAULT 100,
    session_timeout_minutes INTEGER DEFAULT 60,
    require_2fa BOOLEAN DEFAULT FALSE,
    password_min_length INTEGER DEFAULT 8,
    password_require_uppercase BOOLEAN DEFAULT TRUE,
    password_require_numbers BOOLEAN DEFAULT TRUE,
    password_require_special BOOLEAN DEFAULT FALSE,
    maintenance_mode BOOLEAN DEFAULT FALSE,
    maintenance_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- 10. FEATURE FLAGS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.feature_flags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    key TEXT NOT NULL,
    description TEXT,
    enabled BOOLEAN DEFAULT FALSE,
    rollout_percentage INTEGER DEFAULT 100 CHECK (rollout_percentage BETWEEN 0 AND 100),
    conditions JSONB DEFAULT '{}'::jsonb,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, key)
);

CREATE INDEX idx_feature_flags_workspace ON public.feature_flags(workspace_id);
CREATE INDEX idx_feature_flags_key ON public.feature_flags(key);

-- ============================================================================
-- 11. MAINTENANCE WINDOWS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.maintenance_windows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ NOT NULL,
    status TEXT DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'active', 'completed', 'cancelled')),
    notify_users BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_maintenance_windows_workspace ON public.maintenance_windows(workspace_id);
CREATE INDEX idx_maintenance_windows_time ON public.maintenance_windows(start_time, end_time);

-- ============================================================================
-- 12. BACKUPS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.workspace_backups (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    storage_url TEXT,
    size_bytes BIGINT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'failed')),
    backup_type TEXT DEFAULT 'manual' CHECK (backup_type IN ('manual', 'scheduled', 'auto')),
    retention_days INTEGER DEFAULT 30,
    expires_at TIMESTAMPTZ,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);

CREATE INDEX idx_workspace_backups_workspace ON public.workspace_backups(workspace_id);

-- ============================================================================
-- 13. PERFORMANCE METRICS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.performance_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    metric_type TEXT NOT NULL CHECK (metric_type IN ('cpu', 'memory', 'disk', 'network', 'response_time', 'error_rate')),
    value DECIMAL(10, 2) NOT NULL,
    unit TEXT NOT NULL,
    recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_performance_metrics_workspace ON public.performance_metrics(workspace_id);
CREATE INDEX idx_performance_metrics_time ON public.performance_metrics(recorded_at DESC);

-- ============================================================================
-- 14. AUDIT LOGS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    actor_id UUID REFERENCES auth.users(id),
    actor_email TEXT,
    actor_name TEXT,
    action TEXT NOT NULL,
    resource_type TEXT NOT NULL,
    resource_id UUID,
    resource_name TEXT,
    changes JSONB DEFAULT '{}'::jsonb,
    ip_address INET,
    user_agent TEXT,
    location JSONB,
    severity TEXT DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'error', 'critical')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_workspace ON public.audit_logs(workspace_id);
CREATE INDEX idx_audit_logs_actor ON public.audit_logs(actor_id);
CREATE INDEX idx_audit_logs_action ON public.audit_logs(action);
CREATE INDEX idx_audit_logs_time ON public.audit_logs(created_at DESC);
CREATE INDEX idx_audit_logs_resource ON public.audit_logs(resource_type, resource_id);

-- ============================================================================
-- 15. ALERT CONFIGURATIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.alert_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    type TEXT NOT NULL CHECK (type IN ('security', 'billing', 'usage', 'performance', 'custom')),
    severity TEXT DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    conditions JSONB NOT NULL DEFAULT '[]'::jsonb,
    channels JSONB DEFAULT '[]'::jsonb,
    enabled BOOLEAN DEFAULT TRUE,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_alert_configurations_workspace ON public.alert_configurations(workspace_id);

-- ============================================================================
-- 16. ALERT CHANNELS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.alert_channels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('email', 'slack', 'webhook', 'sms', 'pagerduty')),
    endpoint TEXT NOT NULL,
    secret TEXT,
    enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_alert_channels_workspace ON public.alert_channels(workspace_id);

-- ============================================================================
-- 17. API KEYS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.api_keys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id),
    name TEXT NOT NULL,
    key_hash TEXT NOT NULL UNIQUE,
    prefix TEXT NOT NULL,
    suffix TEXT NOT NULL,
    permissions JSONB DEFAULT '[]'::jsonb,
    scopes TEXT[] DEFAULT '{}',
    last_used_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    revoked BOOLEAN DEFAULT FALSE,
    revoked_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_api_keys_workspace ON public.api_keys(workspace_id);
CREATE INDEX idx_api_keys_user ON public.api_keys(user_id);
CREATE INDEX idx_api_keys_hash ON public.api_keys(key_hash);

-- ============================================================================
-- 18. WEBHOOKS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.webhooks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    secret TEXT,
    events TEXT[] NOT NULL DEFAULT '{}',
    active BOOLEAN DEFAULT TRUE,
    failure_count INTEGER DEFAULT 0,
    last_triggered_at TIMESTAMPTZ,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_webhooks_workspace ON public.webhooks(workspace_id);

-- ============================================================================
-- 19. CONNECTED APPS (OAuth)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.connected_apps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    provider TEXT NOT NULL,
    name TEXT NOT NULL,
    icon_url TEXT,
    access_token_encrypted TEXT,
    refresh_token_encrypted TEXT,
    scopes TEXT[] DEFAULT '{}',
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'error', 'expired')),
    connected_by UUID REFERENCES auth.users(id),
    connected_at TIMESTAMPTZ DEFAULT NOW(),
    last_used_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}'::jsonb
);

CREATE INDEX idx_connected_apps_workspace ON public.connected_apps(workspace_id);
CREATE INDEX idx_connected_apps_provider ON public.connected_apps(provider);

-- ============================================================================
-- 20. SUBSCRIPTIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    tier TEXT NOT NULL CHECK (tier IN ('free', 'starter', 'professional', 'enterprise', 'custom')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'trialing', 'past_due', 'canceled', 'unpaid')),
    stripe_customer_id TEXT,
    stripe_subscription_id TEXT,
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    trial_end TIMESTAMPTZ,
    cancel_at_period_end BOOLEAN DEFAULT FALSE,
    canceled_at TIMESTAMPTZ,
    seats INTEGER DEFAULT 1,
    seats_used INTEGER DEFAULT 1,
    price_per_seat DECIMAL(10, 2) DEFAULT 0,
    total_price DECIMAL(10, 2) DEFAULT 0,
    currency TEXT DEFAULT 'IDR',
    features JSONB DEFAULT '[]'::jsonb,
    addons JSONB DEFAULT '[]'::jsonb,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_subscriptions_workspace ON public.subscriptions(workspace_id);
CREATE INDEX idx_subscriptions_stripe ON public.subscriptions(stripe_subscription_id);

-- ============================================================================
-- 21. INVOICES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    subscription_id UUID REFERENCES public.subscriptions(id),
    invoice_number TEXT UNIQUE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency TEXT DEFAULT 'IDR',
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'open', 'paid', 'void', 'uncollectible')),
    due_date DATE,
    paid_at TIMESTAMPTZ,
    pdf_url TEXT,
    line_items JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_invoices_workspace ON public.invoices(workspace_id);
CREATE INDEX idx_invoices_status ON public.invoices(status);

-- ============================================================================
-- 22. USAGE METRICS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.usage_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    period_start TIMESTAMPTZ NOT NULL,
    period_end TIMESTAMPTZ NOT NULL,
    api_calls INTEGER DEFAULT 0,
    api_calls_limit INTEGER DEFAULT 10000,
    storage_used_bytes BIGINT DEFAULT 0,
    storage_limit_bytes BIGINT DEFAULT 1073741824,
    bandwidth_used_bytes BIGINT DEFAULT 0,
    bandwidth_limit_bytes BIGINT DEFAULT 10737418240,
    active_users INTEGER DEFAULT 0,
    active_users_limit INTEGER DEFAULT 10,
    custom_metrics JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_usage_metrics_workspace ON public.usage_metrics(workspace_id);
CREATE INDEX idx_usage_metrics_period ON public.usage_metrics(period_start, period_end);

-- ============================================================================
-- 23. DATA RETENTION POLICIES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.data_retention_policies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    data_type TEXT NOT NULL,
    retention_days INTEGER NOT NULL,
    auto_delete BOOLEAN DEFAULT FALSE,
    archive_before_delete BOOLEAN DEFAULT TRUE,
    enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, data_type)
);

-- ============================================================================
-- 24. COMPLIANCE REPORTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.compliance_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    report_type TEXT NOT NULL CHECK (report_type IN ('gdpr', 'soc2', 'iso27001', 'hipaa', 'pci_dss', 'custom')),
    title TEXT NOT NULL,
    generated_at TIMESTAMPTZ DEFAULT NOW(),
    valid_until TIMESTAMPTZ,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'failed')),
    pdf_url TEXT,
    findings JSONB DEFAULT '[]'::jsonb,
    generated_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_compliance_reports_workspace ON public.compliance_reports(workspace_id);

-- ============================================================================
-- 25. EMAIL TEMPLATES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.email_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    key TEXT NOT NULL,
    subject TEXT NOT NULL,
    body_html TEXT NOT NULL,
    body_text TEXT,
    variables JSONB DEFAULT '[]'::jsonb,
    is_default BOOLEAN DEFAULT FALSE,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(workspace_id, key)
);

CREATE INDEX idx_email_templates_workspace ON public.email_templates(workspace_id);

-- ============================================================================
-- 26. EXTEND PROFILES TABLE (Add workspace_id)
-- ============================================================================

ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS workspace_id UUID REFERENCES public.workspaces(id);

CREATE INDEX IF NOT EXISTS idx_profiles_workspace ON public.profiles(workspace_id);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to all tables with updated_at
DO $$
DECLARE
    t TEXT;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.columns 
        WHERE column_name = 'updated_at' 
        AND table_schema = 'public'
    LOOP
        EXECUTE format('DROP TRIGGER IF EXISTS update_%I_updated_at ON public.%I', t, t);
        EXECUTE format('CREATE TRIGGER update_%I_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column()', t, t);
    END LOOP;
END $$;

-- Audit log trigger function
CREATE OR REPLACE FUNCTION public.log_audit_event()
RETURNS TRIGGER AS $$
DECLARE
    v_workspace_id UUID;
    v_action TEXT;
BEGIN
    IF TG_OP = 'INSERT' THEN
        v_action := TG_TABLE_NAME || '.created';
        v_workspace_id := NEW.workspace_id;
    ELSIF TG_OP = 'UPDATE' THEN
        v_action := TG_TABLE_NAME || '.updated';
        v_workspace_id := NEW.workspace_id;
    ELSIF TG_OP = 'DELETE' THEN
        v_action := TG_TABLE_NAME || '.deleted';
        v_workspace_id := OLD.workspace_id;
    END IF;

    IF v_workspace_id IS NOT NULL THEN
        INSERT INTO public.audit_logs (
            workspace_id, actor_id, actor_email, actor_name,
            action, resource_type, resource_id, resource_name,
            changes, ip_address, user_agent
        ) VALUES (
            v_workspace_id,
            auth.uid(),
            (SELECT email FROM auth.users WHERE id = auth.uid()),
            (SELECT raw_user_meta_data->>'full_name' FROM auth.users WHERE id = auth.uid()),
            v_action,
            TG_TABLE_NAME,
            COALESCE(NEW.id, OLD.id),
            COALESCE(NEW.name, OLD.name),
            CASE 
                WHEN TG_OP = 'UPDATE' THEN jsonb_build_object('old', to_jsonb(OLD), 'new', to_jsonb(NEW))
                ELSE '{}'::jsonb
            END,
            inet_client_addr(),
            current_setting('request.headers', true)::jsonb->>'user-agent'
        );
    END IF;

    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

-- Enable RLS on all tables
DO $$
DECLARE
    t TEXT;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_type = 'BASE TABLE'
        AND table_name NOT IN ('_prisma_migrations')
    LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    END LOOP;
END $$;

-- Workspaces RLS
CREATE POLICY "Users can view their workspaces" ON public.workspaces
    FOR SELECT USING (
        owner_id = auth.uid() OR
        id IN (SELECT workspace_id FROM public.team_members WHERE user_id = auth.uid())
    );

CREATE POLICY "Owners can update their workspaces" ON public.workspaces
    FOR UPDATE USING (owner_id = auth.uid());

CREATE POLICY "Authenticated users can create workspaces" ON public.workspaces
    FOR INSERT WITH CHECK (auth.uid() = owner_id);

-- Team Members RLS
CREATE POLICY "Team members can view their workspace members" ON public.team_members
    FOR SELECT USING (
        workspace_id IN (
            SELECT workspace_id FROM public.team_members WHERE user_id = auth.uid()
        )
    );

CREATE POLICY "Admins can manage team members" ON public.team_members
    FOR ALL USING (
        workspace_id IN (
            SELECT workspace_id FROM public.team_members 
            WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
        )
    );

-- Audit Logs RLS
CREATE POLICY "Team members can view audit logs" ON public.audit_logs
    FOR SELECT USING (
        workspace_id IN (
            SELECT workspace_id FROM public.team_members WHERE user_id = auth.uid()
        )
    );

-- API Keys RLS
CREATE POLICY "Users can manage their API keys" ON public.api_keys
    FOR ALL USING (
        workspace_id IN (
            SELECT workspace_id FROM public.team_members 
            WHERE user_id = auth.uid() AND role IN ('owner', 'admin')
        )
    );

-- ============================================================================
-- SEED DATA
-- ============================================================================

-- Insert default email templates
INSERT INTO public.email_templates (workspace_id, name, key, subject, body_html, is_default)
SELECT 
    w.id,
    'Welcome Email',
    'welcome',
    'Welcome to {{workspace_name}}!',
    '<h1>Welcome, {{user_name}}!</h1><p>You have been added to {{workspace_name}}.</p>',
    TRUE
FROM public.workspaces w
WHERE NOT EXISTS (
    SELECT 1 FROM public.email_templates et 
    WHERE et.workspace_id = w.id AND et.key = 'welcome'
);

COMMIT;

-- ============================================================================
-- VERIFICATION
-- ============================================================================

-- Run this to verify all tables were created
SELECT 
    table_name,
    (SELECT count(*) FROM information_schema.columns WHERE table_name = t.table_name AND table_schema = 'public') as column_count
FROM information_schema.tables t
WHERE table_schema = 'public' 
AND table_type = 'BASE TABLE'
AND table_name IN (
    'workspaces', 'team_members', 'team_invitations', 'workspace_domains',
    'workspace_branding', 'workspace_roles', 'role_permissions', 'sso_configurations',
    'ip_whitelist', 'system_config', 'feature_flags', 'maintenance_windows',
    'workspace_backups', 'performance_metrics', 'audit_logs', 'alert_configurations',
    'alert_channels', 'api_keys', 'webhooks', 'connected_apps', 'subscriptions',
    'invoices', 'usage_metrics', 'data_retention_policies', 'compliance_reports',
    'email_templates'
)
ORDER BY table_name;