// app/admin/activity/page.tsx
'use client';

import { GlassCard } from '@/components/admin/GlassCard';
import { FileText, Clock } from 'lucide-react';

interface ActivityLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
}

// Ekspor komponen untuk digunakan di dashboard
export function ActivityLogTable({ limit = 10 }: { limit?: number }) {
  const logs: ActivityLog[] = [
    { id: '1', action: 'Approved review', user: 'System', timestamp: '2 mins ago' },
    { id: '2', action: 'Deleted comment', user: 'You', timestamp: '15 mins ago' },
    { id: '3', action: 'Created service', user: 'You', timestamp: '1 hour ago' },
    // Tambahkan data dari API
  ].slice(0, limit);

  return (
    <div className="space-y-3">
      {logs.map((log) => (
        <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <FileText size={16} className="text-blue-400" />
          </div>
          <div className="flex-1">
            <p className="text-white">{log.action}</p>
            <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
              <Clock size={12} /> by {log.user} • {log.timestamp}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Halaman penuh
export default function ActivityLogPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-white">Activity Log</h1>
        <p className="text-gray-400">Track all admin actions</p>
      </div>
      <GlassCard>
        <ActivityLogTable limit={50} />
      </GlassCard>
    </div>
  );
}