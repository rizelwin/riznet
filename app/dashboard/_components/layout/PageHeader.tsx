// app/dashboard/_components/layout/PageHeader.tsx
"use client";

import { ReactNode, useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  HelpCircle,
  Clock,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Loader2,
  Crown,
  Shield,
  Info,
  TrendingUp,
  TrendingDown,
  Minus,
  ExternalLink,
  Copy,
  Share2,
  Bookmark,
  Star,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";


export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "new"
  | "outline"
  | "secondary"
  | "beta"
  | "destructive"
  | "deprecated"
  | "pro"
  | "enterprise"
  | "admin"
  | "super_admin"
  | "live"
  | "offline"
  | "processing";

export type StatusType = "online" | "offline" | "processing" | "error" | "idle";

export interface BadgeConfig {
  label: string;
  variant: BadgeVariant;
  icon?: LucideIcon;
  animated?: boolean;
}

export interface ActionItem {
  label: string;
  icon?: LucideIcon;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "primary" | "destructive" | "outline";
  disabled?: boolean;
  badge?: string;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  className?: string;
  badge?: string;
  badgeVariant?: BadgeVariant;
  badges?: BadgeConfig[];
  isNew?: boolean;
  isBeta?: boolean;
  isPro?: boolean;
  isEnterprise?: boolean;
  subtitle?: string;
  status?: StatusType;
  statusLabel?: string;
  lastUpdated?: string | Date;
  helpText?: string;
  helpLink?: string;
  showCopyLink?: boolean;
  showShareButton?: boolean;
  showBookmarkButton?: boolean;
  trend?: {
    value: number;
    label?: string;
    isPositive?: boolean;
  };
  loading?: boolean;
  metadata?: Array<{
    label: string;
    value: string | number;
    icon?: LucideIcon;
  }>;
}


const BADGE_STYLES: Record<BadgeVariant, string> = {
  default: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  success: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  warning: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
  error: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  info: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  new: "bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30",
  beta: "bg-gradient-to-r from-orange-500/20 to-red-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30",
  deprecated: "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20 line-through",
  pro: "bg-gradient-to-r from-[#00d4aa]/20 to-[#00b894]/20 text-[#00b894] dark:text-[#00d4aa] border-[#00d4aa]/30",
  enterprise: "bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/30",
  admin: "bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-600 dark:text-red-400 border-red-500/30",
  super_admin: "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
  live: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  offline: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  processing: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  outline: "bg-transparent text-zinc-300 dark:text-zinc-400 border-zinc-700/50 hover:bg-zinc-800/50",
  secondary: "bg-zinc-800/50 text-zinc-300 dark:text-zinc-400 border-zinc-700/30",
  destructive: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
};
const STATUS_CONFIG: Record<StatusType, { icon: LucideIcon; color: string; label: string }> = {
  online: { icon: CheckCircle2, color: "text-green-500", label: "Online" },
  offline: { icon: XCircle, color: "text-slate-400", label: "Offline" },
  processing: { icon: Loader2, color: "text-blue-500", label: "Processing" },
  error: { icon: AlertCircle, color: "text-red-500", label: "Error" },
  idle: { icon: Minus, color: "text-slate-400", label: "Idle" },
};


function formatTimeAgo(date: string | Date): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Baru saja";
  if (diffMins < 60) return `${diffMins} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;

  return dateObj.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}


function Badge({
  label,
  variant,
  icon: Icon,
  animated = false,
}: {
  label: string;
  variant: BadgeVariant;
  icon?: LucideIcon;
  animated?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full border",
        BADGE_STYLES[variant],
        animated && "animate-pulse"
      )}
    >
      {Icon && <Icon className="w-3 h-3" />}
      {label}
    </span>
  );
}

function StatusIndicator({
  status,
  label,
}: {
  status: StatusType;
  label?: string;
}) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  const displayLabel = label || config.label;

  return (
    <div className="flex items-center gap-1.5">
      <Icon
        className={cn(
          "w-4 h-4",
          config.color,
          status === "processing" && "animate-spin"
        )}
      />
      <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
        {displayLabel}
      </span>
    </div>
  );
}

function TrendIndicator({
  value,
  label,
  isPositive,
}: {
  value: number;
  label?: string;
  isPositive?: boolean;
}) {
  const isUp = isPositive !== undefined ? isPositive : value > 0;
  const Icon = isUp ? TrendingUp : TrendingDown;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold",
        isUp
          ? "bg-green-500/10 text-green-600 dark:text-green-400"
          : "bg-red-500/10 text-red-600 dark:text-red-400"
      )}
    >
      <Icon className="w-3 h-3" />
      <span>
        {Math.abs(value)}%{label && ` ${label}`}
      </span>
    </div>
  );
}

function HelpTooltip({ text, link }: { text: string; link?: string }) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={() => setShowTooltip(!showTooltip)}
        className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        aria-label="Help"
      >
        <HelpCircle className="w-4 h-4 text-slate-400 hover:text-[#00d4aa] transition-colors" />
      </button>

      {showTooltip && (
        <div className="absolute left-0 top-full mt-2 w-64 p-3 bg-slate-900 dark:bg-slate-800 text-white text-xs rounded-lg shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <p className="mb-2">{text}</p>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#00d4aa] hover:text-[#00b894] font-medium"
            >
              Learn more
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <div className="absolute -top-1 left-4 w-2 h-2 bg-slate-900 dark:bg-slate-800 rotate-45" />
        </div>
      )}
    </div>
  );
}


export function PageHeader({
  title,
  description,
  icon,
  actions,
  className,
  badge,
  badgeVariant = "default",
  badges = [],
  isNew = false,
  isBeta = false,
  isPro = false,
  isEnterprise = false,
  subtitle,
  status,
  statusLabel,
  lastUpdated,
  helpText,
  helpLink,
  showCopyLink = false,
  showShareButton = false,
  showBookmarkButton = false,
  trend,
  loading = false,
  metadata = [],
}: PageHeaderProps) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Link disalin", {
        description: "URL halaman telah disalin ke clipboard",
        duration: 2000,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Gagal menyalin link");
    }
  }, []);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: description || title,
          url: window.location.href,
        });
      } catch (error) {
      }
    } else {
      handleCopyLink();
    }
  }, [title, description, handleCopyLink]);

  const handleBookmark = useCallback(() => {
    setBookmarked(!bookmarked);
    toast.success(bookmarked ? "Bookmark dihapus" : "Halaman di-bookmark", {
      duration: 2000,
    });
  }, [bookmarked]);

  const allBadges: BadgeConfig[] = [
    ...badges,
    ...(isNew ? [{ label: "NEW", variant: "new" as BadgeVariant, icon: Sparkles, animated: true }] : []),
    ...(isBeta ? [{ label: "BETA", variant: "beta" as BadgeVariant, icon: Zap }] : []),
    ...(isPro ? [{ label: "PRO", variant: "pro" as BadgeVariant, icon: Star }] : []),
    ...(isEnterprise ? [{ label: "ENTERPRISE", variant: "enterprise" as BadgeVariant, icon: Crown }] : []),
    ...(badge ? [{ label: badge, variant: badgeVariant }] : []),
  ];

  if (loading && !mounted) {
    return (
      <div className={cn("flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 animate-pulse", className)}>
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-2">
            <div className="h-8 w-64 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-4 w-96 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        </div>
        <div className="h-10 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    );
  }

  if (!mounted) return null;

  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6", className)}>
      <div className="flex items-start gap-4 flex-1 min-w-0">
        {/* Icon */}
        {icon && (
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa] to-[#00b894] blur-lg opacity-30" />
            <div className="relative p-3 rounded-xl bg-gradient-to-br from-[#00d4aa]/20 to-[#00b894]/20 border border-[#00d4aa]/30 shadow-lg">
              {icon}
            </div>
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Title Row */}
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent truncate">
              {title}
            </h1>

            {allBadges.map((badgeConfig, idx) => (
              <Badge
                key={idx}
                label={badgeConfig.label}
                variant={badgeConfig.variant}
                icon={badgeConfig.icon}
                animated={badgeConfig.animated}
              />
            ))}

            {status && <StatusIndicator status={status} label={statusLabel} />}

            {trend && (
              <TrendIndicator
                value={trend.value}
                label={trend.label}
                isPositive={trend.isPositive}
              />
            )}

            {helpText && <HelpTooltip text={helpText} link={helpLink} />}
          </div>

          {subtitle && (
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mt-1">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {description}
            </p>
          )}

          {metadata.length > 0 && (
            <div className="flex items-center gap-4 mt-2 flex-wrap">
              {metadata.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    <span className="font-medium">{item.label}:</span>
                    <span className="text-slate-700 dark:text-slate-300">{item.value}</span>
                  </div>
                );
              })}
            </div>
          )}

          {lastUpdated && (
            <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" />
              <span>
                Terakhir diperbarui: {formatTimeAgo(lastUpdated)}
              </span>
            </div>
          )}
        </div>
      </div>

      {(actions || showCopyLink || showShareButton || showBookmarkButton) && (
        <div className="flex items-center gap-2 flex-shrink-0">
          {showCopyLink && (
            <button
              onClick={handleCopyLink}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
              aria-label="Copy page link"
              title="Copy page link"
            >
              {copied ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-[#00d4aa] transition-colors" />
              )}
            </button>
          )}

          {showShareButton && (
            <button
              onClick={handleShare}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
              aria-label="Share page"
              title="Share page"
            >
              <Share2 className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-[#00d4aa] transition-colors" />
            </button>
          )}

          {showBookmarkButton && (
            <button
              onClick={handleBookmark}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark page"}
              title={bookmarked ? "Remove bookmark" : "Bookmark page"}
            >
              <Bookmark
                className={cn(
                  "w-5 h-5 transition-colors",
                  bookmarked
                    ? "text-[#00d4aa] fill-[#00d4aa]"
                    : "text-slate-500 dark:text-slate-400 group-hover:text-[#00d4aa]"
                )}
              />
            </button>
          )}
          {actions}
        </div>
      )}
    </div>
  );
}