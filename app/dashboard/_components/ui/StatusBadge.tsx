import { cn } from "@/lib/utils";

type StatusType = "success" | "warning" | "error" | "info" | "neutral" | "pending";

interface StatusBadgeProps {
  status: StatusType;
  label: string;
  size?: "sm" | "md";
  pulse?: boolean;
  className?: string;
}

const statusStyles: Record<StatusType, string> = {
  success: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  error: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  info: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  neutral: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
  pending: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
};

export function StatusBadge({ status, label, size = "sm", pulse, className }: StatusBadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full border font-semibold capitalize",
      statusStyles[status],
      size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
      className
    )}>
      {pulse && (
        <span className="relative flex h-1.5 w-1.5">
          <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", statusStyles[status].split(" ")[0].replace("/10", ""))} />
          <span className={cn("relative inline-flex rounded-full h-1.5 w-1.5", statusStyles[status].split(" ")[0].replace("/10", ""))} />
        </span>
      )}
      {label}
    </span>
  );
}
