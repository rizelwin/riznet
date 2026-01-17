// components/admin/StatCard.tsx
'use client';

import {
  Users,
  MessageSquare,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string; // e.g., "+12%", "-3%"
}

const getIcon = (title: string) => {
  switch (title) {
    case 'Total Pengguna':
      return <Users className="text-blue-400" size={20} />;
    case 'Total Ulasan':
      return <MessageSquare className="text-green-400" size={20} />;
    case 'Total Komentar':
      return <MessageSquare className="text-purple-400" size={20} />;
    case 'Menunggu Persetujuan':
      return <AlertCircle className="text-yellow-400" size={20} />;
    default:
      return <TrendingUp className="text-gray-500" size={20} />;
  }
};

export function StatCard({ title, value, change }: StatCardProps) {
  const isPositive = !change.startsWith('-');
  const Icon = getIcon(title);

  return (
    <div className="group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">{title}</p>
          <h3 className="mt-1 text-2xl font-bold text-white">{value}</h3>
          <p className={`mt-1 text-xs ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '↑' : '↓'} {change.replace(/^-/, '')}
          </p>
        </div>
        <div className="rounded-lg bg-white/10 p-2 group-hover:bg-white/15 transition-colors">
          {Icon}
        </div>
      </div>
    </div>
  );
}