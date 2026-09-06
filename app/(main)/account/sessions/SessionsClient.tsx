'use client';

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  Monitor, Smartphone, Tablet, Laptop, Globe, MapPin,
  Shield, ShieldAlert, ShieldCheck, AlertTriangle, XCircle,
  CheckCircle2, Clock, Calendar, Wifi, Server, Cpu,
  HardDrive, Battery, Signal, Navigation, LocateFixed,
  Loader2, RefreshCw, Download, Trash2, LogOut, Info,
  Eye, EyeOff, ChevronDown, ChevronUp, Filter, Search,
  Activity, Lock, Key, Fingerprint, AlertCircle, Check,
  X, ExternalLink, Copy, Map, Crosshair, Radio,
  SmartphoneNfc, LaptopMinimal, Tv, Watch, Gamepad2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

import {
  fetchSessions,
  revokeSession,
  revokeAllOtherSessions,
  toggleSessionTrust,
  captureCurrentSession,
  type Session,
} from "@/lib/actions/sessions";


interface LocationPermission {
  state: "granted" | "denied" | "prompt" | "unavailable";
  loading: boolean;
}

interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude?: number;
  heading?: number;
  speed?: number;
}

const DEVICE_ICONS = {
  desktop: Monitor,
  mobile: Smartphone,
  tablet: Tablet,
  smart_tv: Tv,
  wearable: Watch,
  gaming: Gamepad2,
};

export default function SessionsClient() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<"all" | "desktop" | "mobile" | "tablet">("all");
  const [filterThreat, setFilterThreat] = useState<"all" | "low" | "medium" | "high" | "critical">("all");
  const [showRevokeAllDialog, setShowRevokeAllDialog] = useState(false);
  const [showSessionDetails, setShowSessionDetails] = useState<Session | null>(null);
  const [locationPermission, setLocationPermission] = useState<LocationPermission>({
    state: "unavailable",
    loading: false,
  });
  const [currentGeoLocation, setCurrentGeoLocation] = useState<GeoLocation | null>(null);
  const [showLocationRequest, setShowLocationRequest] = useState(false);

  useEffect(() => {
    loadSessions();
    checkLocationPermission();
    initializeCurrentSession();
  }, []);

  const initializeCurrentSession = async () => {
    try {
      const existingSessions = await fetchSessions();
      const hasCurrent = existingSessions.some(s => s.is_current);
      if (!hasCurrent) {
        await captureCurrentSession('password');
      }
    } catch (error) {
      console.error('Failed to initialize session:', error);
    }
  };

  const loadSessions = async () => {
    setLoading(true);
    try {
      const data = await fetchSessions();
      setSessions(data);
    } catch (error: any) {
      console.error("Failed to load sessions:", error);
      toast.error(error.message || "Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  const checkLocationPermission = async () => {
    if (!navigator.geolocation) {
      setLocationPermission({ state: "unavailable", loading: false });
      return;
    }

    try {
      const permission = await navigator.permissions.query({ name: "geolocation" });
      setLocationPermission({ state: permission.state as any, loading: false });

      permission.onchange = () => {
        setLocationPermission({ state: permission.state as any, loading: false });
      };
    } catch (error) {
      setLocationPermission({ state: "unavailable", loading: false });
    }
  };

  const requestLocationPermission = useCallback(() => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setLocationPermission(prev => ({ ...prev, loading: true }));
    setShowLocationRequest(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const geo: GeoLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          altitude: position.coords.altitude || undefined,
          heading: position.coords.heading || undefined,
          speed: position.coords.speed || undefined,
        };
        setCurrentGeoLocation(geo);
        setLocationPermission({ state: "granted", loading: false });
        setShowLocationRequest(false);
        toast.success("Location access granted");
      },
      (error) => {
        setLocationPermission({ state: "denied", loading: false });
        setShowLocationRequest(false);
        toast.error("Location access denied");
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  }, []);

  const handleRevokeSession = async (id: string) => {
    if (!confirm("Are you sure you want to revoke this session?")) return;

    try {
      await revokeSession(id);
      setSessions(prev => prev.filter(s => s.id !== id));
      toast.success("Session revoked successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to revoke session");
    }
  };

  const handleRevokeAllOthers = async () => {
    try {
      await revokeAllOtherSessions();
      setSessions(prev => prev.filter(s => s.is_current));
      setShowRevokeAllDialog(false);
      toast.success("All other sessions revoked");
    } catch (error: any) {
      toast.error(error.message || "Failed to revoke sessions");
    }
  };

  const handleToggleTrust = async (id: string) => {
    const session = sessions.find(s => s.id === id);
    if (!session) return;

    try {
      await toggleSessionTrust(id, !session.is_trusted);
      setSessions(prev =>
        prev.map(s => (s.id === id ? { ...s, is_trusted: !s.is_trusted } : s))
      );
      toast.success("Session trust status updated");
    } catch (error: any) {
      toast.error(error.message || "Failed to update trust status");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const formatDuration = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
    return `${Math.floor(seconds / 86400)}d ${Math.floor((seconds % 86400) / 3600)}h`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getThreatConfig = (level: string) => {
    const configs: Record<string, { color: string; bg: string; border: string; icon: any; label: string }> = {
      low: { color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20", icon: ShieldCheck, label: "Low Risk" },
      medium: { color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20", icon: Shield, label: "Medium Risk" },
      high: { color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", icon: ShieldAlert, label: "High Risk" },
      critical: { color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/20", icon: AlertTriangle, label: "Critical" },
    };
    return configs[level] || configs.low;
  };

  const getLoginMethodConfig = (method: string) => {
    const configs: Record<string, { icon: any; label: string; color: string }> = {
      password: { icon: Key, label: "Password", color: "text-zinc-400" },
      oauth: { icon: Globe, label: "OAuth", color: "text-blue-400" },
      "2fa": { icon: Shield, label: "2FA", color: "text-green-400" },
      biometric: { icon: Fingerprint, label: "Biometric", color: "text-purple-400" },
      api_key: { icon: Key, label: "API Key", color: "text-orange-400" },
    };
    return configs[method] || configs.password;
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch =
      session.ip_address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.browser.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.os.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (session.device_model || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = filterType === "all" || session.device_type === filterType;
    const matchesThreat = filterThreat === "all" || session.threat_level === filterThreat;

    return matchesSearch && matchesType && matchesThreat;
  });

  const stats = {
    total: sessions.length,
    current: sessions.filter(s => s.is_current).length,
    trusted: sessions.filter(s => s.is_trusted).length,
    highRisk: sessions.filter(s => s.threat_level === "high" || s.threat_level === "critical").length,
  };

  return (
    <AccountLayout
      title="Active Sessions"
      description="Monitor and manage all devices logged into your account"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                <Monitor className="w-5 h-5 text-[#00d4aa]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.total}</p>
                <p className="text-xs text-zinc-500">Total Sessions</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <ShieldCheck className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.trusted}</p>
                <p className="text-xs text-zinc-500">Trusted Devices</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Activity className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.current}</p>
                <p className="text-xs text-zinc-500">Active Now</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500/10">
                <ShieldAlert className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{stats.highRisk}</p>
                <p className="text-xs text-zinc-500">High Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {locationPermission.state !== "granted" && (
        <Card className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border-blue-500/30 backdrop-blur-xl mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="p-2 rounded-lg bg-blue-500/20">
                  <Navigation className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-zinc-100 text-sm">Enable Location Services</p>
                  <p className="text-xs text-zinc-400">
                    Allow location access to see precise device locations and detect suspicious logins
                  </p>
                </div>
              </div>
              <Button
                onClick={requestLocationPermission}
                disabled={locationPermission.loading}
                size="sm"
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                {locationPermission.loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LocateFixed className="w-4 h-4 mr-2" />
                )}
                Allow Location
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {currentGeoLocation && (
        <Card className="bg-green-500/5 border-green-500/20 backdrop-blur-xl mb-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-zinc-200">Your Current Location</p>
                <p className="text-xs text-zinc-400 font-mono">
                  {currentGeoLocation.latitude.toFixed(6)}, {currentGeoLocation.longitude.toFixed(6)}
                  {currentGeoLocation.accuracy && ` • Accuracy: ±${Math.round(currentGeoLocation.accuracy)}m`}
                </p>
              </div>
              <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                <MapPin className="w-3 h-3 mr-1" />
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search by IP, device, browser, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-zinc-950/50 border-zinc-800"
              />
            </div>
            <Select value={filterType} onValueChange={(v: any) => setFilterType(v)}>
              <SelectTrigger className="w-full md:w-40 bg-zinc-950/50 border-zinc-800">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Devices</SelectItem>
                <SelectItem value="desktop">Desktop</SelectItem>
                <SelectItem value="mobile">Mobile</SelectItem>
                <SelectItem value="tablet">Tablet</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterThreat} onValueChange={(v: any) => setFilterThreat(v)}>
              <SelectTrigger className="w-full md:w-40 bg-zinc-950/50 border-zinc-800">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Threat Levels</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              onClick={loadSessions}
              disabled={loading}
              className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowRevokeAllDialog(true)}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Revoke All
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <Card key={i} className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardContent className="p-6">
                  <div className="animate-pulse space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-zinc-800" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-zinc-800 rounded w-1/3" />
                        <div className="h-3 bg-zinc-800 rounded w-1/2" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredSessions.length === 0 ? (
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <Monitor className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">No sessions found</h3>
              <p className="text-zinc-500">Try adjusting your filters or search query</p>
            </CardContent>
          </Card>
        ) : (
          filteredSessions.map((session) => {
            const DeviceIcon = DEVICE_ICONS[session.device_type] || Monitor;
            const threatConfig = getThreatConfig(session.threat_level);
            const ThreatIcon = threatConfig.icon;
            const loginConfig = getLoginMethodConfig(session.login_method);
            const LoginIcon = loginConfig.icon;
            const isExpanded = expandedId === session.id;

            return (
              <Card
                key={session.id}
                className={`backdrop-blur-xl transition-all ${
                  session.is_current
                    ? "bg-gradient-to-br from-[#00d4aa]/5 to-cyan-500/5 border-[#00d4aa]/30"
                    : session.threat_level === "high" || session.threat_level === "critical"
                    ? "bg-red-950/10 border-red-500/30"
                    : "bg-zinc-900/40 border-zinc-800/60"
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      session.is_current
                        ? "bg-[#00d4aa]/10 border border-[#00d4aa]/30"
                        : "bg-zinc-800/50 border border-zinc-700/30"
                    }`}>
                      <DeviceIcon className={`w-6 h-6 ${
                        session.is_current ? "text-[#00d4aa]" : "text-zinc-400"
                      }`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="font-semibold text-zinc-100">
                              {session.device_brand || "Unknown"} {session.device_model}
                            </h3>
                            {session.is_current && (
                              <Badge className="bg-[#00d4aa] text-white">
                                <Check className="w-3 h-3 mr-1" />
                                Current Session
                              </Badge>
                            )}
                            {session.is_trusted && !session.is_current && (
                              <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                                <ShieldCheck className="w-3 h-3 mr-1" />
                                Trusted
                              </Badge>
                            )}
                            <Badge className={`${threatConfig.bg} ${threatConfig.color} border ${threatConfig.border}`}>
                              <ThreatIcon className="w-3 h-3 mr-1" />
                              {threatConfig.label}
                            </Badge>
                          </div>

                          <p className="text-sm text-zinc-400 mb-2">
                            {session.browser} {session.browser_version} • {session.os} {session.os_version}
                          </p>

                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Globe className="w-3 h-3" />
                              {session.ip_address}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {session.location.city}, {session.location.country}
                            </span>
                            <span className="flex items-center gap-1">
                              <Wifi className="w-3 h-3" />
                              {session.location.isp}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatDuration(session.session_duration)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setExpandedId(isExpanded ? null : session.id)}
                            className="text-zinc-400 hover:text-zinc-200"
                          >
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </Button>
                          {!session.is_current && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRevokeSession(session.id)}
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-zinc-800/60 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                      <div>
                        <h4 className="text-sm font-semibold text-zinc-200 mb-3 flex items-center gap-2">
                          <Cpu className="w-4 h-4 text-[#00d4aa]" />
                          Device Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          <InfoItem label="Device Type" value={session.device_type} />
                          <InfoItem label="Brand" value={session.device_brand || "Unknown"} />
                          <InfoItem label="Model" value={session.device_model || "Unknown"} />
                          <InfoItem label="Screen Resolution" value={session.screen_resolution || "Unknown"} />
                          <InfoItem label="Language" value={session.language} />
                          <InfoItem label="Timezone" value={session.timezone} />
                        </div>
                      </div>

                      <Separator className="bg-zinc-800/50" />

                      <div>
                        <h4 className="text-sm font-semibold text-zinc-200 mb-3 flex items-center gap-2">
                          <Wifi className="w-4 h-4 text-blue-400" />
                          Network Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          <InfoItem
                            label="IP Address (IPv4)"
                            value={session.ip_address}
                            copyable
                            onCopy={() => copyToClipboard(session.ip_address)}
                          />
                          {session.ipv6 && (
                            <InfoItem
                              label="IP Address (IPv6)"
                              value={session.ipv6}
                              copyable
                              onCopy={() => copyToClipboard(session.ipv6!)}
                            />
                          )}
                          <InfoItem label="ISP / Provider" value={session.location.isp || "Unknown"} />
                          <InfoItem label="Organization" value={session.location.organization || "Unknown"} />
                          <InfoItem label="ASN" value={session.location.asn || "Unknown"} />
                          <InfoItem label="Connection Type" value={session.location.connection_type || "Unknown"} />
                        </div>
                      </div>

                      <Separator className="bg-zinc-800/50" />

                      <div>
                        <h4 className="text-sm font-semibold text-zinc-200 mb-3 flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-green-400" />
                          Location Information
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          <InfoItem label="Country" value={`${session.location.country} (${session.location.country_code})`} />
                          <InfoItem label="Region / State" value={session.location.region} />
                          <InfoItem label="City" value={session.location.city} />
                          <InfoItem label="Postal Code" value={session.location.postal_code || "Unknown"} />
                          <InfoItem
                            label="Coordinates"
                            value={`${session.location.latitude.toFixed(6)}, ${session.location.longitude.toFixed(6)}`}
                            copyable
                            onCopy={() => copyToClipboard(`${session.location.latitude}, ${session.location.longitude}`)}
                          />
                          <InfoItem label="Accuracy" value={`±${session.location.accuracy || 0}m`} />
                        </div>

                        <div className="mt-4 rounded-lg overflow-hidden border border-zinc-800 bg-zinc-950/50">
                          <div className="relative h-48 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                            <div className="absolute inset-0 opacity-20">
                              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-zinc-600"/>
                                  </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid)" />
                              </svg>
                            </div>
                            <div className="relative text-center">
                              <MapPin className="w-10 h-10 text-[#00d4aa] mx-auto mb-2" />
                              <p className="text-sm font-medium text-zinc-200">
                                {session.location.city}, {session.location.country}
                              </p>
                              <p className="text-xs text-zinc-500 font-mono mt-1">
                                {session.location.latitude.toFixed(6)}, {session.location.longitude.toFixed(6)}
                              </p>
                              <Button
                                size="sm"
                                variant="outline"
                                className="mt-3 border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800"
                                onClick={() => window.open(`https://www.google.com/maps?q=${session.location.latitude},${session.location.longitude}`, "_blank")}
                              >
                                <ExternalLink className="w-3 h-3 mr-2" />
                                Open in Google Maps
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Separator className="bg-zinc-800/50" />

                      <div>
                        <h4 className="text-sm font-semibold text-zinc-200 mb-3 flex items-center gap-2">
                          <Activity className="w-4 h-4 text-purple-400" />
                          Session Details
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          <InfoItem label="Session ID" value={session.id} mono copyable onCopy={() => copyToClipboard(session.id)} />
                          <InfoItem label="Token Hash" value={session.token_hash} mono copyable onCopy={() => copyToClipboard(session.token_hash)} />
                          <InfoItem
                            label="Login Method"
                            value={
                              <span className="flex items-center gap-2">
                                <LoginIcon className={`w-3 h-3 ${loginConfig.color}`} />
                                {loginConfig.label}
                              </span>
                            }
                          />
                          <InfoItem label="Created At" value={formatDate(session.created_at)} />
                          <InfoItem label="Last Active" value={formatDate(session.last_active_at)} />
                          <InfoItem label="Expires At" value={formatDate(session.expires_at)} />
                          <InfoItem label="Duration" value={formatDuration(session.session_duration)} />
                          <InfoItem label="Requests" value={session.requests_count.toLocaleString()} />
                          <InfoItem label="Data Transferred" value={session.data_transferred || "Unknown"} />
                        </div>
                      </div>

                      <Separator className="bg-zinc-800/50" />

                      <div>
                        <h4 className="text-sm font-semibold text-zinc-200 mb-3 flex items-center gap-2">
                          <Code2Icon className="w-4 h-4 text-orange-400" />
                          User Agent String
                        </h4>
                        <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800 font-mono text-xs text-zinc-400 break-all">
                          {session.user_agent}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {!session.is_current && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRevokeSession(session.id)}
                            className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Revoke Session
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleToggleTrust(session.id)}
                          className={session.is_trusted ? "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10" : "border-green-500/30 text-green-400 hover:bg-green-500/10"}
                        >
                          {session.is_trusted ? (
                            <>
                              <ShieldAlert className="w-4 h-4 mr-2" />
                              Remove Trust
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-4 h-4 mr-2" />
                              Mark as Trusted
                            </>
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowSessionDetails(session)}
                          className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Full Details
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      <Dialog open={showRevokeAllDialog} onOpenChange={setShowRevokeAllDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="w-5 h-5" />
              Revoke All Other Sessions
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              This will log out all devices except your current session
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-sm text-red-300">
                You are about to revoke <strong>{sessions.filter(s => !s.is_current).length} session(s)</strong>.
                All other devices will be logged out immediately.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-zinc-400 font-semibold uppercase">Sessions to be revoked:</p>
              {sessions.filter(s => !s.is_current).map(s => (
                <div key={s.id} className="flex items-center gap-3 p-2 rounded bg-zinc-950/50 border border-zinc-800">
                  <Monitor className="w-4 h-4 text-zinc-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-zinc-200 truncate">{s.device_brand} {s.device_model}</p>
                    <p className="text-xs text-zinc-500">{s.ip_address} • {s.location.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowRevokeAllDialog(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button onClick={handleRevokeAllOthers} variant="destructive">
              <LogOut className="w-4 h-4 mr-2" />
              Revoke All Others
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {showSessionDetails && (
        <Dialog open={!!showSessionDetails} onOpenChange={() => setShowSessionDetails(null)}>
          <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5 text-[#00d4aa]" />
                Session Details
              </DialogTitle>
              <DialogDescription className="text-zinc-400">
                Complete information about this session
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <DetailItem label="Session ID" value={showSessionDetails.id} />
                <DetailItem label="Status" value={showSessionDetails.is_current ? "Active" : "Inactive"} />
                <DetailItem label="IP Address" value={showSessionDetails.ip_address} />
                <DetailItem label="Browser" value={`${showSessionDetails.browser} ${showSessionDetails.browser_version}`} />
                <DetailItem label="OS" value={`${showSessionDetails.os} ${showSessionDetails.os_version}`} />
                <DetailItem label="Device" value={`${showSessionDetails.device_brand} ${showSessionDetails.device_model}`} />
                <DetailItem label="Location" value={`${showSessionDetails.location.city}, ${showSessionDetails.location.country}`} />
                <DetailItem label="ISP" value={showSessionDetails.location.isp || "Unknown"} />
              </div>
            </div>

            <DialogFooter>
              <Button onClick={() => setShowSessionDetails(null)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </AccountLayout>
  );
}

function InfoItem({
  label,
  value,
  mono,
  copyable,
  onCopy,
}: {
  label: string;
  value: any;
  mono?: boolean;
  copyable?: boolean;
  onCopy?: () => void;
}) {
  return (
    <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
      <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <p className={`text-sm text-zinc-200 truncate flex-1 ${mono ? "font-mono text-xs" : ""}`}>
          {value}
        </p>
        {copyable && onCopy && (
          <button
            onClick={onCopy}
            className="text-zinc-500 hover:text-[#00d4aa] transition-colors flex-shrink-0"
            title="Copy"
          >
            <Copy className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800">
      <p className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1">{label}</p>
      <p className="text-sm text-zinc-200 truncate">{value}</p>
    </div>
  );
}

function Code2Icon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  );
}