// components/admin-badge.tsx
import { Badge } from "@/components/ui/badge";

export function AdminBadge() {
  return (
    <Badge
      variant="secondary"
      className="ml-2 bg-blue-500/20 text-blue-400 border-blue-500/30 
                 px-2 py-0.5 text-xs font-medium 
                 animate-fade-in
                 hover:bg-blue-500/30 transition-colors"
    >
      Admin
    </Badge>
  );
}