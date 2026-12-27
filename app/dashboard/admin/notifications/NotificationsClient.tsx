"use client";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import { Bell, Check, Trash2, Info, AlertCircle, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export function NotificationsClient() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const result = await adminApi.getNotifications();
      
      if (result.success) {
        setNotifications(result.data || []);
      }
    } catch (error: any) {
      console.error("Error:", error);
      toast.error("Failed to load notifications", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      setActionLoading(id);
      const result = await adminApi.markAsRead(id);
      
      if (result.success) {
        toast.success("Marked as read");
        await fetchNotifications();
      }
    } catch (error: any) {
      toast.error("Failed to mark as read", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this notification?")) return;

    try {
      setActionLoading(id);
      const result = await adminApi.deleteNotification(id);
      
      if (result.success) {
        toast.success("Notification deleted");
        await fetchNotifications();
      }
    } catch (error: any) {
      toast.error("Failed to delete", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircle size={20} className="text-green-500" />;
      case "warning": return <AlertCircle size={20} className="text-amber-500" />;
      default: return <Info size={20} className="text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 blur-lg opacity-50" />
            <Bell className="relative text-blue-500" size={32} />
          </div>
          Notifications
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Manage all notifications
        </p>
      </div>

      <GlassCard>
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500">Loading notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No notifications</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`p-4 rounded-2xl border transition-all ${
                  notif.is_read
                    ? "bg-white/30 dark:bg-white/5 border-slate-200/50 dark:border-white/10"
                    : "bg-blue-50/50 dark:bg-blue-500/5 border-blue-200 dark:border-blue-500/20"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">{getIcon(notif.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{notif.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{notif.message}</p>
                    <p className="text-xs text-slate-500 mt-2">
                      {new Date(notif.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!notif.is_read && (
                      <button
                        onClick={() => handleMarkAsRead(notif.id)}
                        disabled={actionLoading === notif.id}
                        className="p-2 rounded-lg hover:bg-green-500/10 transition-colors disabled:opacity-50"
                      >
                        <Check size={16} className="text-green-500" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notif.id)}
                      disabled={actionLoading === notif.id}
                      className="p-2 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
                    >
                      <Trash2 size={16} className="text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
