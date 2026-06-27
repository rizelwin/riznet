"use client";

import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import { User, Camera, Save, Loader2, Check } from "lucide-react";
import { useSettings } from "../_hooks/useSettings";

interface ProfileSettingsProps {
  user: any;
  profile: any;
}

export function ProfileSettings({ user, profile }: ProfileSettingsProps) {
  const { updateProfile, uploadAvatar, loading } = useSettings(user.id);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [website, setWebsite] = useState(profile?.website || "");
  const [location, setLocation] = useState(profile?.location || "");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleAvatarSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("File too large", { description: "Max 2MB" });
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setAvatarPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleAvatarUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadAvatar(file);
      setAvatarPreview(null);
    } catch (error: any) {
      toast.error("Upload failed", { description: error.message });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    await updateProfile({ full_name: fullName, phone, bio, website, location });
  };

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <User className="text-blue-500" size={20} />
            Profile Information
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Update your public profile and contact info</p>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-semibold overflow-hidden ring-2 ring-slate-200 dark:ring-slate-800">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover" />
                ) : profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt={fullName} className="w-full h-full object-cover" />
                ) : (
                  fullName?.charAt(0)?.toUpperCase() || "U"
                )}
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"
              >
                <Camera className="w-5 h-5 text-white" />
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarSelect} className="hidden" />
            </div>
            <div>
              <h3 className="font-medium text-slate-900 dark:text-white">Profile Photo</h3>
              <p className="text-xs text-slate-500 mt-1">JPG, PNG, or WebP. Max 2MB.</p>
              {avatarPreview && (
                <div className="flex gap-2 mt-3">
                  <button 
                    onClick={handleAvatarUpload}
                    disabled={uploading}
                    className="px-3 py-1.5 text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 flex items-center gap-1"
                  >
                    {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                    {uploading ? "Uploading..." : "Save"}
                  </button>
                  <button 
                    onClick={() => setAvatarPreview(null)}
                    className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/50 border border-slate-200/50 dark:border-white/10 text-sm text-slate-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                placeholder="+62"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                placeholder="Jakarta, Indonesia"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Website</label>
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
              placeholder="https://"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              maxLength={160}
              className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white resize-none"
              placeholder="Tell us about yourself..."
            />
            <p className="text-xs text-slate-500 mt-1 text-right">{bio.length}/160</p>
          </div>

          <button
            onClick={handleSave}
            disabled={loading}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Changes
          </button>
        </div>
      </GlassCard>
    </div>
  );
}