"use client";

import { useState, useEffect, useRef, Suspense, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/app/providers/AuthProvider";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { isDevMode, getDevUser } from "@/lib/dev-mode";
import dynamic from "next/dynamic";
import {
  User, Shield, Bell, Palette, CreditCard, LogOut, Loader2,
  Check, AlertTriangle, Users, Key, Monitor, ShieldAlert,
  Home, ArrowLeft, ChevronRight, Download, Copy,
  Eye, EyeOff, Plus, Trash2, Globe, Smartphone, FileText,
  Camera, RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { SuccessDialog } from "./_components/SuccessDialog";

import {
  getProfile, updateProfile, uploadAvatar, changePassword,
  updateNotifications, updateAppearance, getApiKeys, createApiKey,
  revokeApiKey, getSessions, revokeSession, getTeamMembers,
  inviteTeamMember, exportData, deleteAccount,
} from "@/lib/api/settings";

// ==================== DYNAMIC IMPORTS ====================

const BillingTab = dynamic(() => import("./_components/BillingTab"), {
  loading: () => <LoadingSkeleton />,
  ssr: false,
});

// ==================== CONSTANTS ====================

type SettingsTab = 
  | "profile" 
  | "security" 
  | "notifications" 
  | "appearance" 
  | "billing" 
  | "team" 
  | "api" 
  | "privacy" 
  | "sessions";

const ACCENT_COLORS = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Cyan", value: "#06b6d4" },
  { name: "Purple", value: "#a855f7" },
  { name: "Pink", value: "#ec4899" },
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Emerald", value: "#10b981" },
  { name: "Slate", value: "#64748b" },
] as const;

const MAX_AVATAR_SIZE = 2 * 1024 * 1024; // 2MB
const MAX_BIO_LENGTH = 160;
const MIN_PASSWORD_LENGTH = 8;

// ==================== TYPES ====================

interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  website?: string;
  location?: string;
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
  theme?: "light" | "dark" | "system";
  accent_color?: string;
  font_size?: "small" | "medium" | "large";
  density?: "compact" | "comfortable" | "spacious";
  plan?: "free" | "pro" | "enterprise" | null;
  plan_status?: "active" | "trial" | "cancelled" | null;
  plan_expires_at?: string | null;
  two_factor_enabled?: boolean;
}

interface TeamMember {
  id: string;
  email: string;
  role: string;
  name?: string;
  status?: string;
}

interface ApiKey {
  id: string;
  name: string;
  key: string;
  created_at: string;
  last_used_at?: string;
  is_active?: boolean;
}

interface Session {
  id: string;
  user_agent: string;
  ip_address: string;
  created_at: string;
  last_active_at: string;
  is_current: boolean;
}

interface ParsedSession extends Session {
  browser: string;
  os: string;
  device: string;
  location: string;
  last_active: string;
  current: boolean;
}

// ==================== LOADING SKELETON ====================

function LoadingSkeleton() {
  return (
    <div className="flex items-center justify-center h-64 bg-zinc-900/40 border border-zinc-800/60 rounded-xl backdrop-blur-xl">
      <Loader2 className="w-6 h-6 animate-spin text-cyan-500" />
    </div>
  );
}

// ==================== HELPER FUNCTIONS ====================

function parseUserAgent(userAgent: string): { browser: string; os: string; device: string } {
  const ua = userAgent.toLowerCase();
  let browser = "Unknown Browser";
  let os = "Unknown OS";
  let device = "desktop";

  // Detect browser
  if (ua.includes("chrome") && !ua.includes("edg")) browser = "Chrome";
  else if (ua.includes("firefox")) browser = "Firefox";
  else if (ua.includes("safari") && !ua.includes("chrome")) browser = "Safari";
  else if (ua.includes("edge") || ua.includes("edg")) browser = "Edge";
  else if (ua.includes("opera") || ua.includes("opr")) browser = "Opera";

  // Detect OS
  if (ua.includes("windows")) os = "Windows";
  else if (ua.includes("mac") || ua.includes("darwin")) os = "macOS";
  else if (ua.includes("linux")) os = "Linux";
  else if (ua.includes("android")) { os = "Android"; device = "mobile"; }
  else if (ua.includes("ios") || ua.includes("iphone") || ua.includes("ipad")) { os = "iOS"; device = "mobile"; }

  return { browser, os, device };
}

function parseSession(session: Session): ParsedSession {
  const { browser, os, device } = parseUserAgent(session.user_agent);
  
  return {
    ...session,
    browser,
    os,
    device,
    location: session.ip_address || "Unknown",
    last_active: new Date(session.last_active_at).toLocaleString(),
    current: session.is_current,
  };
}

// ==================== MAIN COMPONENT ====================

export default function SettingsClient() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { setTheme: setNextTheme } = useTheme();
  const devMode = isDevMode();
  const devUser = devMode ? getDevUser() : null;
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ==================== STATE ====================

  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [loading, setLoading] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [successMessage, setSuccessMessage] = useState({
    title: "",
    description: "",
    action: "",
  });

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");
  const [location, setLocation] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState({
    new: false,
    confirm: false,
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const [theme, setTheme] = useState<"light" | "dark" | "system">("dark");
  const [accentColor, setAccentColor] = useState("#06b6d4");

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");

  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [newKeyName, setNewKeyName] = useState("");
  const [showApiKey, setShowApiKey] = useState<string | null>(null);

  const [sessions, setSessions] = useState<Session[]>([]);

  // ==================== COMPUTED VALUES ====================

  const currentUser = devMode ? devUser : user;
  const currentEmail = currentUser?.email || "";

  const tabs = useMemo(
    () => [
      { id: "profile" as SettingsTab, label: "Profile", icon: User, category: "Account" },
      { id: "security" as SettingsTab, label: "Security", icon: Shield, category: "Account" },
      { id: "notifications" as SettingsTab, label: "Notifications", icon: Bell, category: "Preferences" },
      { id: "appearance" as SettingsTab, label: "Appearance", icon: Palette, category: "Preferences" },
      { id: "billing" as SettingsTab, label: "Billing", icon: CreditCard, category: "Workspace" },
      { id: "team" as SettingsTab, label: "Team", icon: Users, category: "Workspace" },
      { id: "api" as SettingsTab, label: "API & Integrations", icon: Key, category: "Workspace" },
      { id: "sessions" as SettingsTab, label: "Active Sessions", icon: Monitor, category: "Security" },
      { id: "privacy" as SettingsTab, label: "Privacy & Data", icon: ShieldAlert, category: "Security" },
    ],
    []
  );

  const groupedTabs = useMemo(() => {
    return tabs.reduce(
      (acc, tab) => {
        if (!acc[tab.category]) acc[tab.category] = [];
        acc[tab.category].push(tab);
        return acc;
      },
      {} as Record<string, typeof tabs>
    );
  }, [tabs]);

  const currentTabLabel = tabs.find((t) => t.id === activeTab)?.label || "Settings";

  // ==================== CALLBACKS ====================

  const showSuccess = useCallback(
    (action: string, description: string = "Your preferences have been updated") => {
      setSuccessMessage({
        title: `${action} Saved Successfully`,
        description,
        action,
      });
      setShowSuccessDialog(true);
    },
    []
  );

  const handleError = useCallback((error: unknown, context: string) => {
    const message = error instanceof Error ? error.message : "An unexpected error occurred";
    console.error(`[Settings] ${context}:`, error);
    toast.error(`${context} failed`, { description: message });
  }, []);

  // ==================== DATA LOADING ====================

  const loadUserProfile = useCallback(async () => {
    try {
      const data = await getProfile();
      setProfile(data);

      setFullName(data.full_name || "");
      setPhone(data.phone || "");
      setAvatarUrl(data.avatar_url || "");
      setBio(data.bio || "");
      setWebsite(data.website || "");
      setLocation(data.location || "");

      setEmailNotifications(data.email_notifications ?? true);
      setSmsNotifications(data.sms_notifications ?? false);
      setPushNotifications(data.push_notifications ?? true);
      setMarketingEmails(data.marketing_emails ?? false);
      setSecurityAlerts(data.security_alerts ?? true);

      setTheme(data.theme || "dark");
      setAccentColor(data.accent_color || "#06b6d4");
      setTwoFactorEnabled(data.two_factor_enabled ?? false);
    } catch (error) {
      handleError(error, "Load profile");
    }
  }, [handleError]);

  const loadTeamMembers = useCallback(async () => {
    try {
      const data = await getTeamMembers();
      setTeamMembers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("[Settings] Load team members failed:", error);
    }
  }, []);

  const loadApiKeys = useCallback(async () => {
    try {
      const data = await getApiKeys();
      setApiKeys(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("[Settings] Load API keys failed:", error);
    }
  }, []);

  const loadSessions = useCallback(async () => {
    try {
      const data = await getSessions();
      setSessions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("[Settings] Load sessions failed:", error);
    }
  }, []);

  // ==================== EFFECTS ====================

  useEffect(() => {
    if (!devMode && !authLoading && !user) {
      router.push("/login");
      return;
    }

    if (devMode || user) {
      loadUserProfile();
      loadTeamMembers();
      loadApiKeys();
      loadSessions();
    }
  }, [user, authLoading, router, devMode, loadUserProfile, loadTeamMembers, loadApiKeys, loadSessions]);

  // ==================== HANDLERS ====================

  const handleAvatarSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_AVATAR_SIZE) {
      toast.error("File terlalu besar", { description: "Maksimal 2MB" });
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("File tidak valid", { description: "Hanya menerima file gambar" });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setAvatarPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAvatarUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    try {
      const data = await uploadAvatar(file);
      setAvatarUrl(data.avatar_url);
      setAvatarPreview(null);
      toast.success("Avatar berhasil diupload");
      await loadUserProfile();
    } catch (error) {
      handleError(error, "Avatar upload");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      await updateProfile({
        full_name: fullName,
        phone,
        bio,
        website,
        location,
      });
      showSuccess("Profile");
      await loadUserProfile();
    } catch (error) {
      handleError(error, "Profile update");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords tidak cocok");
      return;
    }

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      toast.error("Password minimal 8 karakter");
      return;
    }

    setLoading(true);
    try {
      await changePassword(newPassword);
      setNewPassword("");
      setConfirmPassword("");
      showSuccess("Password");
    } catch (error) {
      handleError(error, "Password change");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateNotifications = async () => {
    setLoading(true);
    try {
      await updateNotifications({
        email_notifications: emailNotifications,
        sms_notifications: smsNotifications,
        push_notifications: pushNotifications,
        marketing_emails: marketingEmails,
        security_alerts: securityAlerts,
      });
      showSuccess("Notifications");
    } catch (error) {
      handleError(error, "Notification update");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateAppearance = async () => {
    setLoading(true);
    try {
      setNextTheme(theme);
      document.documentElement.style.setProperty("--accent-color", accentColor);
      await updateAppearance({
        theme,
        accent_color: accentColor,
      });
      showSuccess("Appearance");
    } catch (error) {
      handleError(error, "Appearance update");
    } finally {
      setLoading(false);
    }
  };

  const handleInviteTeam = async () => {
    if (!inviteEmail || !inviteEmail.includes("@")) {
      toast.error("Email tidak valid");
      return;
    }

    setLoading(true);
    try {
      await inviteTeamMember(inviteEmail, inviteRole);
      setInviteEmail("");
      await loadTeamMembers();
      showSuccess("Team Invitation", `Invitation sent to ${inviteEmail}`);
    } catch (error) {
      handleError(error, "Team invitation");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateApiKey = async () => {
    if (!newKeyName.trim()) {
      toast.error("Nama API key wajib diisi");
      return;
    }

    setLoading(true);
    try {
      const data = await createApiKey(newKeyName.trim());
      setNewKeyName("");
      setShowApiKey(data.key);
      await loadApiKeys();
      showSuccess("API Key");
    } catch (error) {
      handleError(error, "API key creation");
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeApiKey = async (id: string) => {
    if (!confirm("Revoke API key ini? Tindakan ini tidak dapat dibatalkan.")) {
      return;
    }

    try {
      await revokeApiKey(id);
      toast.success("API Key berhasil di-revoke");
      await loadApiKeys();
    } catch (error) {
      handleError(error, "API key revoke");
    }
  };

  const handleRevokeSession = async (id: string) => {
    try {
      await revokeSession(id);
      toast.success("Session berhasil di-revoke");
      await loadSessions();
    } catch (error) {
      handleError(error, "Session revoke");
    }
  };

  const handleExportData = async () => {
    setLoading(true);
    try {
      const result = await exportData();
      const blob = new Blob(
        [JSON.stringify(result, null, 2)],
        { type: "application/json" }
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `riznet-data-${Date.now()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showSuccess("Data Export", "Your data has been downloaded");
    } catch (error) {
      handleError(error, "Data export");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!confirm("PERINGATAN: Tindakan ini tidak dapat dibatalkan. Lanjutkan?")) {
      return;
    }

    const typed = prompt("Ketik DELETE untuk konfirmasi:");
    if (typed !== "DELETE") {
      toast.error("Konfirmasi gagal");
      return;
    }

    setLoading(true);
    try {
      await deleteAccount();
      toast.success("Akun berhasil dihapus");
      setTimeout(() => router.push("/"), 2000);
    } catch (error) {
      handleError(error, "Account deletion");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (devMode) {
      toast.info("Dev Mode: Logout disabled");
      return;
    }

    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push("/");
    } catch (error) {
      handleError(error, "Logout");
    }
  };

  const togglePasswordVisibility = (field: "new" | "confirm") => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Parse sessions untuk display
  const parsedSessions: ParsedSession[] = useMemo(() => {
    return sessions.map(parseSession);
  }, [sessions]);

  // ==================== RENDER CONDITIONS ====================

  if (!devMode && authLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
      </div>
    );
  }

  // ==================== RENDER ====================

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.4s ease-out forwards;
        }
      `}</style>

      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <SuccessDialog
          isOpen={showSuccessDialog}
          onClose={() => setShowSuccessDialog(false)}
          title={successMessage.title}
          description={successMessage.description}
          action={successMessage.action}
        />

        {devMode && (
          <div className="bg-purple-500/10 border-b border-purple-500/20 px-4 py-2">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-purple-300 text-xs font-medium">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>DEVELOPMENT MODE</span>
              <span className="text-purple-400/60">• {currentEmail}</span>
            </div>
          </div>
        )}

        <header className="sticky top-0 z-30 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <nav className="flex items-center gap-2 text-sm" aria-label="Breadcrumb">
                <Link href="/" className="text-zinc-500 hover:text-zinc-300 transition-colors" aria-label="Home">
                  <Home className="w-4 h-4" />
                </Link>
                <ChevronRight className="w-4 h-4 text-zinc-700" aria-hidden="true" />
                <Link href="/dashboard" className="text-zinc-500 hover:text-zinc-300 transition-colors">
                  Dashboard
                </Link>
                <ChevronRight className="w-4 h-4 text-zinc-700" aria-hidden="true" />
                <span className="text-zinc-200 font-medium">{currentTabLabel}</span>
              </nav>
              <Avatar className="w-8 h-8 border border-zinc-800">
                <AvatarImage src={avatarUrl} alt={fullName || "User"} />
                <AvatarFallback className="bg-zinc-800 text-zinc-300 text-xs">
                  {fullName?.charAt(0) || currentEmail?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-24 space-y-6">
                <Button
                  variant="outline"
                  onClick={() => router.back()}
                  className="w-full border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-zinc-300 transition-all"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                </Button>

                <nav className="space-y-6" aria-label="Settings navigation">
                  {Object.entries(groupedTabs).map(([category, items]) => (
                    <div key={category}>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2 px-3">
                        {category}
                      </p>
                      <div className="space-y-1">
                        {items.map((tab) => {
                          const Icon = tab.icon;
                          const isActive = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              onClick={() => setActiveTab(tab.id)}
                              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                                isActive
                                  ? "bg-zinc-800/80 text-white border border-zinc-700/50 shadow-sm"
                                  : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200 border border-transparent"
                              }`}
                              aria-current={isActive ? "page" : undefined}
                            >
                              <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-zinc-500"}`} aria-hidden="true" />
                              <span>{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </nav>

                <Separator className="bg-zinc-800/50" />

                <Button
                  variant="outline"
                  onClick={handleLogout}
                  disabled={loading || devMode}
                  className="w-full border-red-500/20 bg-red-500/5 text-red-400 hover:bg-red-500/10 hover:border-red-500/40 transition-all"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {devMode ? "Logout (Disabled)" : "Sign Out"}
                </Button>
              </div>
            </aside>

            <div className="lg:col-span-9">
              <div key={activeTab} className="space-y-6 animate-fade-in-up">
                {activeTab === "profile" && (
                  <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                    <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                      <CardTitle className="text-lg font-semibold text-zinc-100">Profile Information</CardTitle>
                      <CardDescription className="text-zinc-400">Update your public profile and contact info</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div className="flex items-center gap-6">
                        <div className="relative group">
                          <Avatar className="w-20 h-20 ring-2 ring-zinc-800">
                            <AvatarImage src={avatarPreview || avatarUrl} alt={fullName || "User"} />
                            <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white text-2xl">
                              {fullName?.charAt(0) || "U"}
                            </AvatarFallback>
                          </Avatar>
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"
                            aria-label="Change profile photo"
                          >
                            <Camera className="w-5 h-5 text-white" />
                          </button>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleAvatarSelect}
                            className="hidden"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-zinc-200 mb-1">Profile Photo</h3>
                          <p className="text-xs text-zinc-500 mb-3">JPG, PNG, or WebP. Max 2MB.</p>
                          {avatarPreview && (
                            <div className="flex gap-2">
                              <Button
                                onClick={handleAvatarUpload}
                                disabled={uploadingAvatar}
                                className="bg-white text-zinc-900 hover:bg-zinc-200 h-8 text-xs"
                              >
                                {uploadingAvatar ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Check className="w-3 h-3 mr-1" />}
                                {uploadingAvatar ? "Uploading..." : "Save"}
                              </Button>
                              <Button variant="ghost" onClick={() => setAvatarPreview(null)} className="h-8 text-xs text-zinc-400">
                                Cancel
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-zinc-300 text-xs">Full Name</Label>
                          <Input
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="bg-zinc-950/50 border-zinc-800 focus:border-cyan-500/50 transition-all"
                            placeholder="Your full name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-zinc-300 text-xs">Email</Label>
                          <Input
                            value={currentEmail}
                            disabled
                            className="bg-zinc-950/50 border-zinc-800 opacity-50 cursor-not-allowed"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-zinc-300 text-xs">Phone</Label>
                          <Input
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+62"
                            className="bg-zinc-950/50 border-zinc-800 focus:border-cyan-500/50 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-zinc-300 text-xs">Location</Label>
                          <Input
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Jakarta"
                            className="bg-zinc-950/50 border-zinc-800 focus:border-cyan-500/50 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-zinc-300 text-xs">Website</Label>
                        <Input
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          placeholder="https://"
                          className="bg-zinc-950/50 border-zinc-800 focus:border-cyan-500/50 transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-zinc-300 text-xs">Bio</Label>
                        <textarea
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                          rows={3}
                          maxLength={MAX_BIO_LENGTH}
                          className="w-full px-3 py-2 rounded-md bg-zinc-950/50 border border-zinc-800 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                          placeholder="Tell us about yourself..."
                        />
                        <p className="text-[10px] text-zinc-600 text-right">{bio.length}/{MAX_BIO_LENGTH}</p>
                      </div>

                      <Button onClick={handleUpdateProfile} disabled={loading} className="bg-white text-zinc-900 hover:bg-zinc-200 shadow-sm transition-all">
                        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        Save Changes
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {activeTab === "security" && (
                  <>
                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                        <CardTitle className="text-lg font-semibold text-zinc-100">Change Password</CardTitle>
                        <CardDescription className="text-zinc-400">Ensure your account is secure</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 space-y-4">
                        {(["new", "confirm"] as const).map((type) => (
                          <div key={type} className="space-y-2">
                            <Label className="text-zinc-300 text-xs capitalize">
                              {type === "new" ? "New" : "Confirm"} Password
                            </Label>
                            <div className="relative">
                              <Input
                                type={showPasswords[type] ? "text" : "password"}
                                value={type === "new" ? newPassword : confirmPassword}
                                onChange={(e) => {
                                  if (type === "new") setNewPassword(e.target.value);
                                  else setConfirmPassword(e.target.value);
                                }}
                                className="bg-zinc-950/50 border-zinc-800 pr-10 focus:border-cyan-500/50 transition-all"
                                placeholder="••••••••"
                              />
                              <button
                                type="button"
                                onClick={() => togglePasswordVisibility(type)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                                aria-label={showPasswords[type] ? "Hide password" : "Show password"}
                              >
                                {showPasswords[type] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                              </button>
                            </div>
                          </div>
                        ))}
                        <Button
                          onClick={handleChangePassword}
                          disabled={loading || !newPassword || !confirmPassword}
                          className="bg-white text-zinc-900 hover:bg-zinc-200 shadow-sm transition-all"
                        >
                          {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                          Update Password
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardContent className="p-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="p-2.5 rounded-lg bg-zinc-800/80 border border-zinc-700/50">
                            <Shield className="w-5 h-5 text-cyan-400" />
                          </div>
                          <div>
                            <p className="font-medium text-zinc-200">Two-Factor Authentication</p>
                            <p className="text-xs text-zinc-500">Add an extra layer of security</p>
                          </div>
                        </div>
                        <Switch
                          checked={twoFactorEnabled}
                          onCheckedChange={setTwoFactorEnabled}
                          aria-label="Toggle two-factor authentication"
                        />
                      </CardContent>
                    </Card>
                  </>
                )}

                {activeTab === "notifications" && (
                  <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                    <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                      <CardTitle className="text-lg font-semibold text-zinc-100">Notification Preferences</CardTitle>
                      <CardDescription className="text-zinc-400">Choose how you want to be notified</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="divide-y divide-zinc-800/60">
                        {[
                          { label: "Email Notifications", desc: "Updates and activity via email", value: emailNotifications, setter: setEmailNotifications, icon: Bell },
                          { label: "SMS Notifications", desc: "Critical alerts via SMS", value: smsNotifications, setter: setSmsNotifications, icon: Smartphone },
                          { label: "Push Notifications", desc: "Browser push notifications", value: pushNotifications, setter: setPushNotifications, icon: Globe },
                          { label: "Security Alerts", desc: "Login attempts and suspicious activity", value: securityAlerts, setter: setSecurityAlerts, icon: ShieldAlert },
                          { label: "Marketing Emails", desc: "Product news and promotions", value: marketingEmails, setter: setMarketingEmails, icon: FileText },
                        ].map((item, idx) => {
                          const Icon = item.icon;
                          return (
                            <div key={idx} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-zinc-800/50">
                                  <Icon className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm text-zinc-200">{item.label}</p>
                                  <p className="text-xs text-zinc-500">{item.desc}</p>
                                </div>
                              </div>
                              <Switch checked={item.value} onCheckedChange={item.setter} aria-label={item.label} />
                            </div>
                          );
                        })}
                      </div>
                      <Button onClick={handleUpdateNotifications} disabled={loading} className="mt-6 bg-white text-zinc-900 hover:bg-zinc-200 shadow-sm transition-all">
                        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        Save Preferences
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {activeTab === "appearance" && (
                  <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                    <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                      <CardTitle className="text-lg font-semibold text-zinc-100">Appearance</CardTitle>
                      <CardDescription className="text-zinc-400">Customize your workspace look and feel</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div>
                        <Label className="mb-3 block text-zinc-300 text-xs">Theme</Label>
                        <div className="grid grid-cols-3 gap-3">
                          {(["light", "dark", "system"] as const).map((t) => (
                            <button
                              key={t}
                              onClick={() => setTheme(t)}
                              className={`p-4 rounded-xl border-2 transition-all ${
                                theme === t
                                  ? "border-cyan-500/50 bg-zinc-800/50 ring-1 ring-cyan-500/20"
                                  : "border-zinc-800 hover:border-zinc-700 bg-zinc-900/20"
                              }`}
                              aria-pressed={theme === t}
                            >
                              <div className={`w-full h-16 rounded-lg mb-3 border border-zinc-700/50 ${
                                t === "light" ? "bg-white" : t === "dark" ? "bg-zinc-950" : "bg-gradient-to-br from-white to-zinc-950"
                              }`} />
                              <p className="font-medium capitalize text-sm text-zinc-300">{t}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="mb-3 block text-zinc-300 text-xs">Accent Color</Label>
                        <div className="flex flex-wrap gap-3">
                          {ACCENT_COLORS.map((color) => (
                            <button
                              key={color.value}
                              onClick={() => setAccentColor(color.value)}
                              className={`w-8 h-8 rounded-full transition-all ${
                                accentColor === color.value
                                  ? "ring-2 ring-offset-2 ring-offset-zinc-900 ring-white scale-110"
                                  : "hover:scale-105"
                              }`}
                              style={{ backgroundColor: color.value }}
                              title={color.name}
                              aria-label={`Select ${color.name} accent color`}
                              aria-pressed={accentColor === color.value}
                            />
                          ))}
                        </div>
                      </div>

                      <Button onClick={handleUpdateAppearance} disabled={loading} className="bg-white text-zinc-900 hover:bg-zinc-200 shadow-sm transition-all">
                        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        Apply Theme
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {activeTab === "billing" && (
                  <Suspense fallback={<LoadingSkeleton />}>
                    <BillingTab profile={profile} loadUserProfile={loadUserProfile} />
                  </Suspense>
                )}

                {activeTab === "team" && (
                  <>
                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                        <CardTitle className="text-lg font-semibold text-zinc-100">Invite Team Members</CardTitle>
                        <CardDescription className="text-zinc-400">Collaborate with your team</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row gap-2">
                          <Input
                            type="email"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            placeholder="colleague@company.com"
                            className="flex-1 bg-zinc-950/50 border-zinc-800 focus:border-cyan-500/50 transition-all"
                          />
                          <select
                            value={inviteRole}
                            onChange={(e) => setInviteRole(e.target.value)}
                            className="px-3 py-2 rounded-md bg-zinc-950/50 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
                          >
                            <option value="member">Member</option>
                            <option value="admin">Admin</option>
                            <option value="viewer">Viewer</option>
                          </select>
                          <Button onClick={handleInviteTeam} disabled={loading || !inviteEmail} className="bg-white text-zinc-900 hover:bg-zinc-200 shadow-sm transition-all">
                            <Plus className="w-4 h-4 mr-2" /> Invite
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                        <CardTitle className="text-lg font-semibold text-zinc-100">Team Members</CardTitle>
                        <CardDescription className="text-zinc-400">{teamMembers.length} members in your workspace</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        {teamMembers.length === 0 ? (
                          <div className="text-center py-8 text-zinc-500">
                            <Users className="w-10 h-10 mx-auto mb-2 opacity-20" />
                            <p className="text-sm">No team members yet</p>
                          </div>
                        ) : (
                          <div className="divide-y divide-zinc-800/60">
                            {teamMembers.map((m, i) => (
                              <div key={m.id || i} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                                <div className="flex items-center gap-3">
                                  <Avatar className="w-9 h-9 border border-zinc-800">
                                    <AvatarFallback className="bg-zinc-800 text-zinc-300 text-xs">
                                      {(m.name || m.email)?.charAt(0) || "U"}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium text-sm text-zinc-200">{m.name || "Unnamed"}</p>
                                    <p className="text-xs text-zinc-500">{m.email}</p>
                                  </div>
                                </div>
                                <Badge variant="outline" className="capitalize border-zinc-700 text-zinc-400 text-[10px]">
                                  {m.role}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </>
                )}

                {activeTab === "api" && (
                  <>
                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                        <CardTitle className="text-lg font-semibold text-zinc-100">Create API Key</CardTitle>
                        <CardDescription className="text-zinc-400">Generate keys to access our API securely</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 space-y-4">
                        <div className="flex gap-2">
                          <Input
                            value={newKeyName}
                            onChange={(e) => setNewKeyName(e.target.value)}
                            placeholder="My App Key"
                            className="flex-1 bg-zinc-950/50 border-zinc-800 focus:border-cyan-500/50 transition-all"
                          />
                          <Button onClick={handleCreateApiKey} disabled={loading || !newKeyName.trim()} className="bg-white text-zinc-900 hover:bg-zinc-200 shadow-sm transition-all">
                            <Key className="w-4 h-4 mr-2" /> Generate
                          </Button>
                        </div>
                        {showApiKey && (
                          <div className="p-4 bg-green-500/5 border border-green-500/20 rounded-lg">
                            <p className="text-[10px] text-green-400 mb-2 uppercase font-semibold tracking-wider">
                              Copy this key now. You won't see it again.
                            </p>
                            <div className="flex items-center gap-2">
                              <code className="flex-1 px-3 py-2 bg-zinc-950 rounded text-xs font-mono text-zinc-300 break-all border border-zinc-800">
                                {showApiKey}
                              </code>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  navigator.clipboard.writeText(showApiKey);
                                  toast.success("Copied to clipboard!");
                                }}
                                className="border-zinc-700 bg-zinc-800 hover:bg-zinc-700"
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>

                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                        <CardTitle className="text-lg font-semibold text-zinc-100">Active API Keys</CardTitle>
                        <CardDescription className="text-zinc-400">{apiKeys.length} keys generated</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        {apiKeys.length === 0 ? (
                          <div className="text-center py-8 text-zinc-500">
                            <Key className="w-10 h-10 mx-auto mb-2 opacity-20" />
                            <p className="text-sm">No API keys yet</p>
                          </div>
                        ) : (
                          <div className="divide-y divide-zinc-800/60">
                            {apiKeys.map((k) => (
                              <div key={k.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                                <div>
                                  <p className="font-medium text-sm text-zinc-200">{k.name}</p>
                                  <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
                                    {k.key ? `${k.key.substring(0, 8)}••••••••••••••••${k.key.substring(k.key.length - 4)}` : "No key"}
                                  </p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRevokeApiKey(k.id)}
                                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 px-2"
                                  aria-label={`Revoke ${k.name} API key`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </>
                )}

                {activeTab === "sessions" && (
                  <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                    <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg font-semibold text-zinc-100">Active Sessions</CardTitle>
                          <CardDescription className="text-zinc-400">Devices where you're currently logged in</CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={loadSessions}
                          disabled={loading}
                          className="text-zinc-400 hover:text-zinc-200"
                          aria-label="Refresh sessions"
                        >
                          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6">
                      {parsedSessions.length === 0 ? (
                        <div className="text-center py-8 text-zinc-500">
                          <Monitor className="w-10 h-10 mx-auto mb-2 opacity-20" />
                          <p className="text-sm">No active sessions</p>
                        </div>
                      ) : (
                        <div className="divide-y divide-zinc-800/60">
                          {parsedSessions.map((s) => (
                            <div key={s.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-zinc-800/50 border border-zinc-700/30">
                                  {s.device === "mobile" ? <Smartphone className="w-4 h-4 text-zinc-400" /> : <Monitor className="w-4 h-4 text-zinc-400" />}
                                </div>
                                <div>
                                  <p className="font-medium text-sm text-zinc-200">{s.browser} on {s.os}</p>
                                  <p className="text-[10px] text-zinc-500">{s.location} • {s.last_active}</p>
                                  {s.current && <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-[9px] mt-1">Current</Badge>}
                                </div>
                              </div>
                              {!s.current && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRevokeSession(s.id)}
                                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 text-xs"
                                  aria-label={`Revoke session on ${s.browser}`}
                                >
                                  Revoke
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}

                {activeTab === "privacy" && (
                  <>
                    <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl shadow-xl shadow-black/10 rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                        <CardTitle className="text-lg font-semibold text-zinc-100">Export Your Data</CardTitle>
                        <CardDescription className="text-zinc-400">Download a copy of all your data (GDPR compliant)</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6">
                        <Button onClick={handleExportData} disabled={loading} variant="outline" className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200 transition-all">
                          {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                          {loading ? "Preparing..." : "Export Data (JSON)"}
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-red-950/10 border-red-500/20 backdrop-blur-xl rounded-xl overflow-hidden">
                      <CardHeader className="border-b border-red-500/10 bg-red-950/20">
                        <CardTitle className="text-lg font-semibold text-red-400 flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5" /> Danger Zone
                        </CardTitle>
                        <CardDescription className="text-red-300/70">Irreversible and destructive actions</CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 space-y-4">
                        <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-lg">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                            <div className="text-xs text-red-300/80">
                              <p className="font-semibold mb-1 text-red-300">This action cannot be undone</p>
                              <p>All your data, repositories, and settings will be permanently deleted.</p>
                            </div>
                          </div>
                        </div>
                        <Button onClick={handleDeleteAccount} disabled={loading || devMode} variant="destructive" className="bg-red-600 hover:bg-red-700 shadow-sm transition-all">
                          <Trash2 className="w-4 h-4 mr-2" /> Delete My Account
                        </Button>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}