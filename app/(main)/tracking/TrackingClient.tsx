"use client";

import { useEffect, useState, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import { 
  Search, Package, CheckCircle2, Clock, AlertCircle, XCircle,
  Phone, User, Smartphone, Laptop, Cpu, MapPin, Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";

export function TrackingClient() {
  const supabase = useMemo(() => createClient(), []);
  const [searchQuery, setSearchQuery] = useState("");
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const searchServices = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      setLoading(true);
      setHasSearched(true);
      
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .or(`customer_phone.eq.${searchQuery},id.eq.${searchQuery}`)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error("Error searching services:", error);
    } finally {
      setLoading(false);
    }
  };

  // Real-time subscription
  useEffect(() => {
    if (!hasSearched) return;

    const channel = supabase
      .channel('tracking-changes')
      .on('postgres_changes', 
        { event: 'UPDATE', schema: 'public', table: 'services' }, 
        () => {
          searchServices();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, hasSearched, searchQuery]);

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "pending":
        return { icon: Clock, color: "amber", label: "Pending", description: "Your service request has been received" };
      case "in-progress":
        return { icon: AlertCircle, color: "blue", label: "In Progress", description: "Our technician is working on your device" };
      case "completed":
        return { icon: CheckCircle2, color: "green", label: "Completed", description: "Your device is ready for pickup" };
      case "cancelled":
        return { icon: XCircle, color: "red", label: "Cancelled", description: "This service has been cancelled" };
      default:
        return { icon: Clock, color: "slate", label: status, description: "" };
    }
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case "smartphone": return Smartphone;
      case "laptop": return Laptop;
      case "pc": return Cpu;
      default: return Package;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Track Your Service
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Enter your phone number or service ID to check status
          </p>
        </div>

        {/* Search Box */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 mb-8 border border-slate-200 dark:border-slate-700">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && searchServices()}
                placeholder="Phone number or Service ID..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={searchServices}
              disabled={loading || !searchQuery.trim()}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
            >
              {loading ? "Searching..." : "Track"}
            </button>
          </div>
        </div>

        {/* Results */}
        {hasSearched && (
          <div className="space-y-4">
            {services.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-12 text-center border border-slate-200 dark:border-slate-700">
                <Package size={64} className="mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  No Services Found
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Please check your phone number or service ID and try again
                </p>
              </div>
            ) : (
              services.map((service) => {
                const statusInfo = getStatusInfo(service.status);
                const StatusIcon = statusInfo.icon;
                const DeviceIcon = getDeviceIcon(service.device_type);

                return (
                  <div 
                    key={service.id}
                    className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-500"
                  >
                    {/* Status Header */}
                    <div className={cn(
                      "p-6 border-b",
                      statusInfo.color === "amber" && "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20",
                      statusInfo.color === "blue" && "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20",
                      statusInfo.color === "green" && "bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20",
                      statusInfo.color === "red" && "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20"
                    )}>
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "p-3 rounded-xl",
                          statusInfo.color === "amber" && "bg-amber-100 dark:bg-amber-500/20",
                          statusInfo.color === "blue" && "bg-blue-100 dark:bg-blue-500/20",
                          statusInfo.color === "green" && "bg-green-100 dark:bg-green-500/20",
                          statusInfo.color === "red" && "bg-red-100 dark:bg-red-500/20"
                        )}>
                          <StatusIcon 
                            size={32} 
                            className={cn(
                              statusInfo.color === "amber" && "text-amber-600 dark:text-amber-400",
                              statusInfo.color === "blue" && "text-blue-600 dark:text-blue-400",
                              statusInfo.color === "green" && "text-green-600 dark:text-green-400",
                              statusInfo.color === "red" && "text-red-600 dark:text-red-400"
                            )}
                          />
                        </div>
                        <div>
                          <h3 className={cn(
                            "text-xl font-bold",
                            statusInfo.color === "amber" && "text-amber-900 dark:text-amber-300",
                            statusInfo.color === "blue" && "text-blue-900 dark:text-blue-300",
                            statusInfo.color === "green" && "text-green-900 dark:text-green-300",
                            statusInfo.color === "red" && "text-red-900 dark:text-red-300"
                          )}>
                            {statusInfo.label}
                          </h3>
                          <p className={cn(
                            "text-sm",
                            statusInfo.color === "amber" && "text-amber-700 dark:text-amber-400/80",
                            statusInfo.color === "blue" && "text-blue-700 dark:text-blue-400/80",
                            statusInfo.color === "green" && "text-green-700 dark:text-green-400/80",
                            statusInfo.color === "red" && "text-red-700 dark:text-red-400/80"
                          )}>
                            {statusInfo.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Service Details */}
                    <div className="p-6 space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <User size={20} className="text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Customer</p>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">{service.customer_name}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Phone size={20} className="text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">{service.customer_phone}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <DeviceIcon size={20} className="text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Device</p>
                            <p className="text-sm font-medium text-slate-900 dark:text-white capitalize">{service.device_type}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">{service.device_model}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Calendar size={20} className="text-slate-400 mt-0.5" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Created</p>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">
                              {new Date(service.created_at).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric"
                              })}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Issue Description</p>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{service.issue_description}</p>
                      </div>

                      {service.estimated_cost && (
                        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Estimated Cost</p>
                          <p className="text-lg font-bold text-slate-900 dark:text-white">
                            Rp {parseInt(service.estimated_cost).toLocaleString("id-ID")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}