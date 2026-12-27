"use client";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import { Megaphone, Plus, Edit, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";

interface Announcement {
  id: string;
  title: string;
  content: string;
  is_active: boolean;
  created_at: string;
}

export function AnnouncementsClient() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const result = await adminApi.getAnnouncements();
      
      if (result.success) {
        setAnnouncements(result.data || []);
      }
    } catch (error: any) {
      console.error("Error:", error);
      toast.error("Failed to load announcements", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleCreate = async () => {
    const title = prompt("Announcement title:");
    if (!title) return;
    
    const content = prompt("Announcement content:");
    if (!content) return;

    try {
      setActionLoading("create");
      const result = await adminApi.createAnnouncement({ title, content, is_active: true });
      
      if (result.success) {
        toast.success("Announcement created");
        await fetchAnnouncements();
      }
    } catch (error: any) {
      toast.error("Failed to create", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this announcement?")) return;

    try {
      setActionLoading(id);
      const result = await adminApi.deleteAnnouncement(id);
      
      if (result.success) {
        toast.success("Announcement deleted");
        await fetchAnnouncements();
      }
    } catch (error: any) {
      toast.error("Failed to delete", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-pink-500 blur-lg opacity-50" />
              <Megaphone className="relative text-orange-500" size={32} />
            </div>
            Announcements
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage system announcements
          </p>
        </div>
        <button
          onClick={handleCreate}
          disabled={actionLoading === "create"}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          <Plus size={18} />
          <span>New</span>
        </button>
      </div>

      <GlassCard>
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500">Loading announcements...</p>
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-12">
            <Megaphone size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No announcements yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{a.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{a.content}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Calendar size={12} />
                      <span>{new Date(a.created_at).toLocaleString()}</span>
                      <span className={`px-2 py-0.5 rounded-full ${
                        a.is_active ? "bg-green-500/10 text-green-600" : "bg-slate-500/10 text-slate-600"
                      }`}>
                        {a.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(a.id)}
                    disabled={actionLoading === a.id}
                    className="p-2 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
                  >
                    <Trash2 size={16} className="text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
