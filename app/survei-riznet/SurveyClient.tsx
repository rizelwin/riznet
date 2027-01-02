
'use client';
import styles from './survei.module.css';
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
        console.error('Visitor recording failed:', result.message);
      }
    });
  }, [consent]);

  useEffect(() => {
    if (!locationConsent || gpsRequested.current) return;

    if (!navigator.geolocation) {
      setMessage('Browser tidak mendukung GPS.');
      setLocationConsent(false);
      return;
    }

    gpsRequested.current = true;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const result = await recordSurveyGps({
            consent: true,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });

          setMessage(
            result.success
              ? 'Lokasi berhasil dicatat.'
              : result.message ?? 'Gagal menyimpan lokasi.'
          );
        } catch {
          setMessage('Gagal mengirim informasi lokasi.');
        }
      },
      () => {
        gpsRequested.current = false;
        setLocationConsent(false);
        setMessage('Izin lokasi tidak diberikan. Pendaftaran tetap tersedia.');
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
      setMessage('Silakan setujui pemberitahuan privasi.');
      return;
    }

    if (name.trim().length < 2 || contact.trim().length < 5) {
      setMessage('Periksa kembali informasi pendaftaran.');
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
        setMessage(result.message ?? 'Pendaftaran gagal.');
        return;
      }

      setTicket(result.ticket_code);
      setMessage('Registrasi berhasil.');
    } catch {
      setMessage('Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-white text-[#1d1d1f] selection:bg-blue-200">


      <nav className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a href="/" className="text-lg font-bold tracking-tight">
            RIZNET
          </a>

          <span className="text-xs font-medium text-gray-500">
            REWARDS PROGRAM
          </span>

          <a
            href="#register"
            className="rounded-full bg-[#0071e3] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#0077ed]"
          >
            Daftar
          </a>
        </div>
      </nav>


      <section className="overflow-hidden bg-[#f5f5f7] px-6 pb-20 pt-20 text-center sm:pb-28 sm:pt-28">

        <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#6e6e73]">
          RIZNET COMMUNITY PRESENTS
        </p>

        <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-[-0.055em] sm:text-7xl lg:text-8xl">
          Sesuatu yang
          <span className="block text-[#0071e3]">
            istimewa.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-[#6e6e73] sm:text-xl sm:leading-8">
          Bergabung dengan RizNet Rewards.
          Nikmati kesempatan mendapatkan hadiah digital
          menarik setiap bulannya.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#register"
            className="rounded-full bg-[#0071e3] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0077ed]"
          >
            Ikuti sekarang
          </a>

          <a
            href="#rewards"
            className="px-5 py-3 text-sm font-semibold text-[#0071e3] hover:underline"
          >
            Lihat hadiah →
          </a>
        </div>

        <div className="mx-auto mt-16 flex max-w-3xl justify-center">
          <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#dcecff] via-[#e8edff] to-[#d6e8ff] shadow-xl sm:rounded-[3rem]">
            <div className="absolute h-48 w-48 rounded-full bg-white/60 blur-3xl sm:h-80 sm:w-80" />

            <div className="relative text-center">
              <div className="text-6xl sm:text-8xl">🎁</div>
              <p className="mt-5 text-sm font-semibold tracking-[0.25em] text-[#263f68] sm:text-lg">
                RIZNET REWARDS
              </p>
              <p className="mt-2 text-xs text-[#526b91] sm:text-sm">
                A little something special.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section id="rewards" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">

        <div className="mb-12 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#0071e3]">
            THE REWARDS
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Hadiah pilihan.
          </h2>

          <p className="mt-4 text-base text-[#6e6e73]">
            Kesempatan menarik untuk komunitas RizNet.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            { icon: '💳', title: 'GoPay', detail: 'Saldo digital' },
            { icon: '🎮', title: 'Google Play', detail: 'Gift card' },
            { icon: '🛍️', title: 'Alfamart', detail: 'Voucher belanja' },
            { icon: '🎁', title: 'Digital Rewards', detail: 'Hadiah pilihan' },
          ].map((item) => (
            <article
              key={item.title}
              className="group rounded-3xl bg-[#f5f5f7] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-10 text-5xl transition group-hover:scale-110">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-[#6e6e73]">
                {item.detail}
              </p>
            </article>
          ))}

        </div>

        <p className="mt-7 text-center text-xs text-[#86868b]">
          Hadiah mengikuti ketersediaan dan ketentuan program.
          Tidak ada klaim sponsorship dari merek yang disebutkan.
        </p>
      </section>


      <section id="register" className="bg-[#f5f5f7] px-5 py-20 sm:py-28">

        <div className="mx-auto max-w-2xl">

          <div className="mb-10 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#0071e3]">
              REGISTRATION
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {ticket ? 'Selamat!' : 'Mulai dari sini.'}
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#6e6e73]">
              {ticket
                ? 'Pendaftaran kamu berhasil.'
                : 'Daftarkan diri untuk mendapatkan tiket RizNet Rewards.'}
            </p>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-sm sm:p-10">

            {!ticket ? (

              <>
                {/* Privacy */}

                <div className="rounded-2xl bg-[#f5f5f7] p-5">

                  <h3 className="font-semibold">
                    Privasi dan keamanan
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#6e6e73]">
                    Informasi pendaftaran, alamat IP, informasi
                    browser dan perangkat dapat diproses untuk
                    keamanan serta pengelolaan layanan. GPS
                    hanya dikirim setelah kamu memberikan
                    persetujuan dan izin browser.
                  </p>

                  <label className="mt-5 flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#0071e3]"
                    />

                    <span className="text-sm leading-6 text-[#424245]">
                      Saya telah membaca dan menyetujui
                      pemberitahuan privasi serta pemrosesan
                      data untuk pendaftaran dan keamanan.
                    </span>
                  </label>

                  <div className="mt-5 border-t border-black/5 pt-5">

                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={locationConsent}
                        disabled={!consent}
                        onChange={(e) => {
                          setMessage('');
                          setLocationConsent(e.target.checked);
                        }}
                        className="mt-1 h-4 w-4 accent-[#0071e3]"
                      />

                      <span className="text-sm leading-6 text-[#424245]">
                        Saya mengizinkan RizNet mengambil
                        lokasi GPS saya untuk keperluan
                        program. (Opsional)
                      </span>
                    </label>

                  </div>
                </div>

                {/* Form */}

                <form onSubmit={handleRegister} className="mt-8 space-y-6">

                  <div>
                    <label
                      htmlFor="participant-name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Nama lengkap
                    </label>

                    <input
                      id="participant-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Nama kamu"
                      className="w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-4 text-sm outline-none transition placeholder:text-[#86868b] focus:border-[#0071e3] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="participant-contact"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Email atau WhatsApp
                    </label>

                    <input
                      id="participant-contact"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      required
                      minLength={5}
                      maxLength={150}
                      autoComplete="email"
                      placeholder="Kontak aktif kamu"
                      className="w-full rounded-xl border border-[#d2d2d7] bg-white px-4 py-4 text-sm outline-none transition placeholder:text-[#86868b] focus:border-[#0071e3] focus:ring-2 focus:ring-blue-100"
                    />

                    <p className="mt-2 text-xs text-[#86868b]">
                      Untuk pemberitahuan hasil undian.
                    </p>
                  </div>

                  {message && (
                    <div
                      role="status"
                      className="rounded-xl bg-[#f5f5f7] p-4 text-sm text-[#424245]"
                    >
                      {message}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !consent}
                    className="w-full rounded-full bg-[#0071e3] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#0077ed] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {loading
                      ? 'Memproses pendaftaran...'
                      : 'Daftar RizNet Rewards →'}
                  </button>

                  <p className="text-center text-xs leading-6 text-[#86868b]">
                    Pendaftaran gratis. Syarat dan ketentuan program berlaku.
                  </p>

                </form>
              </>

            ) : (

              <div className="py-8 text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#e8f5ec] text-4xl text-[#24834a]">
                  ✓
                </div>

                <h3 className="mt-7 text-2xl font-semibold">
                  Registrasi berhasil.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#6e6e73]">
                  Terima kasih sudah bergabung dengan
                  komunitas RizNet Rewards.
                </p>

                <div className="mt-8 rounded-2xl bg-[#f5f5f7] p-6">

                  <p className="text-xs font-semibold tracking-widest text-[#86868b]">
                    YOUR REWARD TICKET
                  </p>

                  <p className="mt-4 break-all text-2xl font-bold tracking-wider">
                    {ticket}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText(ticket);
                    }}
                    className="mt-6 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0077ed]"
                  >
                    Salin tiket
                  </button>

                </div>

              </div>

            )}

          </div>
        </div>
      </section>


      <footer className="border-t border-black/[0.06] bg-white px-5 py-10">

        <div className="mx-auto max-w-6xl">

          <p className="text-lg font-bold tracking-tight">
            RIZNET
          </p>

          <p className="mt-3 text-xs leading-6 text-[#86868b]">
            RizNet Rewards adalah program hadiah independen.
            Tidak berafiliasi dengan Apple maupun merek hadiah
            yang disebutkan.
          </p>

          <div className="mt-7 border-t border-black/[0.06] pt-5 text-xs text-[#86868b]">
            © {new Date().getFullYear()} RizNet. All rights reserved.
          </div>

        </div>
      </footer>

    </main>
  );
}
