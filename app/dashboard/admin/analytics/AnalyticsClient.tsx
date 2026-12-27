"use client";

import { useEffect, useState, useCallback } from "react";
import { adminApi } from "@/lib/api/admin";
import { toast } from "sonner";
import { 
  BarChart3, Users, Star, MessageSquare, Wrench, Eye, 
  Download, RefreshCw, ArrowUpRight, ArrowDownRight, Smartphone, 
  Monitor, Tablet, TrendingUp, MousePointer, Target, Search
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalyticsData {
  totalUsers: number;
  totalReviews: number;
  totalComments: number;
  activeServices: number;
  totalClicks: number;
  totalImpressions: number;
  avgCTR: number;
  avgPosition: number;
  clicksGrowth: number;
  impressionsGrowth: number;
  ctrGrowth: number;
  positionGrowth: number;
  userGrowth: number;
  reviewGrowth: number;
  commentGrowth: number;
  serviceGrowth: number;
  performanceData: PerformancePoint[];
  deviceData: DeviceData[];
  trafficSources: TrafficSource[];
  topPages: TopPage[];
  topQueries: TopQuery[];
}

interface PerformancePoint {
  date: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

interface DeviceData {
  label: string;
  clicks: number;
  impressions: number;
  icon: any;
  color: string;
}

interface TrafficSource {
  source: string;
  visitors: number;
  percentage: number;
  color: string;
}

interface TopPage {
  path: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

interface TopQuery {
  query: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

type TimeRange = "7d" | "30d" | "90d";

function formatNumber(num: number): string {
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
  return num.toString();
}

export function AnalyticsClient() {
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<TimeRange>("7d");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      
      const result = await adminApi.getAnalytics(timeRange);

      if (result.success) {
        setData(result.data);
        setLastUpdated(new Date());
      } else {
        throw new Error(result.error || "Failed to fetch analytics");
      }
    } catch (error: any) {
      console.error("Error fetching analytics:", error);
      toast.error("Failed to load analytics", { description: error.message });
    } finally {
      setLoading(false);
    }
  }, [timeRange]);

  useEffect(() => {
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 60000);
    return () => clearInterval(interval);
  }, [fetchAnalytics]);

  const handleExport = () => {
    if (!data) return;

    const csvContent = [
      ["Metric", "Value", "Growth"],
      ["Total Clicks", data.totalClicks, `${data.clicksGrowth > 0 ? "+" : ""}${data.clicksGrowth}%`],
      ["Total Impressions", data.totalImpressions, `${data.impressionsGrowth > 0 ? "+" : ""}${data.impressionsGrowth}%`],
      ["Average CTR", `${data.avgCTR.toFixed(2)}%`, `${data.ctrGrowth > 0 ? "+" : ""}${data.ctrGrowth}%`],
      ["Average Position", data.avgPosition.toFixed(1), `${data.positionGrowth > 0 ? "+" : ""}${data.positionGrowth}%`],
      ["Total Users", data.totalUsers, `${data.userGrowth > 0 ? "+" : ""}${data.userGrowth}%`],
      ["Total Reviews", data.totalReviews, `${data.reviewGrowth > 0 ? "+" : ""}${data.reviewGrowth}%`],
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `analytics-${timeRange}-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-32 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
        <div className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
              <BarChart3 className="text-white" size={24} />
            </div>
            Analytics
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Search performance and website insights
          </p>
        </div>

        <div className="flex items-center gap-3">
          {lastUpdated && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Live • {lastUpdated.toLocaleTimeString()}</span>
            </div>
          )}
          <button
            onClick={fetchAnalytics}
            disabled={loading}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all disabled:opacity-50"
          >
            <RefreshCw size={18} className={cn("text-slate-600 dark:text-slate-300", loading && "animate-spin")} />
          </button>
          <button
            onClick={handleExport}
            disabled={!data}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-50"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {(["7d", "30d", "90d"] as const).map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all",
              timeRange === range
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg"
                : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
            )}
          >
            {range === "7d" ? "Last 7 days" : range === "30d" ? "Last 30 days" : "Last 90 days"}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GSCMetricCard 
          icon={MousePointer} 
          label="Total Clicks" 
          value={data?.totalClicks || 0} 
          growth={data?.clicksGrowth || 0} 
          color="from-blue-500 to-cyan-500"
        />
        <GSCMetricCard 
          icon={Eye} 
          label="Total Impressions" 
          value={data?.totalImpressions || 0} 
          growth={data?.impressionsGrowth || 0} 
          color="from-purple-500 to-pink-500"
        />
        <GSCMetricCard 
          icon={Target} 
          label="Average CTR" 
          value={data?.avgCTR || 0} 
          growth={data?.ctrGrowth || 0} 
          color="from-green-500 to-emerald-500"
          isPercentage
        />
        <GSCMetricCard 
          icon={TrendingUp} 
          label="Average Position" 
          value={data?.avgPosition || 0} 
          growth={data?.positionGrowth || 0} 
          color="from-amber-500 to-orange-500"
          isPosition
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Users} label="Total Users" value={data?.totalUsers || 0} growth={data?.userGrowth || 0} color="from-blue-500 to-cyan-500" />
        <StatCard icon={Star} label="Total Reviews" value={data?.totalReviews || 0} growth={data?.reviewGrowth || 0} color="from-amber-500 to-orange-500" />
        <StatCard icon={MessageSquare} label="Comments" value={data?.totalComments || 0} growth={data?.commentGrowth || 0} color="from-purple-500 to-pink-500" />
        <StatCard icon={Wrench} label="Active Services" value={data?.activeServices || 0} growth={data?.serviceGrowth || 0} color="from-emerald-500 to-teal-500" />
      </div>

      <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Performance Over Time</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Clicks and impressions trend</p>
          </div>
        </div>
        <PerformanceChart data={data?.performanceData || []}/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Devices</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Performance by device type</p>
          </div>
          <DeviceChart data={data?.deviceData || []}/>
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Traffic Sources</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Where your visitors come from</p>
          </div>
          <TrafficSourcesChart data={data?.trafficSources || []}/>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Pages</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Most visited pages</p>
          </div>
          <TopPagesTable data={data?.topPages || []} />
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Top Queries</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Search queries leading to your site</p>
          </div>
          <TopQueriesTable data={data?.topQueries || []} />
        </div>
      </div>
    </div>
  );
}



interface GSCMetricCardProps {
  icon: any;
  label: string;
  value: number;
  growth: number;
  color: string;
  isPercentage?: boolean;
  isPosition?: boolean;
}

function GSCMetricCard({ icon: Icon, label, value, growth, color, isPercentage, isPosition }: GSCMetricCardProps) {
  const displayValue = isPercentage ? `${value.toFixed(2)}%` : isPosition ? value.toFixed(1) : formatNumber(value);
  
  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 dark:hover:border-blue-700 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2.5 rounded-xl bg-gradient-to-br shadow-lg", color)}>
          <Icon className="text-white" size={20} />
        </div>
        <div
          className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold",
            growth > 0
              ? "bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400"
              : "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400"
          )}
        >
          {growth > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {Math.abs(growth)}%
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-slate-900 dark:text-white font-mono">
          {displayValue}
        </p>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: any;
  label: string;
  value: number;
  growth: number;
  color: string;
}

function StatCard({ icon: Icon, label, value, growth, color }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-blue-300 dark:hover:border-blue-700 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2.5 rounded-xl bg-gradient-to-br shadow-lg", color)}>
          <Icon className="text-white" size={20} />
        </div>
        <div
          className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold",
            growth > 0
              ? "bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400"
              : "bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400"
          )}
        >
          {growth > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {Math.abs(growth)}%
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-slate-900 dark:text-white font-mono">
          {formatNumber(value)}
        </p>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

function PerformanceChart({ data }: { data: PerformancePoint[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center">
        <p className="text-sm text-slate-500">No performance data available</p>
      </div>
    );
  }

  const maxClicks = Math.max(...data.map((d) => d.clicks));
  const maxImpressions = Math.max(...data.map((d) => d.impressions));
  const maxValue = Math.max(maxClicks, maxImpressions);

  return (
    <div className="h-64 flex items-end gap-2">
      {data.map((point, index) => (
        <div key={index} className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex gap-1 items-end justify-center h-full">
            <div
              className="w-full max-w-[20px] bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg transition-all duration-500 hover:from-blue-600 hover:to-cyan-500"
              style={{ height: `${(point.clicks / maxValue) * 100}%` }}
              title={`Clicks: ${point.clicks}`}
            />
            <div
              className="w-full max-w-[20px] bg-gradient-to-t from-purple-500 to-pink-400 rounded-t-lg transition-all duration-500 hover:from-purple-600 hover:to-pink-500"
              style={{ height: `${(point.impressions / maxValue) * 100}%` }}
              title={`Impressions: ${point.impressions}`}
            />
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {new Date(point.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        </div>
      ))}
    </div>
  );
}

function DeviceChart({ data }: { data: DeviceData[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-slate-500">No device data</p>
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.clicks, 0);

  return (
    <div className="space-y-4">
      {data.map((device, index) => {
        const Icon = device.icon;
        const percentage = total > 0 ? Math.round((device.clicks / total) * 100) : 0;

        return (
          <div key={index} className="flex items-center gap-4">
            <div className={cn("p-2.5 rounded-xl bg-gradient-to-br", device.color)}>
              <Icon className="text-white" size={20} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{device.label}</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{percentage}%</p>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-500", device.color)}
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-slate-400">
                <span>{device.clicks.toLocaleString()} clicks</span>
                <span>{device.impressions.toLocaleString()} impressions</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TrafficSourcesChart({ data }: { data: TrafficSource[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-slate-500">No traffic data</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {data.map((source, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className={cn("w-3 h-3 rounded-full bg-gradient-to-br", source.color)} />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium text-slate-900 dark:text-white">{source.source}</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{source.percentage}%</p>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{source.visitors.toLocaleString()} visitors</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function TopPagesTable({ data }: { data: TopPage[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8">
        <BarChart3 size={48} className="mx-auto text-slate-400 mb-4" />
        <p className="text-sm text-slate-500">No page data available</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-700">
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Page</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Clicks</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Impressions</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">CTR</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Position</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {data.map((page, index) => (
            <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-3">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate max-w-xs">{page.path}</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{page.clicks.toLocaleString()}</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm text-slate-600 dark:text-slate-400">{page.impressions.toLocaleString()}</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{page.ctr.toFixed(2)}%</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{page.position.toFixed(1)}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function TopQueriesTable({ data }: { data: TopQuery[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8">
        <Search size={48} className="mx-auto text-slate-400 mb-4" />
        <p className="text-sm text-slate-500">No query data available</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-700">
            <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Query</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Clicks</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Impressions</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">CTR</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Position</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
          {data.map((query, index) => (
            <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <td className="px-4 py-3">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate max-w-xs">{query.query}</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{query.clicks.toLocaleString()}</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm text-slate-600 dark:text-slate-400">{query.impressions.toLocaleString()}</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{query.ctr.toFixed(2)}%</p>
              </td>
              <td className="px-4 py-3 text-right">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{query.position.toFixed(1)}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}