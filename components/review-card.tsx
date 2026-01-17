// components/review-card.tsx
import { Star } from "lucide-react";
import { AdminBadge } from "./admin-badge";

interface ReviewCardProps {
  name: string;
  device: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
  isAdmin?: boolean;
}

export function ReviewCard({
  name,
  device,
  rating,
  comment,
  date,
  isVerified,
  isAdmin = false,
}: ReviewCardProps) {
  return (
    <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-medium">{name}</span>
            {isAdmin && <AdminBadge />}
          </div>
          <p className="text-sm text-muted-foreground">{device} • {date}</p>
        </div>
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < rating ? "currentColor" : "none"}
              className={i < rating ? "text-yellow-500" : "text-muted-foreground"}
            />
          ))}
        </div>
      </div>
      <p className="mt-2 text-foreground">{comment}</p>
      {!isVerified && (
        <span className="inline-block mt-2 px-2 py-0.5 bg-yellow-500/20 text-yellow-500 text-xs rounded">
          Awaiting verification
        </span>
      )}
    </div>
  );
}