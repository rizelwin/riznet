"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Settings as SettingsIcon, Shield, Bell, Palette, Globe,
  Database, Download, Trash2, AlertTriangle, Loader2,
  Save, RefreshCw, FileText, Lock, Key, Monitor,
  User, Eye, EyeOff, Smartphone, Mail, CreditCard,
  Activity, LogOut, Copy, Check, X, ChevronRight,
  Webhook, Code2, Users, Zap, Clock, Calendar,
  HardDrive, Server, AlertCircle, Info, Search,
  Filter, ArrowUpDown, ExternalLink, Plus, Edit2,
  ToggleLeft, ToggleRight, ShieldCheck, ShieldAlert,
  Fingerprint, KeyRound, History, FileDown, Archive,
  Ban, UserX, XCircle, CheckCircle2, AlertOctagon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import AccountLayout from "@/components/account/AccountLayout";

type SettingsSection =
  | "general"
  | "security"
  | "privacy"
  | "notifications"
  | "appearance"
  | "sessions"
  | "integrations"
  | "api"
  | "webhooks"
  | "billing"
  | "activity"
  | "data"
  | "advanced"
  | "danger";

interface ActivityLog {
  id: string;
  action: string;
  description: string;
  ip_address: string;
  user_agent: string;
  location: string;
  timestamp: string;
  status: "success" | "failed" | "warning";
  device: string;
}

interface ConnectedApp {
  id: string;
  name: string;
  icon: string;
  permissions: string[];
  connected_at: string;
  last_used: string;
  status: "active" | "revoked";
}

interface Webhook {
  id: string;
  url: string;
  events: string[];
  status: "active" | "paused" | "failed";
  created_at: string;
  last_triggered?: string;
}

interface ApiKey {
  id: string;
  name: string;
  key: string;
  permissions: string[];
  created_at: string;
  last_used?: string;
  expires_at?: string;
}

interface Session {
  id: string;
  device: string;
  browser: string;
  os: string;
  ip_address: string;
  location: string;
  created_at: string;
  last_active: string;
  is_current: boolean;
}

export default function SettingsClient() {
  const router = useRouter();
  const { user, profile, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState<SettingsSection>("general");
  const [searchQuery, setSearchQuery] = useState("");

  const [language, setLanguage] = useState("id");
  const [timezone, setTimezone] = useState("Asia/Jakarta");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [timeFormat, setTimeFormat] = useState("24h");
  const [currency, setCurrency] = useState("IDR");

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [loginNotifications, setLoginNotifications] = useState(true);
  const [ipWhitelist, setIpWhitelist] = useState("");
  const [requireMfaForSensitive, setRequireMfaForSensitive] = useState(true);
  const [passwordHistory, setPasswordHistory] = useState(true);

  const [profileVisibility, setProfileVisibility] = useState<"public" | "private" | "friends">("private");
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowDataCollection, setAllowDataCollection] = useState(false);
  const [allowPersonalizedAds, setAllowPersonalizedAds] = useState(false);
  const [showInSearch, setShowInSearch] = useState(false);
  const [allowThirdPartySharing, setAllowThirdPartySharing] = useState(false);

  const [emailDigest, setEmailDigest] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promoNotifications, setPromoNotifications] = useState(false);

  const [theme, setTheme] = useState<"light" | "dark" | "system">("dark");
  const [compactMode, setCompactMode] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState("medium");
  const [reduceMotion, setReduceMotion] = useState(false);

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [connectedApps, setConnectedApps] = useState<ConnectedApp[]>([]);
  const [webhooks, setWebhooks] = useState<Webhook[]>([]);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteStep, setDeleteStep] = useState(1);

  const [showDeleteDataDialog, setShowDeleteDataDialog] = useState(false);
  const [dataToDelete, setDataToDelete] = useState({
    activityLogs: false,
    apiKeys: false,
    sessions: false,
    webhooks: false,
    connectedApps: false,
    billingHistory: false,
  });

  const [showExportDialog, setShowExportDialog] = useState(false);
  const [exportFormat, setExportFormat] = useState<"json" | "csv" | "xml">("json");
  const [exportScope, setExportScope] = useState<"all" | "profile" | "activity" | "billing">("all");

  const email = user?.email || "";
  const fullName = profile?.full_name || "User";

  useEffect(() => {
    loadActivityLogs();
    loadConnectedApps();
    loadWebhooks();
    loadApiKeys();
    loadSessions();
  }, []);

  const loadActivityLogs = async () => {
    const mockLogs: ActivityLog[] = [
      {
        id: "1",
        action: "LOGIN",
        description: "Successful login from Chrome on Windows",
        ip_address: "103.28.148.1",
        user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        location: "Jakarta, Indonesia",
        timestamp: new Date().toISOString(),
        status: "success",
        device: "Desktop",
      },
      {
        id: "2",
        action: "PASSWORD_CHANGE",
        description: "Password changed successfully",
        ip_address: "103.28.148.1",
        user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        location: "Jakarta, Indonesia",
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        status: "success",
        device: "Desktop",
      },
      {
        id: "3",
        action: "LOGIN_FAILED",
        description: "Failed login attempt - wrong password",
        ip_address: "45.123.67.89",
        user_agent: "Mozilla/5.0 (Linux; Android 12)",
        location: "Unknown",
        timestamp: new Date(Date.now() - 172800000).toISOString(),
        status: "failed",
        device: "Mobile",
      },
    ];
    setActivityLogs(mockLogs);
  };

  const loadConnectedApps = async () => {
    const mockApps: ConnectedApp[] = [
      {
        id: "1",
        name: "Google",
        icon: "G",
        permissions: ["profile", "email"],
        connected_at: "2026-01-15",
        last_used: "2026-07-10",
        status: "active",
      },
    ];
    setConnectedApps(mockApps);
  };

  const loadWebhooks = async () => {
    setWebhooks([]);
  };

  const loadApiKeys = async () => {
    setApiKeys([]);
  };

  const loadSessions = async () => {
    const mockSessions: Session[] = [
      {
        id: "1",
        device: "Desktop",
        browser: "Chrome",
        os: "Windows 11",
        ip_address: "103.28.148.1",
        location: "Jakarta, Indonesia",
        created_at: new Date().toISOString(),
        last_active: new Date().toISOString(),
        is_current: true,
      },
    ];
    setSessions(mockSessions);
  };

  const sections = [
    { id: "general" as SettingsSection, label: "General", icon: SettingsIcon, category: "Preferences" },
    { id: "security" as SettingsSection, label: "Security", icon: Shield, category: "Security" },
    { id: "privacy" as SettingsSection, label: "Privacy", icon: Eye, category: "Security" },
    { id: "sessions" as SettingsSection, label: "Sessions", icon: Monitor, category: "Security" },
    { id: "notifications" as SettingsSection, label: "Notifications", icon: Bell, category: "Preferences" },
    { id: "appearance" as SettingsSection, label: "Appearance", icon: Palette, category: "Preferences" },
    { id: "integrations" as SettingsSection, label: "Integrations", icon: Users, category: "Developer" },
    { id: "api" as SettingsSection, label: "API Keys", icon: Key, category: "Developer" },
    { id: "webhooks" as SettingsSection, label: "Webhooks", icon: Webhook, category: "Developer" },
    { id: "activity" as SettingsSection, label: "Activity Logs", icon: Activity, category: "Data" },
    { id: "data" as SettingsSection, label: "Data Management", icon: Database, category: "Data" },
    { id: "billing" as SettingsSection, label: "Billing", icon: CreditCard, category: "Account" },
    { id: "advanced" as SettingsSection, label: "Advanced", icon: Code2, category: "Developer" },
    { id: "danger" as SettingsSection, label: "Danger Zone", icon: AlertTriangle, category: "Security" },
  ];

  const groupedSections = sections.reduce(
    (acc, section) => {
      if (!acc[section.category]) acc[section.category] = [];
      acc[section.category].push(section);
      return acc;
    },
    {} as Record<string, typeof sections>
  );

  const handleSaveGeneral = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("General settings saved");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSecurity = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("Security settings saved");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePrivacy = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("Privacy settings saved");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotifications = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("Notification settings saved");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAppearance = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("Appearance settings saved");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeSession = async (id: string) => {
    if (!confirm("Revoke this session?")) return;
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setSessions(prev => prev.filter(s => s.id !== id));
      toast.success("Session revoked");
    } catch (error) {
      toast.error("Failed to revoke session");
    }
  };

  const handleRevokeAllSessions = async () => {
    if (!confirm("Revoke all other sessions?")) return;
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setSessions(prev => prev.filter(s => s.is_current));
      toast.success("All other sessions revoked");
    } catch (error) {
      toast.error("Failed to revoke sessions");
    }
  };

  const handleRevokeApp = async (id: string) => {
    if (!confirm("Revoke access for this app?")) return;
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setConnectedApps(prev => prev.filter(a => a.id !== id));
      toast.success("App access revoked");
    } catch (error) {
      toast.error("Failed to revoke app");
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteStep === 1) {
      setDeleteStep(2);
      return;
    }
    if (deleteStep === 2) {
      setDeleteStep(3);
      return;
    }
    
    if (deleteConfirmText !== "DELETE") {
      toast.error("Please type DELETE to confirm");
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success("Account deleted successfully");
      setShowDeleteDialog(false);
      await signOut();
      router.push("/");
    } catch (error) {
      toast.error("Failed to delete account");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteData = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success("Selected data deleted");
      setShowDeleteDataDialog(false);
      setDataToDelete({
        activityLogs: false,
        apiKeys: false,
        sessions: false,
        webhooks: false,
        connectedApps: false,
        billingHistory: false,
      });
    } catch (error) {
      toast.error("Failed to delete data");
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success(`Data exported as ${exportFormat.toUpperCase()}`);
      setShowExportDialog(false);
    } catch (error) {
      toast.error("Failed to export data");
    } finally {
      setLoading(false);
    }
  };

  const handleClearActivityLogs = async () => {
    if (!confirm("Clear all activity logs?")) return;
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setActivityLogs([]);
      toast.success("Activity logs cleared");
    } catch (error) {
      toast.error("Failed to clear logs");
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      success: "bg-green-500/10 text-green-400 border-green-500/20",
      failed: "bg-red-500/10 text-red-400 border-red-500/20",
      warning: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      active: "bg-green-500/10 text-green-400 border-green-500/20",
      paused: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      revoked: "bg-red-500/10 text-red-400 border-red-500/20",
    };
    return styles[status] || styles.success;
  };

  return (
    <AccountLayout 
      title="Settings" 
      description="Manage your account settings, security, privacy, and data"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-3">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl sticky top-24">
            <CardContent className="p-2">
              <div className="space-y-1 mb-4 px-2 pt-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    placeholder="Search settings..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-zinc-950/50 border-zinc-800 text-sm"
                  />
                </div>
              </div>
              
              {Object.entries(groupedSections).map(([category, items]) => (
                <div key={category} className="mb-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2 px-3">
                    {category}
                  </p>
                  <div className="space-y-1">
                    {items
                      .filter(item => 
                        item.label.toLowerCase().includes(searchQuery.toLowerCase())
                      )
                      .map((section) => {
                        const Icon = section.icon;
                        const isActive = activeSection === section.id;
                        return (
                          <button
                            key={section.id}
                            onClick={() => setActiveSection(section.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                              isActive
                                ? "bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/30"
                                : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200 border border-transparent"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{section.label}</span>
                            {section.id === "danger" && (
                              <AlertCircle className="w-3 h-3 text-red-400 ml-auto" />
                            )}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-9 space-y-6">
          {activeSection === "general" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                    <SettingsIcon className="w-5 h-5 text-[#00d4aa]" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">General Settings</CardTitle>
                    <CardDescription className="text-zinc-400">Configure your general preferences</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Language</Label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="id">Bahasa Indonesia</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="ja">日本語</SelectItem>
                        <SelectItem value="zh">中文</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Timezone</Label>
                    <Select value={timezone} onValueChange={setTimezone}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Jakarta">Asia/Jakarta (WIB)</SelectItem>
                        <SelectItem value="Asia/Makassar">Asia/Makassar (WITA)</SelectItem>
                        <SelectItem value="Asia/Jayapura">Asia/Jayapura (WIT)</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Date Format</Label>
                    <Select value={dateFormat} onValueChange={setDateFormat}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Time Format</Label>
                    <Select value={timeFormat} onValueChange={setTimeFormat}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="24h">24 Hour</SelectItem>
                        <SelectItem value="12h">12 Hour (AM/PM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label className="text-zinc-300 text-xs">Currency</Label>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="IDR">IDR - Indonesian Rupiah</SelectItem>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="SGD">SGD - Singapore Dollar</SelectItem>
                        <SelectItem value="MYR">MYR - Malaysian Ringgit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator className="bg-zinc-800/50" />

                <div className="flex justify-end gap-3">
                  <Button variant="outline" className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800">
                    Reset
                  </Button>
                  <Button onClick={handleSaveGeneral} disabled={loading} className="bg-[#00d4aa] hover:bg-[#00b894]">
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "security" && (
            <div className="space-y-6">
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <Shield className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Security Settings</CardTitle>
                      <CardDescription className="text-zinc-400">Protect your account with advanced security</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-green-500/10">
                        <Fingerprint className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-medium text-zinc-200">Two-Factor Authentication</p>
                        <p className="text-xs text-zinc-500">Add an extra layer of security to your account</p>
                      </div>
                    </div>
                    <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Session Timeout (minutes)</Label>
                    <Input
                      type="number"
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(e.target.value)}
                      className="bg-zinc-950/50 border-zinc-800"
                      placeholder="30"
                    />
                    <p className="text-xs text-zinc-500">Automatically logout after inactivity</p>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div>
                      <p className="font-medium text-zinc-200">Login Notifications</p>
                      <p className="text-xs text-zinc-500">Get notified of new login attempts</p>
                    </div>
                    <Switch checked={loginNotifications} onCheckedChange={setLoginNotifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div>
                      <p className="font-medium text-zinc-200">MFA for Sensitive Actions</p>
                      <p className="text-xs text-zinc-500">Require MFA for password changes, deletion, etc.</p>
                    </div>
                    <Switch checked={requireMfaForSensitive} onCheckedChange={setRequireMfaForSensitive} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div>
                      <p className="font-medium text-zinc-200">Password History</p>
                      <p className="text-xs text-zinc-500">Prevent reuse of previous passwords</p>
                    </div>
                    <Switch checked={passwordHistory} onCheckedChange={setPasswordHistory} />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">IP Whitelist</Label>
                    <Textarea
                      value={ipWhitelist}
                      onChange={(e) => setIpWhitelist(e.target.value)}
                      rows={3}
                      className="bg-zinc-950/50 border-zinc-800 font-mono text-xs"
                      placeholder="192.168.1.1&#10;10.0.0.0/8"
                    />
                    <p className="text-xs text-zinc-500">Only allow login from these IP addresses (one per line)</p>
                  </div>

                  <Separator className="bg-zinc-800/50" />

                  <div className="flex justify-end gap-3">
                    <Button onClick={handleSaveSecurity} disabled={loading} className="bg-[#00d4aa] hover:bg-[#00b894]">
                      {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      <Save className="w-4 h-4 mr-2" />
                      Save Security Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                  <CardTitle className="text-lg font-semibold text-zinc-100">Change Password</CardTitle>
                  <CardDescription className="text-zinc-400">Update your password regularly for better security</CardDescription>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Current Password</Label>
                    <Input type="password" className="bg-zinc-950/50 border-zinc-800" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">New Password</Label>
                    <Input type="password" className="bg-zinc-950/50 border-zinc-800" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-xs">Confirm New Password</Label>
                    <Input type="password" className="bg-zinc-950/50 border-zinc-800" />
                  </div>
                  <Button className="bg-[#00d4aa] hover:bg-[#00b894]">
                    <KeyRound className="w-4 h-4 mr-2" />
                    Update Password
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "privacy" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10">
                    <Eye className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Privacy Settings</CardTitle>
                    <CardDescription className="text-zinc-400">Control your privacy and data sharing</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label className="text-zinc-300 text-xs">Profile Visibility</Label>
                  <Select value={profileVisibility} onValueChange={(v: any) => setProfileVisibility(v)}>
                    <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public - Anyone can see</SelectItem>
                      <SelectItem value="friends">Friends Only</SelectItem>
                      <SelectItem value="private">Private - Only you</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Show Online Status</p>
                    <p className="text-xs text-zinc-500">Let others see when you're online</p>
                  </div>
                  <Switch checked={showOnlineStatus} onCheckedChange={setShowOnlineStatus} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Show in Search Results</p>
                    <p className="text-xs text-zinc-500">Allow your profile to appear in search</p>
                  </div>
                  <Switch checked={showInSearch} onCheckedChange={setShowInSearch} />
                </div>

                <Separator className="bg-zinc-800/50" />

                <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-yellow-300 text-sm">Data Collection</p>
                      <p className="text-xs text-yellow-200/70 mt-1">
                        These settings control how we collect and use your data
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Allow Data Collection</p>
                    <p className="text-xs text-zinc-500">Help us improve by collecting usage data</p>
                  </div>
                  <Switch checked={allowDataCollection} onCheckedChange={setAllowDataCollection} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Personalized Ads</p>
                    <p className="text-xs text-zinc-500">Show ads based on your interests</p>
                  </div>
                  <Switch checked={allowPersonalizedAds} onCheckedChange={setAllowPersonalizedAds} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Third-Party Data Sharing</p>
                    <p className="text-xs text-zinc-500">Share data with trusted partners</p>
                  </div>
                  <Switch checked={allowThirdPartySharing} onCheckedChange={setAllowThirdPartySharing} />
                </div>

                <Separator className="bg-zinc-800/50" />

                <div className="flex justify-end gap-3">
                  <Button onClick={handleSavePrivacy} disabled={loading} className="bg-[#00d4aa] hover:bg-[#00b894]">
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    <Save className="w-4 h-4 mr-2" />
                    Save Privacy Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "sessions" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Monitor className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Active Sessions</CardTitle>
                      <CardDescription className="text-zinc-400">
                        {sessions.length} active session{sessions.length !== 1 ? "s" : ""}
                      </CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRevokeAllSessions}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Revoke All Others
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {sessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-zinc-800/50">
                          {session.device === "Mobile" ? (
                            <Smartphone className="w-5 h-5 text-zinc-400" />
                          ) : (
                            <Monitor className="w-5 h-5 text-zinc-400" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-zinc-200">
                              {session.browser} on {session.os}
                            </p>
                            {session.is_current && (
                              <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-xs">
                                Current
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-zinc-500 mt-1">
                            {session.location} • {session.ip_address}
                          </p>
                          <p className="text-xs text-zinc-500">
                            Last active: {new Date(session.last_active).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      {!session.is_current && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRevokeSession(session.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <LogOut className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "notifications" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-500/10">
                    <Bell className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Notification Preferences</CardTitle>
                    <CardDescription className="text-zinc-400">Choose how you want to be notified</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                {[
                  { label: "Email Digest", desc: "Receive daily email summary", value: emailDigest, setter: setEmailDigest, icon: Mail },
                  { label: "Push Notifications", desc: "Browser push notifications", value: pushEnabled, setter: setPushEnabled, icon: Bell },
                  { label: "SMS Alerts", desc: "Critical alerts via SMS", value: smsAlerts, setter: setSmsAlerts, icon: Smartphone },
                  { label: "Security Alerts", desc: "Login attempts and suspicious activity", value: securityAlerts, setter: setSecurityAlerts, icon: ShieldAlert },
                  { label: "Order Updates", desc: "Shipping and delivery notifications", value: orderUpdates, setter: setOrderUpdates, icon: Package },
                  { label: "Marketing Emails", desc: "Product news and promotions", value: marketingEmails, setter: setMarketingEmails, icon: Zap },
                  { label: "Promo Notifications", desc: "Special offers and discounts", value: promoNotifications, setter: setPromoNotifications, icon: Zap },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-zinc-800/50">
                          <Icon className="w-4 h-4 text-zinc-400" />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-zinc-200">{item.label}</p>
                          <p className="text-xs text-zinc-500">{item.desc}</p>
                        </div>
                      </div>
                      <Switch checked={item.value} onCheckedChange={item.setter} />
                    </div>
                  );
                })}

                <Separator className="bg-zinc-800/50" />

                <div className="flex justify-end gap-3">
                  <Button onClick={handleSaveNotifications} disabled={loading} className="bg-[#00d4aa] hover:bg-[#00b894]">
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    <Save className="w-4 h-4 mr-2" />
                    Save Preferences
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "appearance" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-pink-500/10">
                    <Palette className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Appearance</CardTitle>
                    <CardDescription className="text-zinc-400">Customize your interface</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <Label className="text-zinc-300 text-xs">Theme</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {(["light", "dark", "system"] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`p-4 rounded-xl border-2 transition-all capitalize ${
                          theme === t
                            ? "border-[#00d4aa]/50 bg-zinc-800/50"
                            : "border-zinc-800 hover:border-zinc-700"
                        }`}
                      >
                        <p className="font-medium text-sm text-zinc-300">{t}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 text-xs">Font Size</Label>
                  <Select value={fontSize} onValueChange={setFontSize}>
                    <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Compact Mode</p>
                    <p className="text-xs text-zinc-500">Reduce spacing and padding</p>
                  </div>
                  <Switch checked={compactMode} onCheckedChange={setCompactMode} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Animations</p>
                    <p className="text-xs text-zinc-500">Enable UI animations</p>
                  </div>
                  <Switch checked={animationsEnabled} onCheckedChange={setAnimationsEnabled} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">High Contrast</p>
                    <p className="text-xs text-zinc-500">Increase contrast for better visibility</p>
                  </div>
                  <Switch checked={highContrast} onCheckedChange={setHighContrast} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Reduce Motion</p>
                    <p className="text-xs text-zinc-500">Minimize animations for accessibility</p>
                  </div>
                  <Switch checked={reduceMotion} onCheckedChange={setReduceMotion} />
                </div>

                <Separator className="bg-zinc-800/50" />

                <div className="flex justify-end gap-3">
                  <Button onClick={handleSaveAppearance} disabled={loading} className="bg-[#00d4aa] hover:bg-[#00b894]">
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    <Save className="w-4 h-4 mr-2" />
                    Apply Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "integrations" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-indigo-500/10">
                      <Users className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Connected Apps</CardTitle>
                      <CardDescription className="text-zinc-400">
                        {connectedApps.length} app{connectedApps.length !== 1 ? "s" : ""} connected
                      </CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {connectedApps.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                    <p className="text-zinc-400">No connected apps</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {connectedApps.map((app) => (
                      <div
                        key={app.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-red-500 text-white">
                              {app.icon}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-zinc-200">{app.name}</p>
                            <p className="text-xs text-zinc-500">
                              Connected {new Date(app.connected_at).toLocaleDateString()}
                            </p>
                            <div className="flex gap-1 mt-1">
                              {app.permissions.map((perm, idx) => (
                                <Badge key={idx} variant="outline" className="text-[10px] border-zinc-700">
                                  {perm}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRevokeApp(app.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "api" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-yellow-500/10">
                      <Key className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">API Keys</CardTitle>
                      <CardDescription className="text-zinc-400">
                        {apiKeys.length} active key{apiKeys.length !== 1 ? "s" : ""}
                      </CardDescription>
                    </div>
                  </div>
                  <Button size="sm" className="bg-[#00d4aa] hover:bg-[#00b894]">
                    <Plus className="w-4 h-4 mr-2" />
                    New Key
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {apiKeys.length === 0 ? (
                  <div className="text-center py-12">
                    <Key className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                    <p className="text-zinc-400">No API keys yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {apiKeys.map((key) => (
                      <div
                        key={key.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                      >
                        <div>
                          <p className="font-medium text-zinc-200">{key.name}</p>
                          <p className="text-xs text-zinc-500 font-mono mt-1">
                            {key.key.substring(0, 8)}••••••••
                          </p>
                        </div>
                        <Button variant="ghost" size="sm" className="text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "webhooks" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/10">
                      <Webhook className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Webhooks</CardTitle>
                      <CardDescription className="text-zinc-400">
                        {webhooks.length} webhook{webhooks.length !== 1 ? "s" : ""} configured
                      </CardDescription>
                    </div>
                  </div>
                  <Button size="sm" className="bg-[#00d4aa] hover:bg-[#00b894]">
                    <Plus className="w-4 h-4 mr-2" />
                    New Webhook
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {webhooks.length === 0 ? (
                  <div className="text-center py-12">
                    <Webhook className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                    <p className="text-zinc-400">No webhooks configured</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {webhooks.map((webhook) => (
                      <div
                        key={webhook.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-zinc-200 font-mono text-sm">{webhook.url}</p>
                            <Badge className={getStatusBadge(webhook.status)}>
                              {webhook.status}
                            </Badge>
                          </div>
                          <div className="flex gap-1 mt-2">
                            {webhook.events.map((event, idx) => (
                              <Badge key={idx} variant="outline" className="text-[10px] border-zinc-700">
                                {event}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "activity" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-teal-500/10">
                      <Activity className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Activity Logs</CardTitle>
                      <CardDescription className="text-zinc-400">
                        {activityLogs.length} recent activities
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleClearActivityLogs}
                      className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear All
                    </Button>
                    <Button variant="outline" size="sm" className="border-zinc-700">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {activityLogs.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                    <p className="text-zinc-400">No activity logs</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {activityLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex items-start justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${
                            log.status === "success" ? "bg-green-500/10" :
                            log.status === "failed" ? "bg-red-500/10" : "bg-yellow-500/10"
                          }`}>
                            {log.status === "success" ? (
                              <CheckCircle2 className="w-4 h-4 text-green-400" />
                            ) : log.status === "failed" ? (
                              <XCircle className="w-4 h-4 text-red-400" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-yellow-400" />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-zinc-200">{log.action}</p>
                              <Badge className={getStatusBadge(log.status)}>
                                {log.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-zinc-400 mt-1">{log.description}</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                              <span className="flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                {log.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Monitor className="w-3 h-3" />
                                {log.device}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {new Date(log.timestamp).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "data" && (
            <div className="space-y-6">
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Database className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Data Management</CardTitle>
                      <CardDescription className="text-zinc-400">Export, download, or delete your data</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4 text-zinc-400" />
                        <p className="font-medium text-zinc-200">Storage Usage</p>
                      </div>
                      <Badge className="bg-blue-500/10 text-blue-400">2.4 GB / 10 GB</Badge>
                    </div>
                    <div className="w-full bg-zinc-800 rounded-full h-2">
                      <div className="bg-gradient-to-r from-[#00d4aa] to-cyan-500 h-2 rounded-full" style={{ width: "24%" }}></div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-zinc-500">
                      <span>24% used</span>
                      <span>7.6 GB available</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: "Profile", size: "12 MB", icon: User },
                      { label: "Activity Logs", size: "45 MB", icon: Activity },
                      { label: "API Keys", size: "2 MB", icon: Key },
                      { label: "Sessions", size: "8 MB", icon: Monitor },
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <div key={idx} className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                          <Icon className="w-4 h-4 text-zinc-400 mb-2" />
                          <p className="text-sm font-medium text-zinc-200">{item.label}</p>
                          <p className="text-xs text-zinc-500">{item.size}</p>
                        </div>
                      );
                    })}
                  </div>

                  <Separator className="bg-zinc-800/50" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Button
                      onClick={() => setShowExportDialog(true)}
                      variant="outline"
                      className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 h-auto py-4"
                    >
                      <div className="flex flex-col items-start gap-1">
                        <div className="flex items-center gap-2">
                          <Download className="w-4 h-4 text-[#00d4aa]" />
                          <span className="font-medium">Export Data</span>
                        </div>
                        <span className="text-xs text-zinc-500">Download all your data</span>
                      </div>
                    </Button>

                    <Button
                      onClick={() => setShowDeleteDataDialog(true)}
                      variant="outline"
                      className="border-red-500/30 bg-red-500/5 hover:bg-red-500/10 h-auto py-4 text-red-400"
                    >
                      <div className="flex flex-col items-start gap-1">
                        <div className="flex items-center gap-2">
                          <Trash2 className="w-4 h-4" />
                          <span className="font-medium">Delete Data</span>
                        </div>
                        <span className="text-xs text-red-300/70">Selectively delete data</span>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-950/10 border-blue-500/20 backdrop-blur-xl">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-blue-300 mb-1">GDPR Compliance</p>
                      <p className="text-sm text-blue-200/70">
                        You have the right to access, export, and delete your personal data at any time.
                        All data operations comply with GDPR and local privacy regulations.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "billing" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <CreditCard className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Billing & Subscription</CardTitle>
                    <CardDescription className="text-zinc-400">Manage your subscription and payment methods</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-[#00d4aa]/10 to-cyan-500/10 border border-[#00d4aa]/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-zinc-400 mb-1">Current Plan</p>
                      <p className="text-2xl font-bold text-zinc-100">Pro Plan</p>
                      <p className="text-sm text-[#00d4aa] mt-1">Rp 299.000/month</p>
                    </div>
                    <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                      ACTIVE
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <p className="text-xs text-zinc-500 mb-1">Next Billing Date</p>
                    <p className="font-semibold text-zinc-200">August 6, 2026</p>
                  </div>
                  <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <p className="text-xs text-zinc-500 mb-1">Payment Method</p>
                    <p className="font-semibold text-zinc-200">Visa •••• 4242</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 border-zinc-700">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Update Payment
                  </Button>
                  <Button variant="outline" className="flex-1 border-zinc-700">
                    <FileDown className="w-4 h-4 mr-2" />
                    View Invoices
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "advanced" && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-500/10">
                    <Code2 className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Advanced Settings</CardTitle>
                    <CardDescription className="text-zinc-400">Developer and power user options</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Developer Mode</p>
                    <p className="text-xs text-zinc-500">Enable developer features and debug tools</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">Beta Features</p>
                    <p className="text-xs text-zinc-500">Try experimental features before release</p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div>
                    <p className="font-medium text-zinc-200">API Rate Limit</p>
                    <p className="text-xs text-zinc-500">Current: 1000 requests/hour</p>
                  </div>
                  <Button variant="outline" size="sm" className="border-zinc-700">
                    Configure
                  </Button>
                </div>

                <Separator className="bg-zinc-800/50" />

                <div className="space-y-2">
                  <Button variant="outline" className="w-full border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Download Activity Log
                  </Button>
                  <Button variant="outline" className="w-full border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 justify-start">
                    <Archive className="w-4 h-4 mr-2" />
                    Archive Account
                  </Button>
                  <Button variant="outline" className="w-full border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 justify-start">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset All Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {activeSection === "danger" && (
            <div className="space-y-6">
              <Card className="bg-red-950/10 border-red-500/20 backdrop-blur-xl">
                <CardHeader className="border-b border-red-500/10 bg-red-950/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-red-500/20">
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-red-400">Danger Zone</CardTitle>
                      <CardDescription className="text-red-300/70">
                        Irreversible and destructive actions
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Database className="w-4 h-4 text-orange-400" />
                          <p className="font-semibold text-zinc-200">Delete All Data</p>
                        </div>
                        <p className="text-sm text-zinc-400">
                          Permanently delete all your data including activity logs, API keys, sessions, and more.
                          This action cannot be undone.
                        </p>
                      </div>
                      <Button
                        onClick={() => setShowDeleteDataDialog(true)}
                        variant="outline"
                        className="border-orange-500/30 text-orange-400 hover:bg-orange-500/10 flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Data
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-red-500/5 border border-red-500/20">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <UserX className="w-4 h-4 text-red-400" />
                          <p className="font-semibold text-red-300">Delete Account</p>
                        </div>
                        <p className="text-sm text-red-200/70">
                          Permanently delete your account and all associated data. This action is irreversible
                          and will remove all your data, subscriptions, and access.
                        </p>
                      </div>
                      <Button
                        onClick={() => {
                          setDeleteStep(1);
                          setShowDeleteDialog(true);
                        }}
                        variant="destructive"
                        className="bg-red-600 hover:bg-red-700 flex-shrink-0"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Delete Account
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                    <div className="flex items-start gap-2">
                      <AlertOctagon className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                      <div className="text-xs text-yellow-200/80">
                        <p className="font-semibold mb-1">Warning</p>
                        <p>These actions are permanent and cannot be reversed. Please make sure you understand the consequences before proceeding.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="w-5 h-5" />
              Delete Account
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              This action is permanent and cannot be undone
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {deleteStep === 1 && (
              <>
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <p className="text-sm text-red-300">
                    You are about to permanently delete your account. All data will be lost.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-300 text-xs">Reason for deletion (optional)</Label>
                  <Select value={deleteReason} onValueChange={setDeleteReason}>
                    <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="not-using">Not using anymore</SelectItem>
                      <SelectItem value="too-expensive">Too expensive</SelectItem>
                      <SelectItem value="missing-features">Missing features</SelectItem>
                      <SelectItem value="privacy">Privacy concerns</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {deleteStep === 2 && (
              <>
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <p className="text-sm text-red-300 font-semibold mb-2">What will be deleted:</p>
                  <ul className="text-xs text-red-200/80 space-y-1">
                    <li>• All profile information</li>
                    <li>• Activity logs and history</li>
                    <li>• API keys and webhooks</li>
                    <li>• Connected apps and integrations</li>
                    <li>• Billing history and subscriptions</li>
                    <li>• All sessions and security data</li>
                  </ul>
                </div>
                <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <p className="text-xs text-yellow-300">
                    This action cannot be undone. Please proceed with caution.
                  </p>
                </div>
              </>
            )}

            {deleteStep === 3 && (
              <>
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <p className="text-sm text-red-300 font-semibold mb-2">
                    Final confirmation
                  </p>
                  <p className="text-xs text-red-200/80">
                    Type <span className="font-mono font-bold text-red-400">DELETE</span> to confirm account deletion
                  </p>
                </div>
                <Input
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Type DELETE"
                  className="bg-zinc-950/50 border-red-500/30 text-red-400 font-mono"
                />
              </>
            )}
          </div>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                if (deleteStep > 1) setDeleteStep(deleteStep - 1);
                else setShowDeleteDialog(false);
              }}
              className="border-zinc-700"
            >
              {deleteStep === 1 ? "Cancel" : "Back"}
            </Button>
            <Button
              onClick={handleDeleteAccount}
              disabled={loading || (deleteStep === 3 && deleteConfirmText !== "DELETE")}
              variant="destructive"
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <XCircle className="w-4 h-4 mr-2" />
              )}
              {deleteStep === 3 ? "Permanently Delete" : "Continue"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showDeleteDataDialog} onOpenChange={setShowDeleteDataDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-orange-400">
              <Database className="w-5 h-5" />
              Delete Data
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Select which data you want to delete
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {[
              { key: "activityLogs", label: "Activity Logs", desc: "All login and action history", icon: Activity },
              { key: "apiKeys", label: "API Keys", desc: "All generated API keys", icon: Key },
              { key: "sessions", label: "Sessions", desc: "All active sessions", icon: Monitor },
              { key: "webhooks", label: "Webhooks", desc: "All webhook configurations", icon: Webhook },
              { key: "connectedApps", label: "Connected Apps", desc: "All third-party integrations", icon: Users },
              { key: "billingHistory", label: "Billing History", desc: "All invoices and payment records", icon: CreditCard },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all cursor-pointer ${
                    dataToDelete[item.key as keyof typeof dataToDelete]
                      ? "bg-orange-500/10 border-orange-500/30"
                      : "bg-zinc-950/50 border-zinc-800 hover:border-zinc-700"
                  }`}
                  onClick={() =>
                    setDataToDelete(prev => ({
                      ...prev,
                      [item.key]: !prev[item.key as keyof typeof prev],
                    }))
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-zinc-400" />
                    <div>
                      <p className="font-medium text-sm text-zinc-200">{item.label}</p>
                      <p className="text-xs text-zinc-500">{item.desc}</p>
                    </div>
                  </div>
                  {dataToDelete[item.key as keyof typeof dataToDelete] ? (
                    <CheckCircle2 className="w-5 h-5 text-orange-400" />
                  ) : (
                    <div className="w-5 h-5 rounded border border-zinc-700" />
                  )}
                </div>
              );
            })}
          </div>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowDeleteDataDialog(false)}
              className="border-zinc-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteData}
              disabled={loading || !Object.values(dataToDelete).some(v => v)}
              className="bg-orange-600 hover:bg-orange-700"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4 mr-2" />
              )}
              Delete Selected
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Download className="w-5 h-5" />
              Export Data
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Download your data in your preferred format
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-300 text-xs">Export Format</Label>
              <div className="grid grid-cols-3 gap-2">
                {(["json", "csv", "xml"] as const).map((format) => (
                  <button
                    key={format}
                    onClick={() => setExportFormat(format)}
                    className={`p-3 rounded-lg border-2 transition-all uppercase font-mono text-sm ${
                      exportFormat === format
                        ? "border-[#00d4aa] bg-[#00d4aa]/10 text-[#00d4aa]"
                        : "border-zinc-800 bg-zinc-950/50 text-zinc-400"
                    }`}
                  >
                    {format}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-xs">Data Scope</Label>
              <Select value={exportScope} onValueChange={(v: any) => setExportScope(v)}>
                <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Data</SelectItem>
                  <SelectItem value="profile">Profile Only</SelectItem>
                  <SelectItem value="activity">Activity Logs</SelectItem>
                  <SelectItem value="billing">Billing History</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-400 mt-0.5" />
                <p className="text-xs text-blue-300">
                  Your export will be prepared and available for download within a few minutes.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowExportDialog(false)}
              className="border-zinc-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleExportData}
              disabled={loading}
              className="bg-[#00d4aa] hover:bg-[#00b894]"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Download className="w-4 h-4 mr-2" />
              )}
              Export Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}

function Package({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m7.5 4.27 9 5.15" /><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
    </svg>
  );
}