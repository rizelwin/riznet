
'use client';

import { useState } from 'react';
import {
  recordSurveyPageView,
  recordSurveyGps,
} from '@/lib/actions/visitor-actions';

export default function SurveyClient() {
  const [consent, setConsent] = useState(false);
  const [pageRecorded, setPageRecorded] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleConsentChange(checked: boolean) {
    setConsent(checked);
    setMessage('');

    if (!checked || pageRecorded) return;

    const result = await recordSurveyPageView({
      consent: true,
    });

    if (result.success) {
      setPageRecorded(true);
      setMessage('Persetujuan berhasil dicatat.');
    } else {
      setMessage(result.message);
    }
  }

  function handleShareLocation() {
    if (!consent) {
      setMessage('Setujui pemberitahuan privasi terlebih dahulu.');
      return;
    }

    if (!navigator.geolocation) {
      setMessage('Browser perangkat ini tidak mendukung GPS.');
      return;
    }

    setGpsLoading(true);
    setMessage('Meminta izin lokasi dari browser...');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const result = await recordSurveyGps({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            consent: true,
          });

          setMessage(
            result.success
              ? 'Lokasi berhasil dikirim.'
              : result.message
          );
        } catch {
          setMessage('Terjadi kesalahan saat mengirim lokasi.');
        } finally {
          setGpsLoading(false);
        }
      },
      (error) => {
        const errorMessage =
          error.code === error.PERMISSION_DENIED
            ? 'Izin lokasi ditolak. Lokasi tidak dikirim.'
            : error.code === error.POSITION_UNAVAILABLE
              ? 'Informasi lokasi tidak tersedia.'
              : 'Permintaan lokasi melewati batas waktu.';

        setMessage(errorMessage);
        setGpsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  }

  return (
    <main className="survey-container">
      <section className="survey-card">
        <p className="survey-label">RIZNET SURVEY PORTAL</p>

        <h1>Survei Pengunjung RizNet</h1>

        <p className="survey-description">
          Bantu kami meningkatkan layanan dengan berpartisipasi
          dalam survei pengunjung.
        </p>

        <div className="privacy-box">
          <h2>Pemberitahuan Privasi</h2>

          <p>
            Dengan memberikan persetujuan, informasi IP dan
            browser perangkat Anda dapat dicatat untuk keperluan
            statistik kunjungan dan keamanan portal.
          </p>

          <p>
            Lokasi GPS hanya dikirim apabila Anda menekan tombol
            berbagi lokasi dan memberikan izin melalui browser.
          </p>

          <p>
            Portal ini dikelola secara independen oleh RizNet,
            bukan situs resmi GoPay atau DANA.
          </p>
        </div>

        <label className="consent-label">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) =>
              handleConsentChange(event.target.checked)
            }
          />

          <span>
            Saya telah membaca dan menyetujui pemberitahuan
            privasi di atas.
          </span>
        </label>

        <button
          type="button"
          className="survey-button"
          disabled={!consent || gpsLoading}
          onClick={handleShareLocation}
        >
          {gpsLoading ? 'Memproses lokasi...' : 'Bagikan Lokasi GPS'}
        </button>

        {message && (
          <p className="survey-message" role="status">
            {message}
          </p>
        )}

        <p className="survey-note">
          Berbagi lokasi bersifat opsional. Anda dapat menggunakan
          portal tanpa membagikan koordinat GPS.
        </p>
      </section>
    </main>
  );
}
