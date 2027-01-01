
'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  RefreshCw,
  ClipboardList,
  Users,
  MapPin,
  ShieldCheck,
} from 'lucide-react';

import { getSurveyDashboardData } from '@/lib/actions/survey-admin-actions';

type SurveyResponse = {
  id: string;
  created_at: string;
  experience: string;
  satisfaction: string;
  suggestion: string | null;
};

type VisitorEvent = {
  id: string;
  created_at: string;
  event_type: string;
  ip_address: string | null;
  user_agent: string | null;
  isp_name: string | null;
  country: string | null;
  city: string | null;
  device_type: string | null;
  browser_name: string | null;
  os_name: string | null;
  latitude: number | null;
  longitude: number | null;
  accuracy_m: number | null;
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));

const experienceLabel: Record<string, string> = {
  sangat_baik: 'Sangat baik',
  baik: 'Baik',
  cukup: 'Cukup',
  kurang: 'Kurang',
};

const satisfactionLabel: Record<string, string> = {
  sangat_puas: 'Sangat puas',
  puas: 'Puas',
  netral: 'Netral',
  tidak_puas: 'Tidak puas',
};

export default function SurveyDashboardClient() {
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [visitors, setVisitors] = useState<VisitorEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const result = await getSurveyDashboardData();

      if (!result.success) {
        setError(result.message);
        setResponses([]);
        setVisitors([]);
        return;
      }

      setResponses(result.responses as SurveyResponse[]);
      setVisitors(result.visitors as VisitorEvent[]);
    } catch {
      setError('Tidak dapat memuat data dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const pageViews = visitors.filter(
    (item) => item.event_type === 'page_view'
  ).length;

  const gpsShares = visitors.filter(
    (item) => item.event_type === 'gps_share'
  ).length;

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white sm:p-8">
      <div className="mx-auto max-w-7xl">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-widest text-blue-400">
              RIZNET ADMIN
            </p>
            <h1 className="mt-2 text-3xl font-bold">
              Dashboard Survei
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Ringkasan jawaban dan aktivitas pengunjung.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadData()}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? 'animate-spin' : ''}
            />
            Refresh
          </button>
        </header>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            title="Jawaban Survei"
            value={responses.length}
            icon={<ClipboardList size={22} />}
          />

          <StatCard
            title="Kunjungan Tercatat"
            value={pageViews}
            icon={<Users size={22} />}
          />

          <StatCard
            title="Berbagi GPS"
            value={gpsShares}
            icon={<MapPin size={22} />}
          />

          <StatCard
            title="Status Dashboard"
            value={loading ? 'Memuat' : error ? 'Error' : 'Aktif'}
            icon={<ShieldCheck size={22} />}
          />

        </section>

        <section className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
          <div className="border-b border-white/10 p-5">
            <h2 className="text-lg font-semibold">
              Jawaban Survei
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Maksimal 100 jawaban terbaru.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-white/5 text-slate-400">
                <tr>
                  <th className="p-4">Tanggal</th>
                  <th className="p-4">Pengalaman</th>
                  <th className="p-4">Kepuasan</th>
                  <th className="p-4">Saran</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {responses.map((item) => (
                  <tr key={item.id}>
                    <td className="whitespace-nowrap p-4 text-slate-400">
                      {formatDate(item.created_at)}
                    </td>
                    <td className="p-4">
                      {experienceLabel[item.experience] ?? item.experience}
                    </td>
                    <td className="p-4">
                      {satisfactionLabel[item.satisfaction] ?? item.satisfaction}
                    </td>
                    <td className="max-w-xs whitespace-pre-wrap p-4 text-slate-300">
                      {item.suggestion || '-'}
                    </td>
                  </tr>
                ))}

                {!loading && responses.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-500">
                      Belum ada jawaban survei.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
          <div className="border-b border-white/10 p-5">
            <h2 className="text-lg font-semibold">
              Aktivitas Pengunjung
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Informasi teknis yang dikumpulkan sesuai persetujuan.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-white/5 text-slate-400">
                <tr>
                  <th className="p-4">Tanggal</th>
                  <th className="p-4">Aktivitas</th>
                  <th className="p-4">IP</th>
                  <th className="p-4">ISP</th>
                  <th className="p-4">Lokasi jaringan</th>
                  <th className="p-4">Perangkat</th>
                  <th className="p-4">GPS</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {visitors.map((item) => (
                  <tr key={item.id}>
                    <td className="whitespace-nowrap p-4 text-slate-400">
                      {formatDate(item.created_at)}
                    </td>

                    <td className="p-4">
                      {item.event_type === 'gps_share'
                        ? 'Berbagi GPS'
                        : 'Kunjungan'}
                    </td>

                    <td className="p-4 font-mono text-xs">
                      {item.ip_address || '-'}
                    </td>

                    <td className="p-4">
                      {item.isp_name || '-'}
                    </td>

                    <td className="p-4">
                      {[item.city, item.country].filter(Boolean).join(', ') || '-'}
                    </td>

                    <td className="p-4">
                      {[item.device_type, item.browser_name, item.os_name]
                        .filter(Boolean)
                        .join(' / ') || '-'}
                    </td>

                    <td className="p-4">
                      {item.latitude !== null && item.longitude !== null ? (
                        <a
                          href={`https://www.google.com/maps?q=${item.latitude},${item.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 underline"
                        >
                          Lihat lokasi
                        </a>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))}

                {!loading && visitors.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-slate-500">
                      Belum ada aktivitas pengunjung.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Data pribadi hanya boleh diakses oleh administrator yang
          berwenang. Jangan membagikan tangkapan layar tabel ini kepada
          publik tanpa menghapus informasi identitas pengunjung.
        </p>

      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <span className="text-blue-400">{icon}</span>
      </div>

      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
