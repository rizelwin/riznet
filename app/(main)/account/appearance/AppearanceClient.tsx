"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  Palette, Loader2, Save, RotateCcw, Eye, EyeOff,
  Check, X, Sun, Moon, Monitor, Sparkles, Paintbrush,
  Type, Layout, Zap, Contrast, Accessibility, Download,
  Upload, Settings2, Sliders, SlidersHorizontal,
  Square, Circle, Triangle, Hexagon, Diamond, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AccountLayout from "@/components/account/AccountLayout";
import { createClient } from "@/lib/supabase/client";

interface AppearanceSettings {
  theme: "light" | "dark" | "system" | "midnight" | "sunset";
  accent_color: string;
  font_size: "small" | "medium" | "large" | "xlarge";
  font_family: "system" | "inter" | "roboto" | "open-sans" | "custom";
  density: "compact" | "comfortable" | "spacious";
  border_radius: "none" | "small" | "medium" | "large" | "full";
  animations_enabled: boolean;
  reduce_motion: boolean;
  high_contrast: boolean;
  compact_mode: boolean;
  show_sidebar: boolean;
  show_breadcrumbs: boolean;
  custom_css: string;
  updated_at: string;
}

interface ThemePreset {
  id: string;
  name: string;
  theme: AppearanceSettings["theme"];
  accent_color: string;
  preview: string;
}

const THEME_PRESETS: ThemePreset[] = [
  {
    id: "default-dark",
    name: "Default Dark",
    theme: "dark",
    accent_color: "#00d4aa",
    preview: "bg-gradient-to-br from-zinc-900 to-zinc-950",
  },
  {
    id: "midnight",
    name: "Midnight",
    theme: "midnight",
    accent_color: "#6366f1",
    preview: "bg-gradient-to-br from-indigo-950 to-slate-950",
  },
  {
    id: "sunset",
    name: "Sunset",
    theme: "sunset",
    accent_color: "#f97316",
    preview: "bg-gradient-to-br from-orange-950 to-red-950",
  },
  {
    id: "ocean",
    name: "Ocean",
    theme: "dark",
    accent_color: "#06b6d4",
    preview: "bg-gradient-to-br from-cyan-950 to-blue-950",
  },
  {
    id: "forest",
    name: "Forest",
    theme: "dark",
    accent_color: "#10b981",
    preview: "bg-gradient-to-br from-emerald-950 to-green-950",
  },
  {
    id: "default-light",
    name: "Default Light",
    theme: "light",
    accent_color: "#00d4aa",
    preview: "bg-gradient-to-br from-zinc-100 to-white",
  },
];

const ACCENT_COLORS = [
  { name: "Teal (Primary)", value: "#00d4aa", gradient: "from-[#00d4aa] to-cyan-500" },
  { name: "Cyan", value: "#06b6d4", gradient: "from-cyan-500 to-blue-500" },
  { name: "Blue", value: "#3b82f6", gradient: "from-blue-500 to-indigo-500" },
  { name: "Indigo", value: "#6366f1", gradient: "from-indigo-500 to-purple-500" },
  { name: "Purple", value: "#a855f7", gradient: "from-purple-500 to-pink-500" },
  { name: "Pink", value: "#ec4899", gradient: "from-pink-500 to-rose-500" },
  { name: "Red", value: "#ef4444", gradient: "from-red-500 to-orange-500" },
  { name: "Orange", value: "#f97316", gradient: "from-orange-500 to-yellow-500" },
  { name: "Yellow", value: "#eab308", gradient: "from-yellow-500 to-lime-500" },
  { name: "Emerald", value: "#10b981", gradient: "from-emerald-500 to-green-500" },
  { name: "Slate", value: "#64748b", gradient: "from-slate-500 to-zinc-500" },
];

const FONT_SIZES = [
  { id: "small", label: "Small", size: "14px", description: "Compact text" },
  { id: "medium", label: "Medium", size: "16px", description: "Default size" },
  { id: "large", label: "Large", size: "18px", description: "Easy reading" },
  { id: "xlarge", label: "Extra Large", size: "20px", description: "Maximum readability" },
];

const DENSITY_OPTIONS = [
  { id: "compact", label: "Compact", description: "Tighter spacing", padding: "p-2" },
  { id: "comfortable", label: "Comfortable", description: "Balanced spacing", padding: "p-4" },
  { id: "spacious", label: "Spacious", description: "More breathing room", padding: "p-6" },
];

const BORDER_RADIUS_OPTIONS = [
  { id: "none", label: "None", radius: "0px" },
  { id: "small", label: "Small", radius: "4px" },
  { id: "medium", label: "Medium", radius: "8px" },
  { id: "large", label: "Large", radius: "12px" },
  { id: "full", label: "Full", radius: "9999px" },
];

export default function AppearanceClient() {
  const { theme: nextTheme, setTheme: setNextTheme } = useTheme();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);

  const [settings, setSettings] = useState<AppearanceSettings>({
    theme: "dark",
    accent_color: "#00d4aa",
    font_size: "medium",
    font_family: "system",
    density: "comfortable",
    border_radius: "medium",
    animations_enabled: true,
    reduce_motion: false,
    high_contrast: false,
    compact_mode: false,
    show_sidebar: true,
    show_breadcrumbs: true,
    custom_css: "",
    updated_at: new Date().toISOString(),
  });

useEffect(() => {
  loadSettings();
  
  const setupSubscription = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const channel = supabase
      .channel('appearance-settings')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'user_settings',
          filter: `user_id=eq.${user.id}`,
        },
        (payload: any) => {
          console.log('Settings updated in real-time:', payload);
          loadSettings();
        }
      )
      .subscribe();

    return channel;
  };

  let channel: any;
  setupSubscription().then(ch => { channel = ch; });

  return () => {
    if (channel) {
      supabase.removeChannel(channel);
    }
  };
}, []);

  const loadSettings = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (error) throw error;

      if (data) {
        const loadedSettings: AppearanceSettings = {
          theme: data.theme || "dark",
          accent_color: data.accent_color || "#00d4aa",
          font_size: data.font_size || "medium",
          font_family: data.font_family || "system",
          density: data.density || "comfortable",
          border_radius: data.border_radius || "medium",
          animations_enabled: data.animations_enabled ?? true,
          reduce_motion: data.reduce_motion ?? false,
          high_contrast: data.high_contrast ?? false,
          compact_mode: data.compact_mode ?? false,
          show_sidebar: data.show_sidebar ?? true,
          show_breadcrumbs: data.show_breadcrumbs ?? true,
          custom_css: data.custom_css || "",
          updated_at: data.updated_at || new Date().toISOString(),
        };

        setSettings(loadedSettings);
        applySettings(loadedSettings);
      }
    } catch (error) {
      console.error("Failed to load settings:", error);
      toast.error("Failed to load appearance settings");
    } finally {
      setLoading(false);
    }
  };

  const applySettings = (newSettings: AppearanceSettings) => {
    setNextTheme(newSettings.theme);

    document.documentElement.style.setProperty("--accent-color", newSettings.accent_color);
    document.documentElement.style.setProperty("--accent-color-rgb", hexToRgb(newSettings.accent_color));

    const fontSize = FONT_SIZES.find(f => f.id === newSettings.font_size);
    if (fontSize) {
      document.documentElement.style.setProperty("--font-size-base", fontSize.size);
    }

    const density = DENSITY_OPTIONS.find(d => d.id === newSettings.density);
    if (density) {
      document.documentElement.style.setProperty("--spacing-unit", density.id === "compact" ? "0.5rem" : density.id === "spacious" ? "1.5rem" : "1rem");
    }

    const radius = BORDER_RADIUS_OPTIONS.find(r => r.id === newSettings.border_radius);
    if (radius) {
      document.documentElement.style.setProperty("--border-radius", radius.radius);
    }

    if (!newSettings.animations_enabled || newSettings.reduce_motion) {
      document.documentElement.style.setProperty("--animation-duration", "0s");
    } else {
      document.documentElement.style.setProperty("--animation-duration", "0.3s");
    }

    if (newSettings.high_contrast) {
      document.documentElement.classList.add("high-contrast");
    } else {
      document.documentElement.classList.remove("high-contrast");
    }

    if (newSettings.custom_css) {
      let styleEl = document.getElementById("custom-appearance-css");
      if (!styleEl) {
        styleEl = document.createElement("style");
        styleEl.id = "custom-appearance-css";
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = newSettings.custom_css;
    }
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : "0, 212, 170";
  };

  const updateSetting = <K extends keyof AppearanceSettings>(
    key: K,
    value: AppearanceSettings[K]
  ) => {
    setSettings(prev => {
      const newSettings = { ...prev, [key]: value };
      applySettings(newSettings);
      setHasChanges(true);
      return newSettings;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from('user_settings')
        .upsert({
          user_id: user.id,
          ...settings,
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id'
        });

      if (error) throw error;

      setHasChanges(false);
      toast.success("Appearance settings saved successfully");
    } catch (error) {
      console.error("Failed to save settings:", error);
      toast.error("Failed to save appearance settings");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    const defaultSettings: AppearanceSettings = {
      theme: "dark",
      accent_color: "#00d4aa",
      font_size: "medium",
      font_family: "system",
      density: "comfortable",
      border_radius: "medium",
      animations_enabled: true,
      reduce_motion: false,
      high_contrast: false,
      compact_mode: false,
      show_sidebar: true,
      show_breadcrumbs: true,
      custom_css: "",
      updated_at: new Date().toISOString(),
    };

    setSettings(defaultSettings);
    applySettings(defaultSettings);
    setHasChanges(true);
    setShowResetDialog(false);
    toast.success("Settings reset to defaults");
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `appearance-settings-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Settings exported successfully");
    setShowExportDialog(false);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target?.result as string);
        setSettings({ ...settings, ...imported });
        applySettings({ ...settings, ...imported });
        setHasChanges(true);
        toast.success("Settings imported successfully");
      } catch (error) {
        toast.error("Failed to import settings");
      }
    };
    reader.readAsText(file);
  };

  const applyPreset = (preset: ThemePreset) => {
    updateSetting("theme", preset.theme);
    updateSetting("accent_color", preset.accent_color);
    toast.success(`${preset.name} preset applied`);
  };

  if (loading) {
    return (
      <AccountLayout title="Appearance" description="Loading...">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-[#00d4aa]" />
        </div>
      </AccountLayout>
    );
  }

  return (
    <AccountLayout
      title="Appearance"
      description="Customize your workspace theme, colors, and UI preferences"
    >
      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl mb-6">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                <Palette className="w-5 h-5 text-[#00d4aa]" />
              </div>
              <div>
                <p className="font-medium text-zinc-200 text-sm">
                  {hasChanges ? "Unsaved changes" : "All changes saved"}
                </p>
                <p className="text-xs text-zinc-500">
                  Last updated: {new Date(settings.updated_at).toLocaleString("id-ID")}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
                className="border-zinc-700"
              >
                {showPreview ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                {showPreview ? "Hide" : "Show"} Preview
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowExportDialog(true)}
                className="border-zinc-700"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowResetDialog(true)}
                className="border-orange-500/30 text-orange-400 hover:bg-orange-500/10"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={saving || !hasChanges}
                className="bg-[#00d4aa] hover:bg-[#00b894]"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Save className="w-4 h-4 mr-2" />
                )}
                Save Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Theme Presets</CardTitle>
                  <CardDescription className="text-zinc-400">Quick theme presets for your workspace</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {THEME_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset)}
                    className={`group relative overflow-hidden rounded-xl border-2 transition-all ${
                      settings.theme === preset.theme && settings.accent_color === preset.accent_color
                        ? "border-[#00d4aa] ring-2 ring-[#00d4aa]/20"
                        : "border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    <div className={`${preset.preview} h-20 w-full`} />
                    <div className="p-3 bg-zinc-950/50">
                      <p className="text-sm font-medium text-zinc-200 text-left">{preset.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div
                          className="w-4 h-4 rounded-full border border-zinc-700"
                          style={{ backgroundColor: preset.accent_color }}
                        />
                        <span className="text-xs text-zinc-500 capitalize">{preset.theme}</span>
                      </div>
                    </div>
                    {settings.theme === preset.theme && settings.accent_color === preset.accent_color && (
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 rounded-full bg-[#00d4aa] flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Sun className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Theme</CardTitle>
                  <CardDescription className="text-zinc-400">Choose your preferred theme</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-3">
                {(["light", "dark", "system"] as const).map((t) => {
                  const Icon = t === "light" ? Sun : t === "dark" ? Moon : Monitor;
                  return (
                    <button
                      key={t}
                      onClick={() => updateSetting("theme", t)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        settings.theme === t
                          ? "border-[#00d4aa] bg-[#00d4aa]/10"
                          : "border-zinc-800 hover:border-zinc-700 bg-zinc-950/50"
                      }`}
                    >
                      <Icon className={`w-8 h-8 mx-auto mb-2 ${
                        settings.theme === t ? "text-[#00d4aa]" : "text-zinc-400"
                      }`} />
                      <p className="font-medium capitalize text-sm text-zinc-300">{t}</p>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-pink-500/10">
                  <Paintbrush className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Accent Color</CardTitle>
                  <CardDescription className="text-zinc-400">Choose your primary accent color</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-3">
                {ACCENT_COLORS.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => updateSetting("accent_color", color.value)}
                    className={`relative group`}
                    title={color.name}
                  >
                    <div
                      className={`w-12 h-12 rounded-full transition-all ${
                        settings.accent_color === color.value
                          ? "ring-4 ring-offset-2 ring-offset-zinc-900 ring-white scale-110"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                    {settings.accent_color === color.value && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Check className="w-5 h-5 text-white drop-shadow-lg" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-zinc-800/60">
                <Label className="text-zinc-300 text-xs mb-2 block">Custom Color</Label>
                <div className="flex gap-3">
                  <input
                    type="color"
                    value={settings.accent_color}
                    onChange={(e) => updateSetting("accent_color", e.target.value)}
                    className="w-12 h-12 rounded-lg border border-zinc-700 cursor-pointer"
                  />
                  <Input
                    value={settings.accent_color}
                    onChange={(e) => updateSetting("accent_color", e.target.value)}
                    className="flex-1 bg-zinc-950/50 border-zinc-800 font-mono"
                    placeholder="#00d4aa"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Type className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Typography</CardTitle>
                  <CardDescription className="text-zinc-400">Font size and family settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div>
                <Label className="text-zinc-300 text-xs mb-3 block">Font Size</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {FONT_SIZES.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => updateSetting("font_size", size.id as any)}
                      className={`p-3 rounded-lg border-2 transition-all text-left ${
                        settings.font_size === size.id
                          ? "border-[#00d4aa] bg-[#00d4aa]/10"
                          : "border-zinc-800 hover:border-zinc-700 bg-zinc-950/50"
                      }`}
                    >
                      <p className="font-medium text-sm text-zinc-200">{size.label}</p>
                      <p className="text-xs text-zinc-500 mt-1">{size.size}</p>
                    </button>
                  ))}
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div>
                <Label className="text-zinc-300 text-xs mb-2 block">Font Family</Label>
                <Select value={settings.font_family} onValueChange={(v) => updateSetting("font_family", v as any)}>
                  <SelectTrigger className="bg-zinc-950/50 border-zinc-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="system">System Default</SelectItem>
                    <SelectItem value="inter">Inter</SelectItem>
                    <SelectItem value="roboto">Roboto</SelectItem>
                    <SelectItem value="open-sans">Open Sans</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <Layout className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Layout & Spacing</CardTitle>
                  <CardDescription className="text-zinc-400">Density and border radius</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div>
                <Label className="text-zinc-300 text-xs mb-3 block">Density</Label>
                <div className="grid grid-cols-3 gap-3">
                  {DENSITY_OPTIONS.map((density) => (
                    <button
                      key={density.id}
                      onClick={() => updateSetting("density", density.id as any)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        settings.density === density.id
                          ? "border-[#00d4aa] bg-[#00d4aa]/10"
                          : "border-zinc-800 hover:border-zinc-700 bg-zinc-950/50"
                      }`}
                    >
                      <p className="font-medium text-sm text-zinc-200">{density.label}</p>
                      <p className="text-xs text-zinc-500 mt-1">{density.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              <Separator className="bg-zinc-800/50" />

              <div>
                <Label className="text-zinc-300 text-xs mb-3 block">Border Radius</Label>
                <div className="grid grid-cols-5 gap-3">
                  {BORDER_RADIUS_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => updateSetting("border_radius", option.id as any)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        settings.border_radius === option.id
                          ? "border-[#00d4aa] bg-[#00d4aa]/10"
                          : "border-zinc-800 hover:border-zinc-700 bg-zinc-950/50"
                      }`}
                    >
                      <div
                        className="w-8 h-8 mx-auto bg-zinc-700"
                        style={{ borderRadius: option.radius }}
                      />
                      <p className="text-xs text-zinc-400 mt-2 text-center">{option.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Accessibility className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Accessibility</CardTitle>
                  <CardDescription className="text-zinc-400">Motion and contrast settings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div>
                  <p className="font-medium text-sm text-zinc-200">Animations</p>
                  <p className="text-xs text-zinc-500">Enable UI animations and transitions</p>
                </div>
                <Switch
                  checked={settings.animations_enabled}
                  onCheckedChange={(checked) => updateSetting("animations_enabled", checked)}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div>
                  <p className="font-medium text-sm text-zinc-200">Reduce Motion</p>
                  <p className="text-xs text-zinc-500">Minimize animations for accessibility</p>
                </div>
                <Switch
                  checked={settings.reduce_motion}
                  onCheckedChange={(checked) => updateSetting("reduce_motion", checked)}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div>
                  <p className="font-medium text-sm text-zinc-200">High Contrast</p>
                  <p className="text-xs text-zinc-500">Increase contrast for better visibility</p>
                </div>
                <Switch
                  checked={settings.high_contrast}
                  onCheckedChange={(checked) => updateSetting("high_contrast", checked)}
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                <div>
                  <p className="font-medium text-sm text-zinc-200">Compact Mode</p>
                  <p className="text-xs text-zinc-500">Reduce spacing throughout the UI</p>
                </div>
                <Switch
                  checked={settings.compact_mode}
                  onCheckedChange={(checked) => updateSetting("compact_mode", checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-yellow-500/10">
                  <Settings2 className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Custom CSS</CardTitle>
                  <CardDescription className="text-zinc-400">Add custom CSS to override styles</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <textarea
                value={settings.custom_css}
                onChange={(e) => updateSetting("custom_css", e.target.value)}
                rows={8}
                placeholder="/* Add your custom CSS here */&#10;.my-class {&#10;  color: red;&#10;}"
                className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50"
              />
              <p className="text-xs text-zinc-500 mt-2">
                Custom CSS will be applied globally. Use with caution.
              </p>
            </CardContent>
          </Card>
        </div>

        {showPreview && (
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 space-y-6">
              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                      <Eye className="w-5 h-5 text-[#00d4aa]" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-zinc-100">Live Preview</CardTitle>
                      <CardDescription className="text-zinc-400">See changes in real-time</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-xs text-zinc-500 mb-2">Theme</p>
                    <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <p className="text-sm font-medium text-zinc-200 capitalize">{settings.theme}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500 mb-2">Accent Color</p>
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <div
                        className="w-8 h-8 rounded-full"
                        style={{ backgroundColor: settings.accent_color }}
                      />
                      <div>
                        <p className="text-sm font-mono text-zinc-200">{settings.accent_color}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500 mb-2">Sample UI</p>
                    <div className="space-y-3 p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <Button
                        style={{ backgroundColor: settings.accent_color }}
                        className="w-full text-white"
                      >
                        Primary Button
                      </Button>
                      <Button variant="outline" className="w-full border-zinc-700">
                        Secondary Button
                      </Button>
                      <div className="flex gap-2">
                        <Badge style={{ backgroundColor: `${settings.accent_color}20`, color: settings.accent_color, borderColor: `${settings.accent_color}40` }}>
                          Badge
                        </Badge>
                        <Badge variant="outline" className="border-zinc-700">
                          Outline
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500 mb-2">Font Size</p>
                    <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
                      <p style={{ fontSize: FONT_SIZES.find(f => f.id === settings.font_size)?.size }}>
                        Sample text in {settings.font_size}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Settings Modified</span>
                    <Badge className={hasChanges ? "bg-yellow-500/10 text-yellow-400" : "bg-green-500/10 text-green-400"}>
                      {hasChanges ? "Unsaved" : "Saved"}
                    </Badge>
                  </div>
                  <Separator className="bg-zinc-800/50" />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Custom CSS</span>
                    <span className="text-xs text-zinc-400">
                      {settings.custom_css ? `${settings.custom_css.length} chars` : "None"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      <Dialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-orange-400">
              <RotateCcw className="w-5 h-5" />
              Reset to Defaults
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              This will reset all appearance settings to their default values
            </DialogDescription>
          </DialogHeader>
          <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <p className="text-sm text-orange-300">
              Are you sure you want to reset all settings? This action cannot be undone.
            </p>
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowResetDialog(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button onClick={handleReset} className="bg-orange-600 hover:bg-orange-700">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Settings
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
              <Download className="w-5 h-5" />
              Export / Import Settings
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              Export your settings or import from a file
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Button onClick={handleExport} className="w-full bg-[#00d4aa] hover:bg-[#00b894]">
              <Download className="w-4 h-4 mr-2" />
              Export Settings (JSON)
            </Button>
            <Separator className="bg-zinc-800/50" />
            <div>
              <Label className="text-zinc-300 text-xs mb-2 block">Import Settings</Label>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-sm"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)} className="border-zinc-700">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}

function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#00d4aa]/50 ${className}`}
      {...props}
    />
  );
}