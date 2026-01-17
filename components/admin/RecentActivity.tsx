// components/admin/RecentActivity.tsx
'use client';

import { Activity } from 'lucide-react';

interface ActivityItem {
  id: string;
  action: string;
  timestamp: string;
}

// Mock data — ganti dengan Supabase nanti
const MOCK_ACTIVITIES: ActivityItem[] = [
  { id: '1', action: 'Pengguna menambahkan ulasan baru', timestamp: '2 jam lalu' },
  { id: '2', action: 'Permintaan layanan servis laptop diajukan', timestamp: '5 jam lalu' },
  { id: '3', action: 'Komentar disetujui di artikel teknis', timestamp: '1 hari lalu' },
];

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {MOCK_ACTIVITIES.map((item) => (
        <div key={item.id} className="flex items-start gap-3">
          <div className="mt-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400">
            <Activity size={14} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">{item.action}</p>
            <p className="mt-0.5 text-xs text-gray-500">{item.timestamp}</p>
          </div>
        </div>
      ))}
    </div>
  );
}