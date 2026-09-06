"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Key, Trash2, Copy, Loader2, Plus, Eye, EyeOff, Shield,
  CheckCircle2, XCircle, Clock, Calendar, Activity, Zap,
  AlertTriangle, Info, ExternalLink, RefreshCw, Search,
  Filter, Download, Upload, Code2, Terminal, Globe,
  Webhook, Lock, Unlock, Fingerprint, Server, Database,
  BarChart3, TrendingUp, TrendingDown, Users, Package,
  FileText, BookOpen, MessageSquare, Bell, Settings,
  ChevronRight, ChevronDown, ChevronUp, MoreVertical,
  Edit2, Save, X, Hash, HashIcon, Radio, Wifi,
  ShieldCheck, ShieldAlert, KeyRound, KeySquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import AccountLayout from "@/components/account/AccountLayout";
import { useAuth } from "@/hooks/useAuth";

interface ApiKey {
  id: string;
  name: string;
  key: string;
  prefix?: string;
  permissions: string[];
  created_at: string;
  last_used_at?: string;
  expires_at?: string;
  is_active: boolean;
  request_count: number;
  rate_limit: number;
  description?: string;
}

interface Webhook {
  id: string;
  url: string;
  events: string[];
  status: "active" | "paused" | "failed";
  created_at: string;
  last_triggered?: string;
  success_rate: number;
  secret?: string;
}

interface ApiUsage {
  total_requests: number;
  requests_today: number;
  requests_this_month: number;
  avg_response_time: number;
  error_rate: number;
  success_rate: number;
}

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  status: "connected" | "disconnected" | "error";
  connected_at?: string;
  last_sync?: string;
}

const AVAILABLE_PERMISSIONS = [
  { id: "read", label: "Read", description: "Read access to resources", icon: Eye },
  { id: "write", label: "Write", description: "Create and update resources", icon: Edit2 },
  { id: "delete", label: "Delete", description: "Delete resources", icon: Trash2 },
  { id: "admin", label: "Admin", description: "Full administrative access", icon: Shield },
  { id: "webhook", label: "Webhooks", description: "Manage webhooks", icon: Webhook },
  { id: "billing", label: "Billing", description: "Access billing information", icon: Package },
];

const RATE_LIMIT_OPTIONS = [
  { value: "60", label: "60 requests/minute" },
  { value: "300", label: "300 requests/minute" },
  { value: "1000", label: "1000 requests/minute" },
  { value: "5000", label: "5000 requests/minute" },
];

export default function ApiClient() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState("keys");
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [apiKeys, setApiKeys] = useState<ApiKey[]>([
    {
      id: "key_1",
      name: "Production App",
      key: "rn_prod_a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6",
      prefix: "rn_prod_",
      permissions: ["read", "write"],
      created_at: "2026-01-15T10:00:00Z",
      last_used_at: new Date(Date.now() - 3600000).toISOString(),
      expires_at: "2027-01-15T10:00:00Z",
      is_active: true,
      request_count: 45230,
      rate_limit: 1000,
      description: "Main production application API key",
    },
    {
      id: "key_2",
      name: "Development Test",
      key: "rn_dev_x9y8z7w6v5u4t3s2r1q0p9o8n7m6l5k4",
      prefix: "rn_dev_",
      permissions: ["read", "write", "delete"],
      created_at: "2026-03-20T14:30:00Z",
      last_used_at: new Date(Date.now() - 86400000).toISOString(),
      expires_at: "2027-03-20T14:30:00Z",
      is_active: true,
      request_count: 12450,
      rate_limit: 300,
      description: "Development and testing environment",
    },
    {
      id: "key_3",
      name: "Mobile App",
      key: "rn_mob_m1n2b3v4c5x6z7a8s9d0f1g2h3j4k5l6",
      prefix: "rn_mob_",
      permissions: ["read"],
      created_at: "2026-05-10T09:15:00Z",
      last_used_at: new Date(Date.now() - 7200000).toISOString(),
      is_active: true,
      request_count: 8920,
      rate_limit: 60,
      description: "Mobile application read-only access",
    },
  ]);

  const [webhooks, setWebhooks] = useState<Webhook[]>([
    {
      id: "wh_1",
      url: "https://api.example.com/webhooks/riznet",
      events: ["user.created", "user.updated", "order.completed"],
      status: "active",
      created_at: "2026-02-01T12:00:00Z",
      last_triggered: new Date(Date.now() - 1800000).toISOString(),
      success_rate: 99.5,
    },
    {
      id: "wh_2",
      url: "https://hooks.slack.com/services/T00/B00/xxx",
      events: ["order.completed", "payment.failed"],
      status: "active",
      created_at: "2026-04-15T08:30:00Z",
      last_triggered: new Date(Date.now() - 3600000).toISOString(),
      success_rate: 100,
    },
  ]);

  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "int_1",
      name: "GitHub",
      description: "Sync repositories and deployments",
      icon: "",
      category: "Development",
      status: "connected",
      connected_at: "2026-01-20T10:00:00Z",
      last_sync: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: "int_2",
      name: "Slack",
      description: "Receive notifications and alerts",
      icon: "",
      category: "Communication",
      status: "connected",
      connected_at: "2026-02-15T14:30:00Z",
      last_sync: new Date(Date.now() - 1800000).toISOString(),
    },
    {
      id: "int_3",
      name: "Stripe",
      description: "Process payments and subscriptions",
      icon: "",
      category: "Payment",
      status: "connected",
      connected_at: "2026-03-01T09:00:00Z",
      last_sync: new Date(Date.now() - 7200000).toISOString(),
    },
    {
      id: "int_4",
      name: "Google Analytics",
      description: "Track user behavior and metrics",
      icon: "📊",
      category: "Analytics",
      status: "disconnected",
    },
    {
      id: "int_5",
      name: "AWS S3",
      description: "Cloud storage for files",
      icon: "",
      category: "Storage",
      status: "disconnected",
    },
  ]);

  const [apiUsage, setApiUsage] = useState<ApiUsage>({
    total_requests: 66600,
    requests_today: 1247,
    requests_this_month: 15420,
    avg_response_time: 145,
    error_rate: 0.8,
    success_rate: 99.2,
  });

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyDescription, setNewKeyDescription] = useState("");
  const [newKeyPermissions, setNewKeyPermissions] = useState<string[]>(["read"]);
  const [newKeyRateLimit, setNewKeyRateLimit] = useState("1000");
  const [newKeyExpiry, setNewKeyExpiry] = useState("1year");
  const [showApiKey, setShowApiKey] = useState<string | null>(null);
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const [showWebhookModal, setShowWebhookModal] = useState(false);
  const [newWebhookUrl, setNewWebhookUrl] = useState("");
  const [newWebhookEvents, setNewWebhookEvents] = useState<string[]>([]);

  const [showKeyDetails, setShowKeyDetails] = useState<ApiKey | null>(null);

  useEffect(() => {
    loadApiKeys();
    loadApiUsage();
  }, []);

  const loadApiKeys = async () => {
    try {
    } catch (error) {
      console.error("Failed to load API keys:", error);
    }
  };

  const loadApiUsage = async () => {
    try {
    } catch (error) {
      console.error("Failed to load API usage:", error);
    }
  };

  const handleCreateKey = async () => {
    if (!newKeyName.trim()) {
      toast.error("API key name is required");
      return;
    }

    if (newKeyPermissions.length === 0) {
      toast.error("Please select at least one permission");
      return;
    }

    setLoading(true);
    try {
      const generatedKey = `rn_${newKeyName.toLowerCase().replace(/\s+/g, '_')}_${generateRandomString(32)}`;
      
      const newKey: ApiKey = {
        id: `key_${Date.now()}`,
        name: newKeyName.trim(),
        key: generatedKey,
        prefix: generatedKey.substring(0, 8),
        permissions: newKeyPermissions,
        created_at: new Date().toISOString(),
        expires_at: calculateExpiryDate(newKeyExpiry),
        is_active: true,
        request_count: 0,
        rate_limit: parseInt(newKeyRateLimit),
        description: newKeyDescription,
      };

      setApiKeys(prev => [newKey, ...prev]);
      setShowApiKey(generatedKey);
      setNewKeyName("");
      setNewKeyDescription("");
      setNewKeyPermissions(["read"]);
      toast.success("API Key created successfully");
    } catch (error) {
      toast.error("Failed to create API key");
    } finally {
      setLoading(false);
    }
  };

  const handleRevokeKey = async (id: string) => {
    const key = apiKeys.find(k => k.id === id);
    if (!key) return;

    if (!confirm(`Are you sure you want to revoke "${key.name}"? This action cannot be undone.`)) {
      return;
    }

    setLoading(true);
    try {
      setApiKeys(prev => prev.filter(k => k.id !== id));
      toast.success("API Key revoked successfully");
    } catch (error) {
      toast.error("Failed to revoke API key");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleKeyStatus = async (id: string) => {
    try {
      setApiKeys(prev => prev.map(k => 
        k.id === id ? { ...k, is_active: !k.is_active } : k
      ));
      const key = apiKeys.find(k => k.id === id);
      toast.success(`API key ${key?.is_active ? "disabled" : "enabled"}`);
    } catch (error) {
      toast.error("Failed to update key status");
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyId(id);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleCreateWebhook = async () => {
    if (!newWebhookUrl.trim()) {
      toast.error("Webhook URL is required");
      return;
    }

    if (!isValidUrl(newWebhookUrl)) {
      toast.error("Please enter a valid URL");
      return;
    }

    if (newWebhookEvents.length === 0) {
      toast.error("Please select at least one event");
      return;
    }

    setLoading(true);
    try {
      const newWebhook: Webhook = {
        id: `wh_${Date.now()}`,
        url: newWebhookUrl.trim(),
        events: newWebhookEvents,
        status: "active",
        created_at: new Date().toISOString(),
        success_rate: 100,
      };

      setWebhooks(prev => [newWebhook, ...prev]);
      setNewWebhookUrl("");
      setNewWebhookEvents([]);
      setShowWebhookModal(false);
      toast.success("Webhook created successfully");
    } catch (error) {
      toast.error("Failed to create webhook");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteWebhook = async (id: string) => {
    if (!confirm("Delete this webhook?")) return;

    try {
      setWebhooks(prev => prev.filter(w => w.id !== id));
      toast.success("Webhook deleted");
    } catch (error) {
      toast.error("Failed to delete webhook");
    }
  };

  const togglePermission = (permission: string) => {
    setNewKeyPermissions(prev =>
      prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission]
    );
  };

  const toggleWebhookEvent = (event: string) => {
    setNewWebhookEvents(prev =>
      prev.includes(event)
        ? prev.filter(e => e !== event)
        : [...prev, event]
    );
  };

  const generateRandomString = (length: number): string => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  };

  const calculateExpiryDate = (expiry: string): string => {
    const now = new Date();
    switch (expiry) {
      case "30days":
        return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
      case "90days":
        return new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString();
      case "1year":
        return new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();
      case "never":
        return "";
      default:
        return new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();
    }
  };

  const isValidUrl = (string: string): boolean => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = Math.floor((now.getTime() - time.getTime()) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const maskKey = (key: string): string => {
    if (key.length <= 8) return key;
    return `${key.substring(0, 8)}${"•".repeat(24)}${key.substring(key.length - 4)}`;
  };

  const filteredKeys = apiKeys.filter(key =>
    key.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    key.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalKeys: apiKeys.length,
    activeKeys: apiKeys.filter(k => k.is_active).length,
    totalRequests: apiUsage.total_requests,
    totalWebhooks: webhooks.length,
  };

  return (
    <AccountLayout
      title="API & Integrations"
      description="Manage your API keys, webhooks, and third-party integrations"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Key className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.activeKeys}</p>
                <p className="text-xs text-zinc-500">Active Keys</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Activity className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{(stats.totalRequests / 1000).toFixed(1)}K</p>
                <p className="text-xs text-zinc-500">Total Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Webhook className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.totalWebhooks}</p>
                <p className="text-xs text-zinc-500">Webhooks</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                <TrendingUp className="w-5 h-5 text-[#00d4aa]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{apiUsage.success_rate}%</p>
                <p className="text-xs text-zinc-500">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
          <TabsTrigger value="keys" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Key className="w-4 h-4 mr-2" />
            API Keys ({apiKeys.length})
          </TabsTrigger>
          <TabsTrigger value="webhooks" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Webhook className="w-4 h-4 mr-2" />
            Webhooks ({webhooks.length})
          </TabsTrigger>
          <TabsTrigger value="integrations" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Globe className="w-4 h-4 mr-2" />
            Integrations ({integrations.filter(i => i.status === "connected").length})
          </TabsTrigger>
          <TabsTrigger value="usage" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <BarChart3 className="w-4 h-4 mr-2" />
            Usage
          </TabsTrigger>
          <TabsTrigger value="docs" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <BookOpen className="w-4 h-4 mr-2" />
            Documentation
          </TabsTrigger>
        </TabsList>

        <TabsContent value="keys" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    placeholder="Search API keys..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-zinc-950/50 border-zinc-800"
                  />
                </div>
                <Button onClick={() => setShowCreateModal(true)} className="bg-[#00d4aa] hover:bg-[#00b894]">
                  <Plus className="w-4 h-4 mr-2" />
                  Create API Key
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-yellow-500/5 border-yellow-500/20 backdrop-blur-xl">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-yellow-300 text-sm">Security Notice</p>
                  <p className="text-xs text-yellow-200/70 mt-1">
                    API keys grant access to your account. Keep them secure and never share them publicly.
                    Rotate keys regularly and revoke any compromised keys immediately.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {filteredKeys.length === 0 ? (
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardContent className="p-12 text-center">
                  <Key className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                  <p className="text-zinc-400 mb-4">No API keys found</p>
                  <Button onClick={() => setShowCreateModal(true)} className="bg-[#00d4aa] hover:bg-[#00b894]">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First API Key
                  </Button>
                </CardContent>
              </Card>
            ) : (
              filteredKeys.map((key) => (
                <Card
                  key={key.id}
                  className={`bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl hover:border-zinc-700 transition-all ${
                    !key.is_active ? "opacity-60" : ""
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1 min-w-0">
                        <div className={`p-3 rounded-xl ${
                          key.is_active
                            ? "bg-gradient-to-br from-[#00d4aa]/20 to-cyan-500/20 border border-[#00d4aa]/30"
                            : "bg-zinc-800/50 border border-zinc-700/50"
                        }`}>
                          <KeyRound className={`w-6 h-6 ${
                            key.is_active ? "text-[#00d4aa]" : "text-zinc-500"
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <h3 className="font-semibold text-zinc-100">{key.name}</h3>
                            <Badge className={
                              key.is_active
                                ? "bg-green-500/10 text-green-400 border-green-500/20"
                                : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                            }>
                              {key.is_active ? (
                                <><CheckCircle2 className="w-3 h-3 mr-1" /> Active</>
                              ) : (
                                <><XCircle className="w-3 h-3 mr-1" /> Inactive</>
                              )}
                            </Badge>
                          </div>
                          {key.description && (
                            <p className="text-sm text-zinc-400 mb-2">{key.description}</p>
                          )}
                          <div className="font-mono text-xs text-zinc-500 mb-3 bg-zinc-950/50 px-3 py-2 rounded border border-zinc-800 break-all">
                            {maskKey(key.key)}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Created {formatTimeAgo(key.created_at)}
                            </span>
                            {key.last_used_at && (
                              <span className="flex items-center gap-1">
                                <Activity className="w-3 h-3" />
                                Last used {formatTimeAgo(key.last_used_at)}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              {key.request_count.toLocaleString()} requests
                            </span>
                            {key.expires_at && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Expires {new Date(key.expires_at).toLocaleDateString("id-ID")}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-3">
                            {key.permissions.map(perm => (
                              <Badge key={perm} variant="outline" className="border-zinc-700 text-[10px]">
                                {perm}
                              </Badge>
                            ))}
                            <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-[10px]">
                              {key.rate_limit}/min
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(key.key, key.id)}
                          className="text-zinc-400 hover:text-zinc-200"
                          title="Copy API key"
                        >
                          {copiedKeyId === key.id ? (
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowKeyDetails(key)}
                          className="text-zinc-400 hover:text-zinc-200"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleKeyStatus(key.id)}
                          className={key.is_active ? "text-yellow-400 hover:text-yellow-300" : "text-green-400 hover:text-green-300"}
                          title={key.is_active ? "Disable" : "Enable"}
                        >
                          {key.is_active ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRevokeKey(key.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          title="Revoke key"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Webhooks</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Receive real-time notifications when events occur
                  </CardDescription>
                </div>
                <Button onClick={() => setShowWebhookModal(true)} className="bg-[#00d4aa] hover:bg-[#00b894]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Webhook
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {webhooks.length === 0 ? (
                <div className="text-center py-12">
                  <Webhook className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                  <p className="text-zinc-400 mb-4">No webhooks configured</p>
                  <Button onClick={() => setShowWebhookModal(true)} className="bg-[#00d4aa] hover:bg-[#00b894]">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Webhook
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {webhooks.map((webhook) => (
                    <div
                      key={webhook.id}
                      className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div className={`p-2 rounded-lg ${
                            webhook.status === "active" ? "bg-green-500/10" :
                            webhook.status === "paused" ? "bg-yellow-500/10" : "bg-red-500/10"
                          }`}>
                            <Radio className={`w-5 h-5 ${
                              webhook.status === "active" ? "text-green-400" :
                              webhook.status === "paused" ? "text-yellow-400" : "text-red-400"
                            }`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <p className="font-mono text-sm text-zinc-200 truncate">{webhook.url}</p>
                              <Badge className={
                                webhook.status === "active"
                                  ? "bg-green-500/10 text-green-400 border-green-500/20"
                                  : webhook.status === "paused"
                                  ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                                  : "bg-red-500/10 text-red-400 border-red-500/20"
                              }>
                                {webhook.status}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {webhook.events.map(event => (
                                <Badge key={event} variant="outline" className="border-zinc-700 text-[10px]">
                                  {event}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                              <span className="flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                {webhook.success_rate}% success
                              </span>
                              {webhook.last_triggered && (
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  Last triggered {formatTimeAgo(webhook.last_triggered)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteWebhook(webhook.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <CardTitle className="text-lg font-semibold text-zinc-100">Connected Integrations</CardTitle>
              <CardDescription className="text-zinc-400">
                Manage your third-party service connections
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrations.map((integration) => (
                  <div
                    key={integration.id}
                    className={`p-4 rounded-lg border transition-all ${
                      integration.status === "connected"
                        ? "bg-green-500/5 border-green-500/20"
                        : "bg-zinc-950/50 border-zinc-800"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{integration.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-zinc-200">{integration.name}</h3>
                          <Badge className={
                            integration.status === "connected"
                              ? "bg-green-500/10 text-green-400 border-green-500/20"
                              : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                          }>
                            {integration.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-zinc-400 mb-2">{integration.description}</p>
                        <Badge variant="outline" className="border-zinc-700 text-[10px]">
                          {integration.category}
                        </Badge>
                        {integration.last_sync && (
                          <p className="text-xs text-zinc-500 mt-2 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Last sync {formatTimeAgo(integration.last_sync)}
                          </p>
                        )}
                      </div>
                      <Button
                        variant={integration.status === "connected" ? "outline" : "default"}
                        size="sm"
                        className={integration.status === "connected" ? "border-zinc-700" : "bg-[#00d4aa] hover:bg-[#00b894]"}
                      >
                        {integration.status === "connected" ? "Manage" : "Connect"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <CardTitle className="text-lg font-semibold text-zinc-100">API Usage Statistics</CardTitle>
              <CardDescription className="text-zinc-400">
                Monitor your API usage and performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Today's Requests</p>
                  <p className="text-2xl font-bold text-zinc-100">{apiUsage.requests_today.toLocaleString()}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">This Month</p>
                  <p className="text-2xl font-bold text-zinc-100">{apiUsage.requests_this_month.toLocaleString()}</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Avg Response Time</p>
                  <p className="text-2xl font-bold text-zinc-100">{apiUsage.avg_response_time}ms</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Success Rate</p>
                  <p className="text-2xl font-bold text-green-400">{apiUsage.success_rate}%</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Error Rate</p>
                  <p className="text-2xl font-bold text-red-400">{apiUsage.error_rate}%</p>
                </div>
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-500 mb-1">Total Requests</p>
                  <p className="text-2xl font-bold text-zinc-100">{(apiUsage.total_requests / 1000).toFixed(1)}K</p>
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div>
                <h3 className="text-sm font-semibold text-zinc-200 mb-3">Rate Limits</h3>
                <div className="space-y-3">
                  {apiKeys.map(key => (
                    <div key={key.id} className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-zinc-200">{key.name}</p>
                        <Badge variant="outline" className="border-zinc-700 text-xs">
                          {key.rate_limit}/min
                        </Badge>
                      </div>
                      <div className="w-full bg-zinc-800 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-[#00d4aa] to-cyan-500 h-2 rounded-full"
                          style={{ width: `${Math.min((key.request_count / (key.rate_limit * 60 * 24)) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="docs" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <CardTitle className="text-lg font-semibold text-zinc-100">API Documentation</CardTitle>
              <CardDescription className="text-zinc-400">
                Learn how to integrate with Riz.Net API
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {[
                {
                  title: "Getting Started",
                  description: "Learn the basics of using our API",
                  icon: BookOpen,
                  href: "/docs",
                },
                {
                  title: "Authentication",
                  description: "How to authenticate your API requests",
                  icon: Shield,
                  href: "/api-docs#authentication",
                },
                {
                  title: "Rate Limiting",
                  description: "Understand API rate limits and quotas",
                  icon: Zap,
                  href: "/docs#rate-limiting",
                },
                {
                  title: "Webhooks Guide",
                  description: "Set up and manage webhooks",
                  icon: Webhook,
                  href: "/docs#webhooks",
                },
                {
                  title: "Error Handling",
                  description: "Handle API errors gracefully",
                  icon: AlertTriangle,
                  href: "/docs#errors",
                },
                {
                  title: "SDKs & Libraries",
                  description: "Official SDKs for popular languages",
                  icon: Code2,
                  href: "/docs#sdks",
                },
              ].map((doc, idx) => {
                const Icon = doc.icon;
                return (
                  <a
                    key={idx}
                    href={doc.href}
                    className="flex items-start gap-4 p-4 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-[#00d4aa]/30 transition-all group"
                  >
                    <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                      <Icon className="w-5 h-5 text-[#00d4aa]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-zinc-200 group-hover:text-[#00d4aa] transition-colors">
                        {doc.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mt-1">{doc.description}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-[#00d4aa] transition-colors" />
                  </a>
                );
              })}
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <CardTitle className="text-lg font-semibold text-zinc-100">Quick Start Example</CardTitle>
              <CardDescription className="text-zinc-400">
                Make your first API call in seconds
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-zinc-400" />
                    <span className="text-xs text-zinc-400 font-mono">curl</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      navigator.clipboard.writeText(`curl -X GET "https://api.riznet.com/v1/users" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`);
                      toast.success("Copied to clipboard");
                    }}
                    className="text-zinc-400 hover:text-zinc-200"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <pre className="p-4 text-sm font-mono text-zinc-300 overflow-x-auto">
{`curl -X GET "https://api.riznet.com/v1/users" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={showCreateModal} onOpenChange={(open) => {
        setShowCreateModal(open);
        if (!open) setShowApiKey(null);
      }}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-2xl max-h-[90vh] overflow-y-auto">
          {!showApiKey ? (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
                  <Key className="w-5 h-5" />
                  Create New API Key
                </DialogTitle>
                <DialogDescription className="text-zinc-400">
                  Generate a new API key to access Riz.Net API
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-zinc-300 text-sm">Key Name *</Label>
                  <Input
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="e.g., Production App, Mobile App"
                    className="bg-zinc-950/50 border-zinc-800"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 text-sm">Description (Optional)</Label>
                  <Input
                    value={newKeyDescription}
                    onChange={(e) => setNewKeyDescription(e.target.value)}
                    placeholder="What is this key used for?"
                    className="bg-zinc-950/50 border-zinc-800"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 text-sm">Permissions *</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {AVAILABLE_PERMISSIONS.map(perm => {
                      const Icon = perm.icon;
                      const isSelected = newKeyPermissions.includes(perm.id);
                      return (
                        <button
                          key={perm.id}
                          onClick={() => togglePermission(perm.id)}
                          className={`p-3 rounded-lg border-2 transition-all text-left ${
                            isSelected
                              ? "border-[#00d4aa] bg-[#00d4aa]/10"
                              : "border-zinc-800 hover:border-zinc-700"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <Icon className={`w-4 h-4 ${isSelected ? "text-[#00d4aa]" : "text-zinc-400"}`} />
                            <span className="font-medium text-sm text-zinc-200">{perm.label}</span>
                          </div>
                          <p className="text-xs text-zinc-500">{perm.description}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-sm">Rate Limit</Label>
                    <Select value={newKeyRateLimit} onValueChange={setNewKeyRateLimit}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {RATE_LIMIT_OPTIONS.map(opt => (
                          <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-zinc-300 text-sm">Expiration</Label>
                    <Select value={newKeyExpiry} onValueChange={setNewKeyExpiry}>
                      <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30days">30 days</SelectItem>
                        <SelectItem value="90days">90 days</SelectItem>
                        <SelectItem value="1year">1 year</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-yellow-300">
                      You will only be able to see the full API key once. Make sure to copy it immediately after creation.
                    </p>
                  </div>
                </div>
              </div>

              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setShowCreateModal(false)} className="border-zinc-700">
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateKey}
                  disabled={loading || !newKeyName.trim() || newKeyPermissions.length === 0}
                  className="bg-[#00d4aa] hover:bg-[#00b894]"
                >
                  {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                  Generate API Key
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-green-400">
                  <CheckCircle2 className="w-5 h-5" />
                  API Key Created Successfully
                </DialogTitle>
                <DialogDescription className="text-zinc-400">
                  Copy your API key now. You won't be able to see it again!
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <p className="text-xs text-green-400 mb-2 font-semibold uppercase tracking-wider">
                    Your API Key
                  </p>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 px-3 py-2 bg-zinc-950 rounded text-xs font-mono text-zinc-300 break-all border border-zinc-800">
                      {showApiKey}
                    </code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopy(showApiKey, "new")}
                      className="border-zinc-700 bg-zinc-800 hover:bg-zinc-700"
                    >
                      {copiedKeyId === "new" ? (
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div className="flex gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-red-300">
                      <strong>Important:</strong> Store this key in a secure location. If you lose it, you'll need to create a new one.
                    </p>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <Button onClick={() => {
                  setShowCreateModal(false);
                  setShowApiKey(null);
                }} className="w-full bg-[#00d4aa] hover:bg-[#00b894]">
                  Done
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showWebhookModal} onOpenChange={setShowWebhookModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Webhook className="w-5 h-5" />
              Create Webhook
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Set up a webhook to receive real-time notifications
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Webhook URL *</Label>
              <Input
                value={newWebhookUrl}
                onChange={(e) => setNewWebhookUrl(e.target.value)}
                placeholder="https://your-app.com/webhooks/riznet"
                className="bg-zinc-950/50 border-zinc-800"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">Events *</Label>
              <div className="space-y-2">
                {[
                  "user.created",
                  "user.updated",
                  "user.deleted",
                  "order.created",
                  "order.completed",
                  "order.cancelled",
                  "payment.success",
                  "payment.failed",
                ].map(event => (
                  <label key={event} className="flex items-center gap-2 p-2 rounded hover:bg-zinc-800/50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newWebhookEvents.includes(event)}
                      onChange={() => toggleWebhookEvent(event)}
                      className="rounded border-zinc-700"
                    />
                    <span className="text-sm text-zinc-300 font-mono">{event}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowWebhookModal(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button
              onClick={handleCreateWebhook}
              disabled={loading || !newWebhookUrl.trim() || newWebhookEvents.length === 0}
              className="bg-[#00d4aa] hover:bg-[#00b894]"
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
              Create Webhook
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!showKeyDetails} onOpenChange={() => setShowKeyDetails(null)}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Key className="w-5 h-5" />
              API Key Details
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              {showKeyDetails?.name}
            </DialogDescription>
          </DialogHeader>

          {showKeyDetails && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Status</p>
                  <Badge className={
                    showKeyDetails.is_active
                      ? "bg-green-500/10 text-green-400 border-green-500/20"
                      : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                  }>
                    {showKeyDetails.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Rate Limit</p>
                  <p className="text-sm text-zinc-200">{showKeyDetails.rate_limit}/min</p>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Total Requests</p>
                  <p className="text-sm text-zinc-200">{showKeyDetails.request_count.toLocaleString()}</p>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Created</p>
                  <p className="text-sm text-zinc-200">{new Date(showKeyDetails.created_at).toLocaleDateString("id-ID")}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-zinc-500 mb-2">Permissions</p>
                <div className="flex flex-wrap gap-2">
                  {showKeyDetails.permissions.map(perm => (
                    <Badge key={perm} variant="outline" className="border-zinc-700">
                      {perm}
                    </Badge>
                  ))}
                </div>
              </div>

              {showKeyDetails.description && (
                <div>
                  <p className="text-xs text-zinc-500 mb-2">Description</p>
                  <p className="text-sm text-zinc-300">{showKeyDetails.description}</p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button onClick={() => setShowKeyDetails(null)} className="w-full">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}