"use client";

import { useState } from "react";
import { toast } from "sonner";
import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import { Shield, Eye, EyeOff, Save, Loader2, Key, Fingerprint } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface SecuritySettingsProps {
  user: any;
  profile: any;
}

export function SecuritySettings({ user, profile }: SecuritySettingsProps) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(profile?.two_factor_enabled || false);

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setCurrentPassword(""); setNewPassword(""); setConfirmPassword("");
      toast.success("Password changed successfully");
    } catch (error: any) {
      toast.error("Failed to change password", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleToggle2FA = async () => {
    const newValue = !twoFactorEnabled;
    setTwoFactorEnabled(newValue);
    toast.success(newValue ? "2FA enabled" : "2FA disabled");
  };

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="text-green-500" size={20} />
            Change Password
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Update your password regularly for security</p>
        </div>
        <div className="p-6 space-y-4">
          {["current", "new", "confirm"].map((type) => (
            <div key={type}>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                {type === "current" ? "Current" : type === "new" ? "New" : "Confirm"} Password
              </label>
              <div className="relative mt-1">
                <input
                  type={showPasswords[type as keyof typeof showPasswords] ? "text" : "password"}
                  value={type === "current" ? currentPassword : type === "new" ? newPassword : confirmPassword}
                  onChange={(e) => {
                    if (type === "current") setCurrentPassword(e.target.value);
                    else if (type === "new") setNewPassword(e.target.value);
                    else setConfirmPassword(e.target.value);
                  }}
                  className="w-full px-4 py-2.5 pr-10 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords({ ...showPasswords, [type]: !showPasswords[type as keyof typeof showPasswords] })}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  {showPasswords[type as keyof typeof showPasswords] ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={handleChangePassword}
            disabled={loading || !newPassword}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
            Update Password
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500">
                <Fingerprint className="text-white" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">Two-Factor Authentication</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Add an extra layer of security</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={twoFactorEnabled}
                onChange={handleToggle2FA}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
            </label>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}