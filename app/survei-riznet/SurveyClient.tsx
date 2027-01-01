'use client';
import styles from "./SurveyClient.module.css";
import { useEffect, useRef, useState } from 'react';

import {
  recordSurveyPageView,
  recordSurveyGps,
} from '@/lib/actions/visitor-actions';

import {
  submitSurvey,
} from '@/lib/actions/survey-response-actions';

export default function SurveyClient() {
  const [consent, setConsent] = useState(false);
  const [locationConsent, setLocationConsent] = useState(false);

  const [experience, setExperience] = useState('');
  const [satisfaction, setSatisfaction] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  const pageViewRecorded = useRef(false);
  const gpsRequested = useRef(false);

  useEffect(() => {
    if (!consent || pageViewRecorded.current) return;

    pageViewRecorded.current = true;

    recordSurveyPageView({ consent: true }).then((result) => {
      if (!result.success) {
        console.error('Gagal mencatat kunjungan:', result.message);
      }
    });
  }, [consent]);

  useEffect(() => {
    if (!locationConsent || gpsRequested.current) return;

    if (!navigator.geolocation) {
      setLocationConsent(false);
      setMessage('Browser perangkat ini tidak mendukung GPS.');
      return;
    }

    gpsRequested.current = true;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const result = await recordSurveyGps({
          consent: true,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        if (!result.success) {
          setMessage(result.message ?? "Gagal mencatat kunjungan. Silakan coba lagi.");
        }
      },
      () => {
        setLocationConsent(false);
        gpsRequested.current = false;
        setMessage('Izin lokasi tidak diberikan. Survei tetap bisa dilanjutkan.');
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  }, [locationConsent]);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!consent) {
      setMessage('Mohon setujui pemberitahuan privasi terlebih dahulu.');
      return;
    }

    if (!experience || !satisfaction) {
      setMessage('Mohon lengkapi pilihan survei terlebih dahulu.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const result = await submitSurvey({
        consent: true,
        experience,
        satisfaction,
        suggestion,
      });

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      setSubmitted(true);
      setMessage(result.message);
    } catch {
      setMessage('Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto w-full max-w-2xl">

        <header className="mb-8 text-center">
          <p className="mb-3 text-sm font-semibold tracking-widest text-blue-400">
            RIZNET
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Survei Pengalaman Pengunjung
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Bantu kami meningkatkan kualitas layanan dan pengalaman
            pengunjung RizNet melalui survei singkat ini.
          </p>
        </header>

        <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-xl sm:p-8">

          {!submitted ? (
            <>
              <div className="mb-7 rounded-xl border border-blue-400/20 bg-blue-400/10 p-4">
                <h2 className="mb-2 font-semibold text-blue-300">
                  Pemberitahuan Privasi
                </h2>

                <p className="text-sm leading-6 text-slate-300">
                  Dengan menyetujui, Anda mengizinkan RizNet mencatat
                  alamat IP dan informasi browser/perangkat untuk
                  keamanan, analisis kunjungan, serta peningkatan layanan.
                  Informasi tersebut tidak ditampilkan kepada pengunjung
                  lain.
                </p>

                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Jangan mengirimkan kata sandi, PIN, OTP, atau informasi
                  keuangan melalui formulir ini.
                </p>

                <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-blue-500"
                  />

                  <span>
                    Saya telah membaca dan menyetujui pemberitahuan
                    pengumpulan data di atas.
                  </span>
                </label>
              </div>

              <div className="mb-7 rounded-xl border border-white/10 p-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={locationConsent}
                    onChange={(event) =>
                      setLocationConsent(event.target.checked)
                    }
                    className="mt-1 h-4 w-4 accent-blue-500"
                  />

                  <span>
                    <strong className="block text-white">
                      Bagikan lokasi GPS (opsional)
                    </strong>

                    <span className="mt-1 block leading-5 text-slate-400">
                      Jika dipilih, browser akan meminta izin lokasi.
                      Lokasi hanya dikirim setelah Anda memberikan izin.
                    </span>
                  </span>
                </label>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    1. Bagaimana pengalaman Anda menggunakan layanan RizNet?
                  </label>

                  <select
                    value={experience}
                    onChange={(event) => setExperience(event.target.value)}
                    required
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option value="">Pilih jawaban</option>
                    <option value="sangat_baik">Sangat baik</option>
                    <option value="baik">Baik</option>
                    <option value="cukup">Cukup</option>
                    <option value="kurang">Kurang</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    2. Seberapa puas Anda dengan pengalaman tersebut?
                  </label>

                  <select
                    value={satisfaction}
                    onChange={(event) => setSatisfaction(event.target.value)}
                    required
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option value="">Pilih jawaban</option>
                    <option value="sangat_puas">Sangat puas</option>
                    <option value="puas">Puas</option>
                    <option value="netral">Netral</option>
                    <option value="tidak_puas">Tidak puas</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    3. Saran atau masukan untuk RizNet (opsional)
                  </label>

                  <textarea
                    value={suggestion}
                    onChange={(event) => setSuggestion(event.target.value)}
                    maxLength={2000}
                    rows={5}
                    placeholder="Tuliskan saran atau masukan Anda..."
                    className="w-full resize-y rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                  />

                  <p className="mt-1 text-right text-xs text-slate-500">
                    {suggestion.length}/2000
                  </p>
                </div>

                {message && (
                  <p role="alert" className="text-sm text-amber-300">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !consent}
                  className="w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Mengirim...' : 'Kirim Survei'}
                </button>

              </form>
            </>
          ) : (
            <div className="py-10 text-center">
              <div className="mb-4 text-4xl">✓</div>

              <h2 className="text-2xl font-bold">
                Terima Kasih!
              </h2>

              <p className="mt-3 text-sm text-slate-400">
                Jawaban survei Anda berhasil disimpan.
              </p>
            </div>
          )}

        </section>

        <footer className="mt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} RizNet. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
