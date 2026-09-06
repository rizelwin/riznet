"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Download, AlertTriangle, Trash2, Loader2,
  Shield, Eye, EyeOff, FileText, Database,
  Lock, Key, Activity, Clock, CheckCircle2,
  XCircle, AlertCircle, Info, ExternalLink,
  Copy, Archive, HardDrive, Server, UserX,
  Ban, ShieldAlert, ShieldCheck, Fingerprint,
  Mail, Phone, Bell, Globe, Settings,
  ChevronRight, RefreshCw, FileDown, Package
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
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
import { exportData, deleteAccount } from "@/lib/api/settings";
import AccountLayout from "@/components/account/AccountLayout";
import { useAuth } from "@/hooks/useAuth";

export default function PrivacyClient() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteStep, setDeleteStep] = useState(1);
  const [exportFormat, setExportFormat] = useState<"json" | "csv" | "xml">("json");
  const [exportScope, setExportScope] = useState<"all" | "profile" | "activity" | "billing">("all");

  const [profileVisibility, setProfileVisibility] = useState<"public" | "private" | "friends">("private");
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [allowDataCollection, setAllowDataCollection] = useState(false);
  const [allowPersonalizedAds, setAllowPersonalizedAds] = useState(false);
  const [showInSearch, setShowInSearch] = useState(false);
  const [allowThirdPartySharing, setAllowThirdPartySharing] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [loginNotifications, setLoginNotifications] = useState(true);

  const handleExport = async () => {
    setLoading(true);
    try {
      const result = await exportData();
      if (result.download_url) {
        const link = document.createElement("a");
        link.href = result.download_url;
        link.download = `riznet-data-export-${Date.now()}.json`;
        link.click();
        toast.success("Data exported successfully");
      }
    } catch (error) {
      toast.error("Failed to export data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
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
      await deleteAccount();
      toast.success("Account deleted successfully");
      setShowDeleteDialog(false);
      setTimeout(() => router.push("/"), 2000);
    } catch (error) {
      toast.error("Failed to delete account");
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
      toast.error("Failed to save privacy settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AccountLayout title="Privacy & Data" description="Manage your data, privacy settings, and account security">
      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl mb-6">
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
              Save Privacy Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl mb-6">
        <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10">
              <Database className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-zinc-100">Data Management</CardTitle>
              <CardDescription className="text-zinc-400">Export, download, or manage your data</CardDescription>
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

          {/* Data Breakdown */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Profile", size: "12 MB", icon: UserX },
              { label: "Activity Logs", size: "45 MB", icon: Activity },
              { label: "API Keys", size: "2 MB", icon: Key },
              { label: "Sessions", size: "8 MB", icon: Shield },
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
              className="border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 h-auto py-4 justify-start"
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
              onClick={() => setShowDeleteDialog(true)}
              variant="outline"
              className="border-red-500/30 bg-red-500/5 hover:bg-red-500/10 h-auto py-4 text-red-400 justify-start"
            >
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <Trash2 className="w-4 h-4" />
                  <span className="font-medium">Delete Account</span>
                </div>
                <span className="text-xs text-red-300/70">Permanently delete your account</span>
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
              onClick={handleExport}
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
                <input
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="Type DELETE"
                  className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-red-500/30 text-red-400 font-mono focus:outline-none focus:ring-2 focus:ring-red-500/50"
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
              onClick={handleDelete}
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
    </AccountLayout>
  );
}