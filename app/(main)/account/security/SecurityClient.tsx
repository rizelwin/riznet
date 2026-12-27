"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Shield, ShieldCheck, ShieldAlert, Lock, Key, Fingerprint,
  Eye, EyeOff, Loader2, Check, X, AlertTriangle, AlertCircle,
  CheckCircle2, XCircle, Smartphone, Monitor, Tablet, Globe,
  MapPin, Clock, Calendar, Activity, LogOut, RefreshCw,
  Copy, Download, Trash2, Edit2, Plus, ChevronRight,
  ChevronDown, ChevronUp, Search, Filter, QrCode,
  KeyRound, History, UserCheck, UserX, Bell, Mail,
  Phone, Hash, Timer, Ban, ShieldOff, Zap, Info,
  AlertOctagon, Scan, ScanLine, Radio, Wifi ,Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AccountLayout from "@/components/account/AccountLayout";
import { useAuth } from "@/hooks/useAuth";

interface Session {
  id: string;
  device_type: "desktop" | "mobile" | "tablet";
  device_brand: string;
  device_model: string;
  browser: string;
  os: string;
  ip_address: string;
  location: string;
  created_at: string;
  last_active: string;
  is_current: boolean;
  is_trusted: boolean;
}

interface ActivityLog {
  id: string;
  action: string;
  description: string;
  ip_address: string;
  location: string;
  timestamp: string;
  status: "success" | "failed" | "warning";
  device: string;
}

interface RecoveryCode {
  id: string;
  code: string;
  used: boolean;
  used_at?: string;
}

interface ConnectedApp {
  id: string;
  name: string;
  icon: string;
  permissions: string[];
  connected_at: string;
  last_used: string;
}

export default function SecurityClient() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState("password");
  const [loading, setLoading] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordRequirements, setPasswordRequirements] = useState({
    minLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecial: false,
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState<"app" | "sms" | "email">("app");
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [twoFactorStep, setTwoFactorStep] = useState<1 | 2 | 3 | 4>(1);
  const [verificationCode, setVerificationCode] = useState("");
  const [recoveryCodes, setRecoveryCodes] = useState<RecoveryCode[]>([]);
  const [showRecoveryCodes, setShowRecoveryCodes] = useState(false);

  const [sessions, setSessions] = useState<Session[]>([
    {
      id: "1",
      device_type: "desktop",
      device_brand: "ASUS",
      device_model: "ROG Strix G15",
      browser: "Chrome 120",
      os: "Windows 11",
      ip_address: "103.28.148.1",
      location: "Jakarta, Indonesia",
      created_at: new Date(Date.now() - 3600000).toISOString(),
      last_active: new Date().toISOString(),
      is_current: true,
      is_trusted: true,
    },
    {
      id: "2",
      device_type: "mobile",
      device_brand: "Samsung",
      device_model: "Galaxy S23 Ultra",
      browser: "Chrome Mobile",
      os: "Android 13",
      ip_address: "36.72.158.22",
      location: "Jakarta, Indonesia",
      created_at: new Date(Date.now() - 7200000).toISOString(),
      last_active: new Date(Date.now() - 1800000).toISOString(),
      is_current: false,
      is_trusted: true,
    },
    {
      id: "3",
      device_type: "desktop",
      device_brand: "Apple",
      device_model: "MacBook Pro",
      browser: "Safari 17",
      os: "macOS 14",
      ip_address: "180.242.77.156",
      location: "Tangerang, Indonesia",
      created_at: new Date(Date.now() - 86400000).toISOString(),
      last_active: new Date(Date.now() - 43200000).toISOString(),
      is_current: false,
      is_trusted: true,
    },
  ]);

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    {
      id: "1",
      action: "LOGIN",
      description: "Successful login from Chrome on Windows",
      ip_address: "103.28.148.1",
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
      location: "Unknown",
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      status: "failed",
      device: "Mobile",
    },
    {
      id: "4",
      action: "2FA_ENABLED",
      description: "Two-factor authentication enabled",
      ip_address: "103.28.148.1",
      location: "Jakarta, Indonesia",
      timestamp: new Date(Date.now() - 259200000).toISOString(),
      status: "success",
      device: "Desktop",
    },
  ]);

  const [connectedApps, setConnectedApps] = useState<ConnectedApp[]>([
    {
      id: "1",
      name: "Google",
      icon: "G",
      permissions: ["profile", "email"],
      connected_at: "2026-01-15",
      last_used: "2026-07-10",
    },
  ]);

  const [loginNotifications, setLoginNotifications] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [requireMfaForSensitive, setRequireMfaForSensitive] = useState(true);
  const [passwordHistory, setPasswordHistory] = useState(true);
  const [ipWhitelist, setIpWhitelist] = useState("");
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [emailVerification, setEmailVerification] = useState(true);
  const [phoneVerification, setPhoneVerification] = useState(false);

  useEffect(() => {
    const requirements = {
      minLength: newPassword.length >= 8,
      hasUppercase: /[A-Z]/.test(newPassword),
      hasLowercase: /[a-z]/.test(newPassword),
      hasNumber: /[0-9]/.test(newPassword),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(newPassword),
    };
    setPasswordRequirements(requirements);

    const strength = Object.values(requirements).filter(Boolean).length;
    setPasswordStrength((strength / 5) * 100);
  }, [newPassword]);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (passwordStrength < 60) {
      toast.error("Password is too weak");
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success("Password changed successfully");
    } catch (error) {
      toast.error("Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  const handleEnable2FA = async () => {
    if (twoFactorStep === 1) {
      setTwoFactorStep(2);
      return;
    }

    if (twoFactorStep === 2) {
      const codes: RecoveryCode[] = Array.from({ length: 8 }, (_, i) => ({
        id: `rc_${i}`,
        code: `${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        used: false,
      }));
      setRecoveryCodes(codes);
      setTwoFactorStep(3);
      return;
    }

    if (twoFactorStep === 3) {
      setTwoFactorStep(4);
      return;
    }

    if (verificationCode.length !== 6) {
      toast.error("Please enter a valid 6-digit code");
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setTwoFactorEnabled(true);
      setShow2FAModal(false);
      setTwoFactorStep(1);
      setVerificationCode("");
      toast.success("Two-factor authentication enabled successfully");
    } catch (error) {
      toast.error("Failed to enable 2FA");
    } finally {
      setLoading(false);
    }
  };

  const handleDisable2FA = async () => {
    if (!confirm("Are you sure you want to disable 2FA? This will reduce your account security.")) {
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTwoFactorEnabled(false);
      toast.success("Two-factor authentication disabled");
    } catch (error) {
      toast.error("Failed to disable 2FA");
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

  const handleToggleTrust = async (id: string) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      setSessions(prev =>
        prev.map(s => (s.id === id ? { ...s, is_trusted: !s.is_trusted } : s))
      );
      toast.success("Session trust status updated");
    } catch (error) {
      toast.error("Failed to update trust status");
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

  const handleCopyRecoveryCodes = () => {
    const codes = recoveryCodes.map(rc => rc.code).join("\n");
    navigator.clipboard.writeText(codes);
    toast.success("Recovery codes copied to clipboard");
  };

  const handleDownloadRecoveryCodes = () => {
    const codes = recoveryCodes.map(rc => rc.code).join("\n");
    const blob = new Blob([codes], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `recovery-codes-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Recovery codes downloaded");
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

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 40) return "bg-red-500";
    if (passwordStrength < 60) return "bg-orange-500";
    if (passwordStrength < 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthLabel = () => {
    if (passwordStrength < 40) return "Weak";
    if (passwordStrength < 60) return "Fair";
    if (passwordStrength < 80) return "Good";
    return "Strong";
  };

  const securityScore = (() => {
    let score = 0;
    if (twoFactorEnabled) score += 30;
    if (passwordStrength >= 80) score += 20;
    if (loginNotifications) score += 10;
    if (requireMfaForSensitive) score += 10;
    if (emailVerification) score += 10;
    if (phoneVerification) score += 10;
    if (biometricEnabled) score += 10;
    return score;
  })();

  return (
    <AccountLayout
      title="Security"
      description="Manage your account security settings and protect your account"
    >
      <Card className="bg-gradient-to-br from-green-500/5 via-emerald-500/5 to-teal-500/5 border-green-500/30 backdrop-blur-xl mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="relative">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-zinc-800"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${(securityScore / 100) * 251.2} 251.2`}
                  className={
                    securityScore >= 80
                      ? "text-green-400"
                      : securityScore >= 60
                      ? "text-yellow-400"
                      : "text-red-400"
                  }
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-bold text-zinc-100">{securityScore}</p>
                  <p className="text-xs text-zinc-500">/ 100</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-zinc-100 mb-2">Security Score</h2>
              <p className="text-sm text-zinc-400 mb-4">
                {securityScore >= 80
                  ? "Your account security is excellent!"
                  : securityScore >= 60
                  ? "Your account security is good, but could be improved."
                  : "Your account security needs attention. Please enable more security features."}
              </p>
              <div className="flex flex-wrap gap-2">
                {twoFactorEnabled && (
                  <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                    <ShieldCheck className="w-3 h-3 mr-1" />
                    2FA Enabled
                  </Badge>
                )}
                {emailVerification && (
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                    <Mail className="w-3 h-3 mr-1" />
                    Email Verified
                  </Badge>
                )}
                {loginNotifications && (
                  <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">
                    <Bell className="w-3 h-3 mr-1" />
                    Login Alerts
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
          <TabsTrigger value="password" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Lock className="w-4 h-4 mr-2" />
            Password
          </TabsTrigger>
          <TabsTrigger value="2fa" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Shield className="w-4 h-4 mr-2" />
            Two-Factor
          </TabsTrigger>
          <TabsTrigger value="sessions" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Monitor className="w-4 h-4 mr-2" />
            Sessions
          </TabsTrigger>
          <TabsTrigger value="activity" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <Activity className="w-4 h-4 mr-2" />
            Activity
          </TabsTrigger>
          <TabsTrigger value="advanced" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            <ShieldAlert className="w-4 h-4 mr-2" />
            Advanced
          </TabsTrigger>
        </TabsList>

        <TabsContent value="password" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Key className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Change Password</CardTitle>
                  <CardDescription className="text-zinc-400">
                    Update your password to keep your account secure
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">Current Password</Label>
                <div className="relative">
                  <Input
                    type={showPasswords.current ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="bg-zinc-950/50 border-zinc-800 pr-10"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords(prev => ({ ...prev, current: !prev.current }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  >
                    {showPasswords.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">New Password</Label>
                <div className="relative">
                  <Input
                    type={showPasswords.new ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="bg-zinc-950/50 border-zinc-800 pr-10"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  >
                    {showPasswords.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {newPassword && (
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-zinc-500">Password Strength</span>
                      <span className={`text-xs font-medium ${
                        passwordStrength < 40 ? "text-red-400" :
                        passwordStrength < 60 ? "text-orange-400" :
                        passwordStrength < 80 ? "text-yellow-400" : "text-green-400"
                      }`}>
                        {getPasswordStrengthLabel()}
                      </span>
                    </div>
                    <Progress value={passwordStrength} className="h-2" />
                  </div>
                )}
              </div>

              {newPassword && (
                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <p className="text-xs text-zinc-400 mb-3">Password Requirements:</p>
                  <div className="space-y-2">
                    {[
                      { label: "At least 8 characters", met: passwordRequirements.minLength },
                      { label: "One uppercase letter", met: passwordRequirements.hasUppercase },
                      { label: "One lowercase letter", met: passwordRequirements.hasLowercase },
                      { label: "One number", met: passwordRequirements.hasNumber },
                      { label: "One special character", met: passwordRequirements.hasSpecial },
                    ].map((req, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        {req.met ? (
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-400" />
                        )}
                        <span className={`text-xs ${req.met ? "text-green-400" : "text-zinc-500"}`}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    type={showPasswords.confirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`bg-zinc-950/50 border-zinc-800 pr-10 ${
                      confirmPassword && newPassword !== confirmPassword
                        ? "border-red-500/50"
                        : confirmPassword && newPassword === confirmPassword
                        ? "border-green-500/50"
                        : ""
                    }`}
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  >
                    {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirmPassword && newPassword !== confirmPassword && (
                  <p className="text-xs text-red-400">Passwords do not match</p>
                )}
                {confirmPassword && newPassword === confirmPassword && (
                  <p className="text-xs text-green-400">Passwords match</p>
                )}
              </div>

              <Separator className="bg-zinc-800/50" />

              <Button
                onClick={handleChangePassword}
                disabled={loading || !currentPassword || !newPassword || !confirmPassword}
                className="bg-[#00d4aa] hover:bg-[#00b894]"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <KeyRound className="w-4 h-4 mr-2" />
                )}
                Update Password
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="2fa" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <Shield className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Two-Factor Authentication</CardTitle>
                    <CardDescription className="text-zinc-400">
                      Add an extra layer of security to your account
                    </CardDescription>
                  </div>
                </div>
                <Badge className={twoFactorEnabled ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"}>
                  {twoFactorEnabled ? (
                    <>
                      <ShieldCheck className="w-3 h-3 mr-1" />
                      Enabled
                    </>
                  ) : (
                    <>
                      <ShieldOff className="w-3 h-3 mr-1" />
                      Disabled
                    </>
                  )}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30">
                    <Fingerprint className="w-8 h-8 text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-zinc-200 mb-1">
                      {twoFactorEnabled ? "2FA is Active" : "Protect Your Account"}
                    </p>
                    <p className="text-sm text-zinc-400">
                      {twoFactorEnabled
                        ? "Your account is protected with two-factor authentication"
                        : "Enable 2FA to add an extra layer of security"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {twoFactorEnabled ? (
                    <>
                      <Button
                        variant="outline"
                        onClick={() => setShowRecoveryCodes(true)}
                        className="border-zinc-700"
                      >
                        <Key className="w-4 h-4 mr-2" />
                        Recovery Codes
                      </Button>
                      <Button
                        variant="outline"
                        onClick={handleDisable2FA}
                        disabled={loading}
                        className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                      >
                        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                        Disable 2FA
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => setShow2FAModal(true)}
                      className="bg-[#00d4aa] hover:bg-[#00b894]"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Enable 2FA
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {twoFactorEnabled && (
            <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
              <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                <CardTitle className="text-lg font-semibold text-zinc-100">2FA Methods</CardTitle>
                <CardDescription className="text-zinc-400">Configure your two-factor authentication methods</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/10">
                      <Smartphone className="w-5 h-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-200">Authenticator App</p>
                      <p className="text-xs text-zinc-500">Google Authenticator, Authy, etc.</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500/10 text-green-400">Active</Badge>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-200">Email Codes</p>
                      <p className="text-xs text-zinc-500">Receive codes via email</p>
                    </div>
                  </div>
                  <Switch checked={twoFactorMethod === "email"} onCheckedChange={(checked) => setTwoFactorMethod(checked ? "email" : "app")} />
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <Phone className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-200">SMS Codes</p>
                      <p className="text-xs text-zinc-500">Receive codes via SMS</p>
                    </div>
                  </div>
                  <Switch checked={twoFactorMethod === "sms"} onCheckedChange={(checked) => setTwoFactorMethod(checked ? "sms" : "app")} />
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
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
                {sessions.map((session) => {
                  const DeviceIcon = session.device_type === "mobile" ? Smartphone : session.device_type === "tablet" ? Tablet : Monitor;
                  return (
                    <div
                      key={session.id}
                      className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                        session.is_current
                          ? "bg-[#00d4aa]/5 border-[#00d4aa]/30"
                          : "bg-zinc-950/50 border-zinc-800 hover:border-zinc-700"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${
                          session.is_current ? "bg-[#00d4aa]/10" : "bg-zinc-800/50"
                        }`}>
                          <DeviceIcon className={`w-5 h-5 ${session.is_current ? "text-[#00d4aa]" : "text-zinc-400"}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-zinc-200">
                              {session.device_brand} {session.device_model}
                            </p>
                            {session.is_current && (
                              <Badge className="bg-[#00d4aa] text-white text-xs">
                                Current
                              </Badge>
                            )}
                            {session.is_trusted && !session.is_current && (
                              <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-xs">
                                <UserCheck className="w-3 h-3 mr-1" />
                                Trusted
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-zinc-400 mt-1">
                            {session.browser} • {session.os}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Globe className="w-3 h-3" />
                              {session.ip_address}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {session.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatTimeAgo(session.last_active)}
                            </span>
                          </div>
                        </div>
                      </div>
                      {!session.is_current && (
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleTrust(session.id)}
                            className={session.is_trusted ? "text-yellow-400 hover:text-yellow-300" : "text-green-400 hover:text-green-300"}
                          >
                            {session.is_trusted ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRevokeSession(session.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/10">
                    <Activity className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-zinc-100">Login Activity</CardTitle>
                    <CardDescription className="text-zinc-400">
                      Recent login attempts and security events
                    </CardDescription>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="border-zinc-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {activityLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start gap-4 p-4 rounded-lg bg-zinc-950/50 border border-zinc-800"
                  >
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
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-zinc-200">{log.action}</p>
                        <Badge className={
                          log.status === "success" ? "bg-green-500/10 text-green-400" :
                          log.status === "failed" ? "bg-red-500/10 text-red-400" : "bg-yellow-500/10 text-yellow-400"
                        }>
                          {log.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-zinc-400 mb-2">{log.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          {log.ip_address}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {log.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTimeAgo(log.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <CardTitle className="text-lg font-semibold text-zinc-100">Connected Apps</CardTitle>
              <CardDescription className="text-zinc-400">
                Manage third-party app access to your account
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {connectedApps.length === 0 ? (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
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

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <CardTitle className="text-lg font-semibold text-zinc-100">Security Settings</CardTitle>
              <CardDescription className="text-zinc-400">Advanced security configuration</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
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

              <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div>
                  <p className="font-medium text-zinc-200">Biometric Authentication</p>
                  <p className="text-xs text-zinc-500">Use fingerprint or face recognition</p>
                </div>
                <Switch checked={biometricEnabled} onCheckedChange={setBiometricEnabled} />
              </div>

              <Separator className="bg-zinc-800/50" />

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

              <div className="space-y-2">
                <Label className="text-zinc-300 text-xs">IP Whitelist</Label>
                <textarea
                  value={ipWhitelist}
                  onChange={(e) => setIpWhitelist(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
                  placeholder="192.168.1.1&#10;10.0.0.0/8"
                />
                <p className="text-xs text-zinc-500">Only allow login from these IP addresses (one per line)</p>
              </div>

              <Separator className="bg-zinc-800/50" />

              <Button className="w-full bg-[#00d4aa] hover:bg-[#00b894]">
                <Save className="w-4 h-4 mr-2" />
                Save Security Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={show2FAModal} onOpenChange={setShow2FAModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Shield className="w-5 h-5" />
              Enable Two-Factor Authentication
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Step {twoFactorStep} of 4
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {twoFactorStep === 1 && (
              <>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="flex gap-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-blue-300 mb-1">What is 2FA?</p>
                      <p className="text-sm text-zinc-400">
                        Two-factor authentication adds an extra layer of security by requiring a code from your phone in addition to your password.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-zinc-300 text-sm">Choose 2FA Method</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "app", label: "Authenticator App", icon: Smartphone },
                      { id: "sms", label: "SMS", icon: Phone },
                      { id: "email", label: "Email", icon: Mail },
                    ].map((method) => {
                      const Icon = method.icon;
                      return (
                        <button
                          key={method.id}
                          onClick={() => setTwoFactorMethod(method.id as any)}
                          className={`p-4 rounded-lg border-2 transition-all ${
                            twoFactorMethod === method.id
                              ? "border-[#00d4aa] bg-[#00d4aa]/10"
                              : "border-zinc-800 hover:border-zinc-700"
                          }`}
                        >
                          <Icon className={`w-6 h-6 mx-auto mb-2 ${
                            twoFactorMethod === method.id ? "text-[#00d4aa]" : "text-zinc-400"
                          }`} />
                          <p className="text-xs text-zinc-300 text-center">{method.label}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {twoFactorStep === 2 && (
              <>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-48 h-48 rounded-xl bg-white p-4 mb-4">
                    <QrCode className="w-40 h-40 text-zinc-900" />
                  </div>
                  <p className="text-sm text-zinc-400 mb-2">
                    Scan this QR code with your authenticator app
                  </p>
                  <p className="text-xs text-zinc-500 font-mono">
                    JBSWY3DPEHPK3PXP
                  </p>
                </div>
              </>
            )}

            {twoFactorStep === 3 && (
              <>
                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-yellow-300 mb-1">Save Recovery Codes</p>
                      <p className="text-sm text-zinc-400">
                        These codes can be used to access your account if you lose your 2FA device. Save them in a secure place.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                  <div className="grid grid-cols-2 gap-2 font-mono text-sm">
                    {recoveryCodes.map((code) => (
                      <div key={code.id} className="p-2 rounded bg-zinc-900 border border-zinc-800">
                        {code.code}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleCopyRecoveryCodes} className="flex-1 border-zinc-700">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" onClick={handleDownloadRecoveryCodes} className="flex-1 border-zinc-700">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </>
            )}

            {twoFactorStep === 4 && (
              <>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00d4aa]/20 mb-4">
                    <ShieldCheck className="w-8 h-8 text-[#00d4aa]" />
                  </div>
                  <p className="text-lg font-semibold text-zinc-100 mb-2">Verify Setup</p>
                  <p className="text-sm text-zinc-400 mb-6">
                    Enter the 6-digit code from your authenticator app
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="text-zinc-300 text-sm">Verification Code</Label>
                  <Input
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="bg-zinc-950/50 border-zinc-800 text-center text-2xl font-mono tracking-widest"
                    placeholder="000000"
                    maxLength={6}
                  />
                </div>
              </>
            )}
          </div>

          <DialogFooter className="flex gap-2">
            {twoFactorStep > 1 && (
              <Button
                variant="outline"
                onClick={() => setTwoFactorStep((twoFactorStep - 1) as any)}
                className="border-zinc-700"
              >
                Back
              </Button>
            )}
            <Button
              onClick={handleEnable2FA}
              disabled={loading || (twoFactorStep === 4 && verificationCode.length !== 6)}
              className="bg-[#00d4aa] hover:bg-[#00b894] flex-1"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <ChevronRight className="w-4 h-4 mr-2" />
              )}
              {twoFactorStep === 4 ? "Verify & Enable" : "Continue"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showRecoveryCodes} onOpenChange={setShowRecoveryCodes}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Key className="w-5 h-5" />
              Recovery Codes
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Use these codes if you lose access to your 2FA device
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <p className="text-sm text-yellow-300">
                Each recovery code can only be used once. Keep them in a safe place.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
              <div className="grid grid-cols-2 gap-2 font-mono text-sm">
                {recoveryCodes.map((code) => (
                  <div key={code.id} className={`p-2 rounded ${code.used ? "bg-red-500/10 text-red-400 line-through" : "bg-zinc-900 border border-zinc-800 text-zinc-300"}`}>
                    {code.code}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={handleCopyRecoveryCodes} className="flex-1 border-zinc-700">
                <Copy className="w-4 h-4 mr-2" />
                Copy All
              </Button>
              <Button variant="outline" onClick={handleDownloadRecoveryCodes} className="flex-1 border-zinc-700">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => setShowRecoveryCodes(false)} className="w-full">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}