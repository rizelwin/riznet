// app/admin/settings/page.tsx
'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Shield, Settings, Save, RotateCcw, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

const ADMIN_EMAIL = 'rizelwinhaner@gmail.com';

interface SiteSettings {
  siteName: string;
  siteDescription: string;
  businessHours: string;
  whatsappNumber: string;
  googleAdClientId: string;
  enableAds: boolean;
  enableComments: boolean;
  enableReviews: boolean;
  maintenanceMode: boolean;
}

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Riz.Net Official',
  siteDescription: 'Layanan servis elektronik profesional di Jakarta — HP, laptop, PC dengan garansi & backup data gratis.',
  businessHours: '24/7',
  whatsappNumber: '+6282257660240',
  googleAdClientId: 'ca-pub-3718715222356798',
  enableAds: true,
  enableComments: true,
  enableReviews: true,
  maintenanceMode: false,
};

export default function AdminSettingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  const router = useRouter();
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
  const isMountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      if (!supabaseRef.current) return;
      await supabaseRef.current.auth.signOut();
      router.replace('/');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const loadSettings = useCallback(async () => {
    if (!supabaseRef.current || !isMountedRef.current) return;

    try {
      const { data, error } = await supabaseRef.current
        .from('site_settings')
        .select('*')
        .limit(1)
        .single();

      if (!isMountedRef.current) return;

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      if (data) {
        setSettings({
          siteName: data.site_name || DEFAULT_SETTINGS.siteName,
          siteDescription: data.site_description || DEFAULT_SETTINGS.siteDescription,
          businessHours: data.business_hours || DEFAULT_SETTINGS.businessHours,
          whatsappNumber: data.whatsapp_number || DEFAULT_SETTINGS.whatsappNumber,
          googleAdClientId: data.google_ad_client_id || DEFAULT_SETTINGS.googleAdClientId,
          enableAds: data.enable_ads ?? DEFAULT_SETTINGS.enableAds,
          enableComments: data.enable_comments ?? DEFAULT_SETTINGS.enableComments,
          enableReviews: data.enable_reviews ?? DEFAULT_SETTINGS.enableReviews,
          maintenanceMode: data.maintenance_mode ?? DEFAULT_SETTINGS.maintenanceMode,
        });
      }
    } catch (err) {
      if (isMountedRef.current) {
        console.error('Failed to load settings:', err);
        toast.error('Gagal memuat pengaturan');
      }
    }
  }, []);

  const saveSettings = async () => {
    if (!supabaseRef.current || !isMountedRef.current) return;

    try {
      setSaving(true);
      const record = {
        id: 1,
        site_name: settings.siteName,
        site_description: settings.siteDescription,
        business_hours: settings.businessHours,
        whatsapp_number: settings.whatsappNumber,
        google_ad_client_id: settings.googleAdClientId,
        enable_ads: settings.enableAds,
        enable_comments: settings.enableComments,
        enable_reviews: settings.enableReviews,
        maintenance_mode: settings.maintenanceMode,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabaseRef.current
        .from('site_settings')
        .upsert(record, { onConflict: 'id' });

      if (error) throw error;

      if (isMountedRef.current) {
        toast.success('Pengaturan berhasil disimpan!');
      }
    } catch (err) {
      if (isMountedRef.current) {
        console.error('Save failed:', err);
        toast.error('Gagal menyimpan pengaturan');
      }
    } finally {
      if (isMountedRef.current) {
        setSaving(false);
      }
    }
  };

  const resetToDefault = () => {
    setSettings({ ...DEFAULT_SETTINGS });
    toast.info('Pengaturan dikembalikan ke default');
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false);
      return;
    }

    const init = async () => {
      try {
        const supabase = createClient();
        supabaseRef.current = supabase;

        const { data, error } = await supabase.auth.getUser();

        if (!isMountedRef.current) return;

        if (error || !data?.user) {
          router.replace('/login');
          setLoading(false);
          return;
        }

        const user = data.user;
        const isAdminUser = user.email === ADMIN_EMAIL;

        if (!isAdminUser) {
          router.replace('/dashboard');
          setLoading(false);
          return;
        }

        setUser(user);
        setIsAdmin(true);
        await loadSettings();
        setLoading(false);
      } catch (err) {
        if (isMountedRef.current) {
          console.error('Init failed:', err);
          router.replace('/login');
          setLoading(false);
        }
      }
    };

    init();
  }, [router, loadSettings]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent"></div>
          <p className="text-muted-foreground">Memuat pengaturan...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto min-h-screen px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <Settings className="h-7 w-7 text-gray-600" />
            Pengaturan Sistem
          </h1>
          <p className="mt-1 text-muted-foreground">
            Kelola konfigurasi situs, SEO, dan integrasi
          </p>
        </div>
        <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
          <Shield className="h-4 w-4" />
          Keluar
        </Button>
      </div>

      {/* Form */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>General & SEO</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="siteName">Nama Situs</Label>
              <Input
                id="siteName"
                value={settings.siteName}
                onChange={(e) => setSettings((prev) => ({ ...prev, siteName: e.target.value }))}
                placeholder="Riz.Net Official"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="whatsappNumber">Nomor WhatsApp</Label>
              <Input
                id="whatsappNumber"
                value={settings.whatsappNumber}
                onChange={(e) => setSettings((prev) => ({ ...prev, whatsappNumber: e.target.value }))}
                placeholder="+6282257660240"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="businessHours">Jam Operasional</Label>
              <Input
                id="businessHours"
                value={settings.businessHours}
                onChange={(e) => setSettings((prev) => ({ ...prev, businessHours: e.target.value }))}
                placeholder="24/7"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="googleAdClientId">Google AdSense Client ID</Label>
              <Input
                id="googleAdClientId"
                value={settings.googleAdClientId}
                onChange={(e) => setSettings((prev) => ({ ...prev, googleAdClientId: e.target.value }))}
                placeholder="ca-pub-xxxxxxxxxxxxxxxx"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="siteDescription">Deskripsi Situs (SEO)</Label>
            <Textarea
              id="siteDescription"
              value={settings.siteDescription}
              onChange={(e) => setSettings((prev) => ({ ...prev, siteDescription: e.target.value }))}
              rows={3}
              placeholder="Layanan servis elektronik profesional..."
            />
          </div>

          {/* Toggles */}
          <div className="border-t pt-4 space-y-4">
            <h3 className="flex items-center gap-2 font-medium">
              <AlertCircle className="h-4 w-4 text-yellow-500" />
              Fitur & Mode
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-lg bg-accent/20 p-3">
                <span>Iklan Google</span>
                <Switch
                  checked={settings.enableAds}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({ ...prev, enableAds: checked }))
                  }
                />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-accent/20 p-3">
                <span>Komentar Pengguna</span>
                <Switch
                  checked={settings.enableComments}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({ ...prev, enableComments: checked }))
                  }
                />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-accent/20 p-3">
                <span>Ulasan Pelanggan</span>
                <Switch
                  checked={settings.enableReviews}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({ ...prev, enableReviews: checked }))
                  }
                />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-destructive/10 p-3">
                <span>Maintenance Mode</span>
                <Switch
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({ ...prev, maintenanceMode: checked }))
                  }
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            <Button onClick={saveSettings} disabled={saving} className="flex-1 gap-2">
              <Save className="h-4 w-4" />
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
            <Button variant="outline" onClick={resetToDefault} className="flex-1 gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset ke Default
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Info */}
      <div className="mt-6 text-sm text-muted-foreground">
        <p>
          ⚠️ Perubahan pada <strong>Maintenance Mode</strong> akan segera berlaku di seluruh situs.
          Gunakan hanya saat pemeliharaan darurat.
        </p>
      </div>

      {/* Glass Effect Styles */}
      <style jsx global>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: var(--radius);
        }
        @supports not (backdrop-filter: blur(12px)) {
          .glass-card {
            background: rgba(30, 30, 30, 0.7);
          }
        }
      `}</style>
    </div>
  );
}