
'use client';

import { useEffect, useRef, useState } from 'react';

import {
  recordSurveyPageView,
  recordSurveyGps,
} from '@/lib/actions/visitor-actions';

import {
  registerRewardEntry,
} from '@/lib/actions/reward-actions';

export default function SurveyClient() {
  const [consent, setConsent] = useState(false);
  const [locationConsent, setLocationConsent] = useState(false);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');

  const [loading, setLoading] = useState(false);
  const [ticket, setTicket] = useState('');
  const [message, setMessage] = useState('');

  const pageViewRecorded = useRef(false);
  const gpsRequested = useRef(false);

  useEffect(() => {
    if (!consent || pageViewRecorded.current) return;

    pageViewRecorded.current = true;

    recordSurveyPageView({ consent: true }).then((result) => {
      if (!result.success) {
        console.error(
          'Visitor recording failed:',
          result.message
        );
      }
    });
  }, [consent]);

  useEffect(() => {
    if (!locationConsent || gpsRequested.current) return;

    if (!navigator.geolocation) {
      setMessage('Browser ini tidak mendukung GPS.');
      setLocationConsent(false);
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
          setMessage(
            result.message ?? 'Gagal menyimpan informasi lokasi.'
          );
        } else {
          setMessage('Izin lokasi berhasil diberikan.');
        }
      },
      () => {
        gpsRequested.current = false;
        setLocationConsent(false);
        setMessage(
          'Izin lokasi tidak diberikan. Pendaftaran tetap dapat dilanjutkan.'
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  }, [locationConsent]);

  async function handleRegister(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!consent) {
      setMessage('Silakan baca dan setujui pemberitahuan privasi.');
      return;
    }

    if (name.trim().length < 2 || contact.trim().length < 5) {
      setMessage('Periksa kembali nama dan informasi kontak.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const result = await registerRewardEntry({
        participant_name: name.trim(),
        contact: contact.trim(),
        consent: true,
      });

      if (!result.success || !result.ticket_code) {
        setMessage(
          result.message ?? 'Pendaftaran belum berhasil.'
        );
        return;
      }

      setTicket(result.ticket_code);
      setMessage('Tiket undian berhasil dibuat!');
    } catch {
      setMessage('Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#071b18] px-4 py-8 text-white sm:py-14">
      <div className="mx-auto max-w-4xl">

        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-xl font-black tracking-tight">
              RIZNET<span className="text-emerald-400"> REWARDS</span>
            </p>
            <p className="mt-1 text-xs text-emerald-100/50">
              Monthly Rewards Program
            </p>
          </div>

          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-300">
            MONTHLY EVENT
          </span>
        </header>

        <section className="mb-8 rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#123b32] to-[#09251f] p-6 shadow-2xl sm:p-10">
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-emerald-300">
            RIZNET COMMUNITY REWARDS
          </p>

          <h1 className="max-w-2xl text-3xl font-black leading-tight sm:text-5xl">
            Hadiah spesial,
            <span className="text-emerald-400"> setiap bulan.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-emerald-50/70">
            Ikuti program hadiah bulanan RizNet secara gratis.
            Daftarkan diri dan dapatkan tiket undian untuk
            kesempatan memenangkan hadiah digital.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { name: 'GoPay', detail: 'Saldo digital', icon: '💳' },
              { name: 'Google Play', detail: 'Gift card', icon: '🎮' },
              { name: 'Alfamart', detail: 'Voucher belanja', icon: '🛍️' },
              { name: 'Game & APK', detail: 'Hadiah digital', icon: '🎁' },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-4"
              >
                <div className="mb-3 text-2xl">{item.icon}</div>
                <h2 className="text-sm font-bold">{item.name}</h2>
                <p className="mt-1 text-xs text-emerald-100/50">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-5 text-emerald-100/50">
            Hadiah bergantung pada ketersediaan dan ketentuan
            setiap periode. Nama merek hanya menunjukkan jenis
            hadiah, bukan klaim sponsorship resmi.
          </p>
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#102a24] p-5 shadow-xl sm:p-8">
          {!ticket ? (
            <>
              <div className="mb-7">
                <p className="text-xs font-bold tracking-widest text-emerald-400">
                  REGISTRASI PESERTA
                </p>
                <h2 className="mt-2 text-2xl font-bold">
                  Dapatkan tiket undianmu
                </h2>
                <p className="mt-2 text-sm leading-6 text-emerald-50/50">
                  Pendaftaran gratis. Isi informasi berikut
                  untuk membuat tiket peserta.
                </p>
              </div>

              <div className="mb-6 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
                <h3 className="font-bold text-emerald-300">
                  Pemberitahuan Privasi
                </h3>

                <p className="mt-2 text-sm leading-6 text-emerald-50/65">
                  RizNet dapat memproses alamat IP, informasi
                  browser dan perangkat untuk keamanan serta
                  pengelolaan layanan. Data lokasi GPS hanya
                  dikirim jika Anda memilih berbagi lokasi dan
                  memberikan izin melalui browser.
                </p>

                <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) =>
                      setConsent(event.target.checked)
                    }
                    className="mt-1 h-4 w-4 accent-emerald-400"
                  />

                  <span className="leading-6 text-emerald-50/80">
                    Saya telah membaca pemberitahuan privasi
                    dan menyetujui pemrosesan data untuk
                    pendaftaran serta keamanan layanan.
                  </span>
                </label>

                <button
                  type="button"
                  disabled={!consent || locationConsent}
                  onClick={() => {
                    setMessage('');
                    setLocationConsent(true);
                  }}
                  className="mt-4 w-full rounded-xl border border-emerald-400/30 px-4 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400/10 disabled:opacity-40"
                >
                  {locationConsent
                    ? 'Permintaan GPS sedang diproses...'
                    : 'Izinkan akses GPS (opsional)'}
                </button>

                <p className="mt-2 text-xs leading-5 text-emerald-100/40">
                  GPS opsional. Browser akan meminta izin
                  tersendiri. Pendaftaran tidak bergantung
                  pada persetujuan GPS.
                </p>
              </div>

              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label
                    htmlFor="participant-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Nama peserta
                  </label>

                  <input
                    id="participant-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Masukkan nama"
                    className="w-full rounded-xl border border-white/10 bg-[#091e19] px-4 py-3 text-sm outline-none transition focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="participant-contact"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Kontak peserta
                  </label>

                  <input
                    id="participant-contact"
                    value={contact}
                    onChange={(event) => setContact(event.target.value)}
                    required
                    minLength={5}
                    maxLength={150}
                    autoComplete="email"
                    placeholder="Email atau nomor WhatsApp"
                    className="w-full rounded-xl border border-white/10 bg-[#091e19] px-4 py-3 text-sm outline-none transition focus:border-emerald-400"
                  />

                  <p className="mt-2 text-xs text-emerald-100/40">
                    Digunakan untuk pemberitahuan hasil undian.
                  </p>
                </div>

                {message && (
                  <p
                    role="status"
                    className="rounded-xl bg-emerald-400/10 p-3 text-sm text-emerald-300"
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !consent}
                  className="w-full rounded-xl bg-emerald-400 px-5 py-4 font-bold text-[#06251c] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loading
                    ? 'Membuat tiket...'
                    : 'Daftar & Buat Tiket Undian'}
                </button>

                <p className="text-center text-xs leading-5 text-emerald-100/40">
                  Dengan mendaftar, Anda menyetujui syarat
                  dan ketentuan program RizNet Rewards.
                </p>
              </form>
            </>
          ) : (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 text-3xl text-emerald-300">
                ✓
              </div>

              <p className="mt-6 text-xs font-bold tracking-widest text-emerald-400">
                REGISTRASI BERHASIL
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Selamat bergabung!
              </h2>

              <p className="mt-3 text-sm text-emerald-50/60">
                Simpan kode tiket berikut untuk memeriksa
                keikutsertaan undian.
              </p>

              <div className="mx-auto mt-7 max-w-md rounded-2xl border border-emerald-400/30 bg-emerald-400/[0.07] p-6">
                <p className="text-xs font-bold tracking-widest text-emerald-300">
                  NOMOR TIKET RIZNET
                </p>

                <p className="mt-3 break-all text-2xl font-black tracking-wider text-white">
                  {ticket}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(ticket);
                  }}
                  className="mt-5 rounded-lg border border-emerald-400/30 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-400/10"
                >
                  Salin nomor tiket
                </button>
              </div>

              <p className="mt-6 text-xs text-emerald-100/40">
                Simpan nomor tiket. Pengumuman pemenang
                mengikuti jadwal dan ketentuan resmi RizNet.
              </p>
            </div>
          )}
        </section>

        <footer className="mt-8 text-center text-xs leading-6 text-emerald-100/35">
          <p>RizNet Rewards · {new Date().getFullYear()}</p>
          <p>
            Program hadiah independen. Tidak berafiliasi
            dengan merek hadiah yang disebutkan.
          </p>
        </footer>
      </div>
    </main>
  );
}
