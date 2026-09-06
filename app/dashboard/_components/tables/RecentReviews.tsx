//app/dashboard/_components/tables/RecentReviews.tsx
"use client";

import { Star, Clock, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  service: string;
  timeAgo: string;
  status: "approved" | "pending" | "rejected";
}

const mockReviews: Review[] = [
  { id: "1", userName: "Ahmad Rizki", rating: 5, comment: "Pelayanan sangat cepat dan profesional! Laptop saya kembali normal dalam 1 jam.", service: "Laptop Repair", timeAgo: "2 min ago", status: "approved" },
  { id: "2", userName: "Siti Nurhaliza", rating: 5, comment: "Data saya selamat semua, teknisi sangat ramah dan berpengalaman.", service: "Data Recovery", timeAgo: "15 min ago", status: "approved" },
  { id: "3", userName: "Budi Santoso", rating: 4, comment: "HP saya mati total, setelah diservis bisa nyala lagi. Recommended!", service: "Smartphone Repair", timeAgo: "1 hour ago", status: "pending" },
  { id: "4", userName: "Dewi Lestari", rating: 5, comment: "Garansi 2 bulan, pelayanan 24 jam. Sangat memuaskan!", service: "PC Build", timeAgo: "3 hours ago", status: "approved" },
  { id: "5", userName: "Eko Prasetyo", rating: 5, comment: "Konsultasi via WhatsApp fast response, teknisi datang ke lokasi.", service: "On-Site Service", timeAgo: "5 hours ago", status: "approved" },
];

export function RecentReviews({ reviews = mockReviews }: { reviews?: Review[] }) {
  const statusColors = {
    approved: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
    pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    rejected: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  };

  return (
    <div className="space-y-2">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="group p-4 rounded-xl bg-white/50 dark:bg-white/5 border border-white/40 dark:border-white/10 hover:border-blue-400/30 hover:bg-white/70 dark:hover:bg-white/10 transition-all"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {review.userName.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <h4 className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                    {review.userName}
                  </h4>
                  <span className={cn("px-2 py-0.5 text-[10px] font-semibold rounded-full border capitalize", statusColors[review.status])}>
                    {review.status}
                  </span>
                </div>
                <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-white/50 dark:hover:bg-white/10 transition-all">
                  <MoreVertical size={14} className="text-slate-400" />
                </button>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={cn(
                        i < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-500">• {review.service}</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-2">
                {review.comment}
              </p>
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock size={10} />
                {review.timeAgo}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
