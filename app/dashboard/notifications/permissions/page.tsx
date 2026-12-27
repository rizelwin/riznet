'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  BellOff, 
  Loader2,
  Smartphone,
  Monitor,
  Globe,
  AlertCircle,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { 
  registerDevice, 
  unregisterDevice, 
  getNotificationPreferences,
  updateNotificationPreferences 
} from '@/lib/api/notifications';

interface NotificationPreference {
  id: string;
  user_id: string;
  device_id: string;
  platform: string;
  push_endpoint?: string;
  push_p256dh?: string;
  push_auth?: string;
  notification_types: string[];
  is_enabled: boolean;
  created_at?: string;
  updated_at?: string;
  last_seen_at?: string | null;
}

interface PushSubscriptionKeys {
  p256dh: string;
  auth: string;
}

interface PushSubscriptionJSON {
  endpoint: string;
  keys: PushSubscriptionKeys;
}

export default function NotificationPermissionsPage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState<NotificationPreference[]>([]);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setSupported(true);
      setPermission(Notification.permission);
    }
    
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const prefs = await getNotificationPreferences();
      setPreferences(prefs);
    } catch (error) {
      console.error('Failed to load preferences:', error);
    }
  };

  const requestPermission = async () => {
    if (!supported) {
      toast.error('Notifications not supported', {
        description: 'Your browser does not support push notifications'
      });
      return;
    }

    setLoading(true);
    try {
      const permission = await Notification.requestPermission();
      setPermission(permission);

      if (permission === 'granted') {
        await registerPushSubscription();
        toast.success('Notifications enabled', {
          description: 'You will now receive push notifications'
        });
      } else {
        toast.error('Notifications denied', {
          description: 'You have blocked notifications from this site'
        });
      }
    } catch (error) {
      console.error('Failed to request permission:', error);
      toast.error('Failed to enable notifications');
    } finally {
      setLoading(false);
    }
  };

  const registerPushSubscription = async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || ''
        ),
      });

      let deviceId = localStorage.getItem('device_id');
      if (!deviceId) {
        deviceId = crypto.randomUUID();
        localStorage.setItem('device_id', deviceId);
      }

      let platform: 'web' | 'android' | 'ios' | 'desktop' = 'web';
      const ua = navigator.userAgent;
      if (/android/i.test(ua)) {
        platform = 'android';
      } else if (/iPad|iPhone|iPod/.test(ua)) {
        platform = 'ios';
      } else {
        platform = 'desktop';
      }

      const subJson = subscription.toJSON();
      if (!subJson.endpoint || !subJson.keys?.p256dh || !subJson.keys?.auth) {
        throw new Error('Invalid subscription data');
      }

      const validSubscription: PushSubscriptionJSON = {
        endpoint: subJson.endpoint,
        keys: {
          p256dh: subJson.keys.p256dh,
          auth: subJson.keys.auth,
        },
      };

      await registerDevice({
        device_id: deviceId,
        platform,
        subscription: validSubscription,
        notification_types: ['all'],
      });

      await loadPreferences();
    } catch (error) {
      console.error('Failed to register push subscription:', error);
      throw error;
    }
  };

  const toggleNotifications = async (deviceId: string, platform: string, enabled: boolean) => {
    try {
      await updateNotificationPreferences(deviceId, platform, {
        is_enabled: enabled,
      });
      await loadPreferences();
      
      toast.success(enabled ? 'Notifications enabled' : 'Notifications disabled');
    } catch (error) {
      console.error('Failed to update preferences:', error);
      toast.error('Failed to update preferences');
    }
  };

  const removeDevice = async (deviceId: string, platform: string) => {
    try {
      await unregisterDevice(deviceId, platform);
      await loadPreferences();
      toast.success('Device removed');
    } catch (error) {
      console.error('Failed to remove device:', error);
      toast.error('Failed to remove device');
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'android':
        return <Smartphone className="w-5 h-5" />;
      case 'ios':
        return <Smartphone className="w-5 h-5" />;
      case 'desktop':
        return <Monitor className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-2">Notification Settings</h1>
        <p className="text-muted-foreground">
          Manage your notification preferences across devices
        </p>
      </motion.div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Browser Notifications
          </CardTitle>
          <CardDescription>
            Enable push notifications to receive alerts even when the app is closed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {permission === 'granted' ? (
                <CheckCircle2 className="w-8 h-8 text-green-500" />
              ) : permission === 'denied' ? (
                <AlertCircle className="w-8 h-8 text-red-500" />
              ) : (
                <AlertCircle className="w-8 h-8 text-yellow-500" />
              )}
              <div>
                <p className="font-medium">
                  {permission === 'granted' 
                    ? 'Notifications Enabled' 
                    : permission === 'denied'
                    ? 'Notifications Blocked'
                    : 'Notifications Not Enabled'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {permission === 'granted'
                    ? 'You will receive push notifications'
                    : permission === 'denied'
                    ? 'Please enable notifications in your browser settings'
                    : 'Click the button below to enable notifications'}
                </p>
              </div>
            </div>
            {permission !== 'granted' && (
              <Button
                onClick={requestPermission}
                disabled={loading || !supported}
                className="gap-2"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Bell className="w-4 h-4" />
                )}
                Enable Notifications
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Registered Devices
          </CardTitle>
          <CardDescription>
            Manage notification settings for each device
          </CardDescription>
        </CardHeader>
        <CardContent>
          {preferences.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <BellOff className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>No devices registered yet</p>
              <p className="text-sm">Enable notifications to register your device</p>
            </div>
          ) : (
            <div className="space-y-4">
              {preferences.map((pref) => (
                <motion.div
                  key={pref.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-muted">
                      {getPlatformIcon(pref.platform)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium capitalize">{pref.platform}</p>
                        <Badge variant={pref.is_enabled ? 'default' : 'secondary'}>
                          {pref.is_enabled ? 'Active' : 'Disabled'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Device ID: {pref.device_id.slice(0, 8)}...
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Last seen: {pref.last_seen_at 
                          ? new Date(pref.last_seen_at).toLocaleString()
                          : 'Never'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={pref.is_enabled}
                      onCheckedChange={(checked) =>
                        toggleNotifications(pref.device_id, pref.platform, checked)
                      }
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeDevice(pref.device_id, pref.platform)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
          <CardDescription>
            Choose which types of notifications you want to receive
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {['all', 'new_review', 'order_update', 'system_alert', 'promotion'].map((type) => (
            <div key={type} className="flex items-center justify-between">
              <div>
                <p className="font-medium capitalize">{type.replace('_', ' ')}</p>
                <p className="text-sm text-muted-foreground">
                  {type === 'all' && 'Receive all notifications'}
                  {type === 'new_review' && 'When someone leaves a review'}
                  {type === 'order_update' && 'Order status updates'}
                  {type === 'system_alert' && 'Important system alerts'}
                  {type === 'promotion' && 'Promotional offers and updates'}
                </p>
              </div>
              <Switch defaultChecked={type === 'all'} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/\-/g, '+')
    .replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}