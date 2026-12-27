"use client";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import { Tag, Plus, Trash2, Calendar } from "lucide-react";
import { toast } from "sonner";

interface Promo {
  id: string;
  code: string;
  description: string;
  discount_percent: number;
  is_active: boolean;
  valid_until: string;
  created_at: string;
}

export function PromosClient() {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchPromos = async () => {
    try {
      setLoading(true);
      const result = await adminApi.getPromos();
      
      if (result.success) {
        setPromos(result.data || []);
      }
    } catch (error: any) {
      console.error("Error:", error);
      toast.error("Failed to load promos", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromos();
  }, []);

  const handleCreate = async () => {
    const code = prompt("Promo code (e.g. DISKON20):");
    if (!code) return;
    
    const description = prompt("Description:");
    if (!description) return;
    
    const discount = parseInt(prompt("Discount percent (e.g. 20):") || "0");
    if (discount <= 0 || discount > 100) {
      toast.error("Discount must be 1-100");
      return;
    }

    try {
      setActionLoading("create");
      const result = await adminApi.createPromo({
        code: code.toUpperCase(),
        description,
        discount_percent: discount,
        is_active: true,
        valid_until: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
      
      if (result.success) {
        toast.success("Promo created");
        await fetchPromos();
      }
    } catch (error: any) {
      toast.error("Failed to create", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this promo?")) return;

    try {
      setActionLoading(id);
      const result = await adminApi.deletePromo(id);
      
      if (result.success) {
        toast.success("Promo deleted");
        await fetchPromos();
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
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-500 blur-lg opacity-50" />
              <Tag className="relative text-pink-500" size={32} />
            </div>
            Promos
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage discount codes
          </p>
        </div>
        <button
          onClick={handleCreate}
          disabled={actionLoading === "create"}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          <Plus size={18} />
          <span>New Promo</span>
        </button>
      </div>

      <GlassCard>
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500">Loading promos...</p>
          </div>
        ) : promos.length === 0 ? (
          <div className="text-center py-12">
            <Tag size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No promos yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {promos.map((promo) => (
              <div
                key={promo.id}
                className="p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <code className="px-3 py-1 rounded-lg bg-pink-500/10 text-pink-600 dark:text-pink-400 font-mono font-bold text-sm">
                        {promo.code}
                      </code>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                        promo.is_active ? "bg-green-500/10 text-green-600" : "bg-slate-500/10 text-slate-600"
                      }`}>
                        {promo.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{promo.description}</p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="font-bold text-pink-600 dark:text-pink-400 text-sm">
                        {promo.discount_percent}% OFF
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        Valid until {new Date(promo.valid_until).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(promo.id)}
                    disabled={actionLoading === promo.id}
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
