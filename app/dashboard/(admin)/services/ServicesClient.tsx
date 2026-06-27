"use client";
import { useEffect, useState, useCallback } from "react";
import { adminApi } from "@/lib/api/admin";
import { GlassCard } from "../../_components/cards/GlassCard";
import {
  Wrench, Search, Trash2, User, Phone, Laptop,
  Smartphone, CheckCircle2, Clock, XCircle, AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Service {
  id: string;
  customer_name: string;
  customer_phone: string;
  device_type: string;
  device_brand: string;
  issue_description: string;
  status: string;
  tracking_number: string;
  created_at: string;
  technician?: { name: string | null } | null;
}

export function ServicesClient() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchServices = useCallback(async () => {
    try {
      setLoading(true);
      const result = await adminApi.getServices({
        status: filter !== "all" ? filter : undefined,
      });

      if (result.success) {
        setServices(result.data || []);
      }
    } catch (error: any) {
      console.error("Error fetching services:", error);
      toast.error("Failed to load services", { description: error.message });
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const handleStatusUpdate = useCallback(async (serviceId: string, newStatus: string) => {
    const note = prompt("Enter tracking note (required):");
    if (!note || note.trim().length < 3) {
      toast.error("Note minimal 3 karakter");
      return;
    }

    try {
      setActionLoading(serviceId);
      const result = await adminApi.updateServiceStatus(serviceId, newStatus, note);
      
      if (result.success) {
        toast.success("Status updated");
        await fetchServices();
      }
    } catch (error: any) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchServices]);

  const handleDelete = useCallback(async (serviceId: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    
    try {
      setActionLoading(serviceId);
      const result = await adminApi.deleteService(serviceId);
      
      if (result.success) {
        toast.success("Service deleted");
        await fetchServices();
      }
    } catch (error: any) {
      console.error("Error deleting service:", error);
      toast.error("Failed to delete service", { description: error.message });
    } finally {
      setActionLoading(null);
    }
  }, [fetchServices]);

  const filteredServices = services.filter(s => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.customer_name?.toLowerCase().includes(q) ||
      s.customer_phone?.toLowerCase().includes(q) ||
      s.device_brand?.toLowerCase().includes(q) ||
      s.tracking_number?.toLowerCase().includes(q)
    );
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400";
      case "in_progress": return "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400";
      case "pending": return "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400";
      default: return "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-400";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle2 size={12} />;
      case "in_progress": return <Clock size={12} />;
      case "pending": return <AlertCircle size={12} />;
      default: return <XCircle size={12} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-green-500 to-teal-600 shadow-lg shadow-green-500/25">
              <Wrench className="text-white" size={24} />
            </div>
            Services
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage service bookings
          </p>
        </div>
      </div>

      <GlassCard>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:border-blue-400/50 focus:outline-none focus:ring-2 focus:ring-blue-400/20 transition-all text-sm"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {["all", "pending", "in_progress", "completed", "cancelled"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize",
                  filter === f
                    ? "bg-blue-500 text-white shadow-lg"
                    : "bg-white/50 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-white/70"
                )}
              >
                {f.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4" />
            <p className="text-sm text-slate-500">Loading services...</p>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="text-center py-12">
            <Wrench size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-sm text-slate-500">No services found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 transition-all hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white">
                      {service.device_type === "smartphone" ? <Smartphone size={20} /> : <Laptop size={20} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-900 dark:text-white">{service.customer_name}</p>
                        <span className={cn(
                          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold capitalize",
                          getStatusColor(service.status)
                        )}>
                          {getStatusIcon(service.status)}
                          {service.status.replace("_", " ")}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Phone size={10} /> {service.customer_phone}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-slate-500">#{service.tracking_number}</p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  <strong>{service.device_brand}</strong> — {service.issue_description}
                </p>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-500">
                    {new Date(service.created_at).toLocaleString()} · Technician: {service.technician?.name || "Unassigned"}
                  </p>
                  <div className="flex gap-2">
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          handleStatusUpdate(service.id, e.target.value);
                          e.target.value = "";
                        }
                      }}
                      disabled={actionLoading === service.id}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-400/20 disabled:opacity-50"
                    >
                      <option value="">Update Status</option>
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <button
                      onClick={() => handleDelete(service.id)}
                      disabled={actionLoading === service.id}
                      className="p-2 rounded-lg hover:bg-red-500/10 transition-colors disabled:opacity-50"
                      title="Delete"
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
