"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Bell, Smartphone, Globe, ShieldAlert, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { updateNotifications } from "@/lib/api/settings";
import AccountLayout from "@/components/account/AccountLayout";

export default function NotificationsClient() {
  const [loading, setLoading] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await updateNotifications({
        email_notifications: emailNotifications,
        sms_notifications: smsNotifications,
        push_notifications: pushNotifications,
        marketing_emails: marketingEmails,
        security_alerts: securityAlerts,
      });
      toast.success("Notification preferences updated");
    } catch (error) {
      toast.error("Failed to update notifications");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AccountLayout title="Notifications" description="Choose how you want to be notified">
      <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
        <CardContent className="p-6">
          <div className="divide-y divide-zinc-800/60">
            {[
              { label: "Email Notifications", desc: "Updates and activity via email", value: emailNotifications, setter: setEmailNotifications, icon: Bell },
              { label: "SMS Notifications", desc: "Critical alerts via SMS", value: smsNotifications, setter: setSmsNotifications, icon: Smartphone },
              { label: "Push Notifications", desc: "Browser push notifications", value: pushNotifications, setter: setPushNotifications, icon: Globe },
              { label: "Security Alerts", desc: "Login attempts and suspicious activity", value: securityAlerts, setter: setSecurityAlerts, icon: ShieldAlert },
              { label: "Marketing Emails", desc: "Product news and promotions", value: marketingEmails, setter: setMarketingEmails, icon: FileText },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-zinc-800/50">
                      <Icon className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-zinc-200">{item.label}</p>
                      <p className="text-xs text-zinc-500">{item.desc}</p>
                    </div>
                  </div>
                  <Switch checked={item.value} onCheckedChange={item.setter} />
                </div>
              );
            })}
          </div>
          <Button onClick={handleUpdate} disabled={loading} className="mt-6 bg-[#00d4aa] hover:bg-[#00b894] text-white">
            {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Save Preferences
          </Button>
        </CardContent>
      </Card>
    </AccountLayout>
  );
}
