"use client";

import type React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, CheckCircle2, Clock, Wrench, AlertCircle, MessageCircle } from "lucide-react";

export default function TrackingPage() {
    const [trackingId, setTrackingId] = useState("");
    const [trackingData, setTrackingData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        setTrackingData(null);

        try {
            if (!trackingId || trackingId.length < 6) {
                throw new Error("Invalid tracking ID. Must be at least 6 characters.");
            }

            const response = await fetch(`/api/services?id=${encodeURIComponent(trackingId)}`);
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Service record not found");
            }

            const service = result.service;
            const logs = result.logs || [];
            const latestLog = logs[0];

            setTrackingData({
                id: service.tracking_number || service.id,
                status: latestLog ? latestLog.title : "Unknown",
                rawStatus: latestLog ? latestLog.status : "received",
                device: service.device_brand || service.device_type,
                issue: service.issue_description,
                name: service.customer_name,
                contact: service.customer_phone,
                createdAt: service.created_at,
                logs: logs,
            });
        } catch (err: any) {
            setError(err.message || "Failed to track your service. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "received": return "bg-indigo-500/10 text-indigo-400 border-indigo-500/30";
            case "checking": return "bg-purple-500/10 text-purple-400 border-purple-500/30";
            case "repair": return "bg-blue-500/10 text-blue-400 border-blue-500/30";
            case "done": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
            default: return "bg-slate-500/10 text-slate-400 border-slate-500/30";
        }
    };

    return (
        <main className="container mx-auto max-w-4xl px-4 py-12 md:py-16">
            <motion.header
                className="text-center mb-12"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
            >
                <h1 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                    Track Your Service Status
                </h1>
                <p className="text-muted-foreground text-lg">
                    Enter the Tracking ID (e.g. RIZ123456789) to view real-time repair timeline.
                </p>
            </motion.header>

            <motion.form
                onSubmit={handleTrack}
                className="glass border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl mb-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.15 }}
            >
                <div className="mb-6">
                    <label htmlFor="trackingId" className="block mb-2 font-semibold text-foreground">
                        Tracking ID:
                    </label>
                    <input
                        type="text"
                        id="trackingId"
                        value={trackingId}
                        onChange={(e) => setTrackingId(e.target.value)}
                        placeholder="Example: RIZ123456789"
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/30 transition-all duration-150 text-foreground placeholder:text-muted-foreground outline-none"
                        required
                    />
                </div>

                <AnimatePresence mode="wait">
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-6 flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                            <span className="text-sm font-medium">{error}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold transition-all duration-150 shadow-lg shadow-indigo-500/30 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Tracking...</span>
                        </>
                    ) : (
                        <>
                            <Search className="w-5 h-5" />
                            <span>Track Now</span>
                        </>
                    )}
                </button>
            </motion.form>

            <AnimatePresence mode="wait">
                {trackingData && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="glass border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl"
                    >
                        <div className="border-b border-white/10 pb-5 mb-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`p-2 rounded-lg border ${getStatusColor(trackingData.rawStatus)}`}>
                                    <Package className="w-5 h-5" />
                                </div>
                                <div>
                                    <h2 className="text-xl md:text-2xl font-bold text-foreground">
                                        Status: <span className={`font-bold ${getStatusColor(trackingData.rawStatus).split(' ')[1]}`}>{trackingData.status}</span>
                                    </h2>
                                    <p className="text-sm text-muted-foreground font-mono">ID: {trackingData.id}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-indigo-400" />
                                Tracking History
                            </h3>
                            
                            {trackingData.logs.length === 0 ? (
                                <p className="text-muted-foreground text-sm">Belum ada riwayat tracking.</p>
                            ) : (
                                <div className="relative pl-8 space-y-6">
                                    {trackingData.logs.map((log: any, index: number) => (
                                        <div key={log.id} className="relative">
                                            {/* Vertical Line */}
                                            {index !== trackingData.logs.length - 1 && (
                                                <span className="absolute top-8 left-0 -ml-px h-full w-0.5 bg-gray-200 dark:bg-gray-700" />
                                            )}
                                            
                                            <span className={`absolute top-1 left-0 -ml-3 h-6 w-6 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center shadow-md ${index === 0 ? 'bg-gradient-to-r from-indigo-500 to-purple-600' : 'bg-gray-400'}`}>
                                                {index === 0 ? (
                                                    <Wrench className="h-3 w-3 text-white" />
                                                ) : (
                                                    <CheckCircle2 className="h-3 w-3 text-white" />
                                                )}
                                            </span>
                                            
                                            <div className={`p-4 rounded-xl border ${index === 0 ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-white/5 border-white/10'}`}>
                                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                                                    <h4 className={`font-semibold ${index === 0 ? 'text-indigo-400' : 'text-foreground'}`}>
                                                        {log.title}
                                                    </h4>
                                                    <span className="text-xs text-muted-foreground">
                                                        {new Date(log.created_at).toLocaleString("en-US", {
                                                            day: "numeric", month: "short", year: "numeric",
                                                            hour: "2-digit", minute: "2-digit",
                                                        })}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-muted-foreground">{log.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="space-y-3 mb-8">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                                <strong className="text-foreground min-w-[100px]">Name:</strong>
                                <span className="text-muted-foreground">{trackingData.name}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                                <strong className="text-foreground min-w-[100px]">Device:</strong>
                                <span className="text-muted-foreground">{trackingData.device}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                                <strong className="text-foreground min-w-[100px]">Issue:</strong>
                                <span className="text-muted-foreground">{trackingData.issue}</span>
                            </div>
                        </div>

                        <div className="glass border border-white/10 rounded-xl p-6 text-center">
                            <p className="text-foreground mb-3 font-medium">Questions about your service?</p>
                            <a
                                href="https://wa.me/6282257660240"
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-150 shadow-lg shadow-emerald-500/30 hover:scale-[1.02]"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Chat Technician on WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}