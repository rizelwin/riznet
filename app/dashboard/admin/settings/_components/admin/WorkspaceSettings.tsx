"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { GlassCard } from "@/app/dashboard/_components/cards/GlassCard";
import { Building2, Save, Loader2, Globe, MapPin, Users, Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface WorkspaceSettingsProps {
  user: any;
  profile: any;
  workspace?: any;
}

export function WorkspaceSettings({ user, profile, workspace }: WorkspaceSettingsProps) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(workspace?.name || "");
  const [slug, setSlug] = useState(workspace?.slug || "");
  const [description, setDescription] = useState(workspace?.description || "");
  const [industry, setIndustry] = useState(workspace?.industry || "");
  const [size, setSize] = useState(workspace?.size || "1-10");
  const [country, setCountry] = useState(workspace?.country || "Indonesia");
  const [timezone, setTimezone] = useState(workspace?.timezone || "Asia/Jakarta");

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("Workspace name is required");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from("workspaces")
        .update({
          name,
          slug,
          description,
          industry,
          size,
          country,
          timezone,
          updated_at: new Date().toISOString()
        })
        .eq("id", workspace?.id);

      if (error) throw error;
      toast.success("Workspace settings saved");
    } catch (error: any) {
      toast.error("Failed to save", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <GlassCard>
        <div className="p-6 border-b border-slate-200/50 dark:border-slate-800/50">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="text-blue-500" size={20} />
            Workspace Settings
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Configure your organization profile and settings
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Workspace Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                placeholder="My Organization"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Workspace Slug
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white font-mono"
                placeholder="my-org"
              />
              <p className="text-xs text-slate-500 mt-1">URL-friendly identifier</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              maxLength={500}
              className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white resize-none"
              placeholder="Describe your organization..."
            />
            <p className="text-xs text-slate-500 mt-1 text-right">{description.length}/500</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                <Globe className="w-4 h-4 inline mr-1" />
                Industry
              </label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
              >
                <option value="">Select industry</option>
                <option value="technology">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="education">Education</option>
                <option value="retail">Retail</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="services">Services</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                <Users className="w-4 h-4 inline mr-1" />
                Company Size
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
              >
                <option value="1-10">1-10 employees</option>
                <option value="11-50">11-50 employees</option>
                <option value="51-200">51-200 employees</option>
                <option value="201-500">201-500 employees</option>
                <option value="501-1000">501-1000 employees</option>
                <option value="1000+">1000+ employees</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 inline mr-1" />
                Country
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
                placeholder="Indonesia"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              <Calendar className="w-4 h-4 inline mr-1" />
              Timezone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full mt-1 px-4 py-2.5 rounded-lg bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm text-slate-900 dark:text-white"
            >
              <option value="Asia/Jakarta">Asia/Jakarta (WIB, UTC+7)</option>
              <option value="Asia/Makassar">Asia/Makassar (WITA, UTC+8)</option>
              <option value="Asia/Jayapura">Asia/Jayapura (WIT, UTC+9)</option>
              <option value="Asia/Singapore">Asia/Singapore (UTC+8)</option>
              <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
              <option value="America/New_York">America/New York (EST, UTC-5)</option>
              <option value="America/Los_Angeles">America/Los Angeles (PST, UTC-8)</option>
              <option value="Europe/London">Europe/London (GMT, UTC+0)</option>
            </select>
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