
'use client';

import { useEffect, useState } from 'react';
import {
  recordSurveyPageView,
  recordSurveyGps,
} from '@/lib/actions/visitor-actions';

export default function SurveyClient() {
  const [consent, setConsent] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [locationConsent, setLocationConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [answers, setAnswers] = useState({
    experience: '',
    satisfaction: '',
    suggestion: '',
  });

  useEffect(() => {
    if (!consent || recorded) return;

    let active = true;

    async function recordVisit() {
      const result = await recordSurveyPageView({
        consent: true,
      });

      if (active && result.success) {
        setRecorded(true);
      }
    }

    recordVisit();

    return () => {
      active = false;
    };
  }, [consent, recorded]);

  useEffect(() => {
    if (!consent || !locationConsent) return;

    if (!navigator.geolocation) return;

    let active = true;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        if (!active) return;

        await recordSurveyGps({
          consent: true,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        if (active) setLocationConsent(false);
      },
      () => {
        if (active) setLocationConsent(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );

    return () => {
      active = false;
    };
  }, [consent, locationConsent]);

  function updateAnswer(
    field: keyof typeof answers,
    value: string
  ) {
    setAnswers((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!consent) return;

    setLoading(true);

    try {
      // Survey response storage will be connected in the next step.
      console.log('Survey answers:', answers);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 px-4 py-12">
      <div className="max-w-2xl mx-auto">

        <header className="text-center mb-8">
          <p className="text-sm font-bold tracking-[0.2em] text-blue-600">
            RIZNET
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-3 text-slate-900 dark:text-white">
            Survei Pengunjung
          </h1>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Pendapat Anda membantu kami meningkatkan kualitas layanan.
          </p>
        </header>

        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xl p-6 sm:p-8">

          {submitted ? (
            <div className="text-center py-10">
              <div className="text-5xl mb-4">✓</div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Terima kasih!
              </h2>
              <p className="text-slate-500 mt-2">
                Terima kasih telah berpartisipasi dalam survei RizNet.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-7 p-4 rounded-2xl bg-blue-50 dark:bg-blue-500/10">
                <h2 className="font-semibold text-slate-900 dark:text-white">
                  Pemberitahuan Privasi
                </h2>

                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  Kami dapat mencatat alamat IP dan informasi
                  browser untuk statistik serta keamanan portal.
                  Lokasi GPS hanya dikumpulkan jika Anda memilih
                  berbagi lokasi dan memberikan izin browser.
                  Informasi ini dapat digunakan untuk memperkirakan
                  ISP dan wilayah jaringan Anda.
                </p>
              </div>

              <label className="flex gap-3 items-start mb-7 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => {
                    setConsent(event.target.checked);
                    setRecorded(false);
                  }}
                  className="mt-1 w-4 h-4 accent-blue-600"
                />

                <span className="text-sm text-slate-700 dark:text-slate-300">
                  Saya telah membaca dan menyetujui pemberitahuan
                  privasi pengumpulan informasi kunjungan.
                </span>
              </label>

              <label className="flex gap-3 items-start mb-7 cursor-pointer">
                <input
                  type="checkbox"
                  checked={locationConsent}
                  disabled={!consent}
                  onChange={(event) =>
                    setLocationConsent(event.target.checked)
                  }
                  className="mt-1 w-4 h-4 accent-blue-600"
                />

                <span className="text-sm text-slate-700 dark:text-slate-300">
                  Saya bersedia membagikan lokasi GPS untuk
                  keperluan survei (opsional).
                </span>
              </label>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                  <label className="block font-semibold mb-2 text-slate-900 dark:text-white">
                    1. Bagaimana pengalaman Anda menggunakan layanan RizNet?
                  </label>

                  <select
                    required
                    value={answers.experience}
                    onChange={(event) =>
                      updateAnswer('experience', event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-transparent p-3 text-slate-800 dark:text-white"
                  >
                    <option value="">Pilih jawaban</option>
                    <option value="Sangat baik">Sangat baik</option>
                    <option value="Baik">Baik</option>
                    <option value="Cukup">Cukup</option>
                    <option value="Kurang">Kurang</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-slate-900 dark:text-white">
                    2. Seberapa puas Anda dengan layanan kami?
                  </label>

                  <select
                    required
                    value={answers.satisfaction}
                    onChange={(event) =>
                      updateAnswer('satisfaction', event.target.value)
                    }
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-transparent p-3 text-slate-800 dark:text-white"
                  >
                    <option value="">Pilih jawaban</option>
                    <option value="Sangat puas">Sangat puas</option>
                    <option value="Puas">Puas</option>
                    <option value="Netral">Netral</option>
                    <option value="Tidak puas">Tidak puas</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2 text-slate-900 dark:text-white">
                    3. Saran untuk RizNet
                  </label>

                  <textarea
                    rows={4}
                    value={answers.suggestion}
                    onChange={(event) =>
                      updateAnswer('suggestion', event.target.value)
                    }
                    placeholder="Tuliskan saran Anda..."
                    className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-transparent p-3 text-slate-800 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!consent || loading}
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 disabled:opacity-50 transition"
                >
                  {loading ? 'Mengirim...' : 'Kirim Jawaban Survei'}
                </button>

              </form>
            </>
          )}
        </section>

        <p className="text-center text-xs text-slate-500 mt-6">
          © {new Date().getFullYear()} RizNet. All rights reserved.
        </p>
      </div>
    </main>
  );
}
