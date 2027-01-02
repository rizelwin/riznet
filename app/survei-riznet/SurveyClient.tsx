
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import styles from './survey.module.css';

import {
  recordSurveyPageView,
  recordSurveyGps,
} from '@/lib/actions/visitor-actions';

import {
  submitSurvey,
} from '@/lib/actions/survey-response-actions';

type Experience =
  | 'sangat_baik'
  | 'baik'
  | 'cukup'
  | 'kurang';

type Satisfaction =
  | 'sangat_puas'
  | 'puas'
  | 'netral'
  | 'tidak_puas';

export default function SurveyClient() {
  const [experience, setExperience] = useState<Experience | ''>('');
  const [satisfaction, setSatisfaction] = useState<Satisfaction | ''>('');
  const [suggestion, setSuggestion] = useState('');

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [gpsStatus, setGpsStatus] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsShared, setGpsShared] = useState(false);

  const pageViewRecorded = useRef(false);
  const gpsRequested = useRef(false);

  useEffect(() => {
    if (pageViewRecorded.current) return;

    pageViewRecorded.current = true;

    recordSurveyPageView({ consent: true })
      .then((result) => {
        if (!result.success) {
          console.error(
            '[RizNet] Visitor recording failed:',
            result.message
          );
        }
      })
      .catch((error) => {
        console.error('[RizNet] Visitor recording error:', error);
      });
  }, []);

  function handleShareLocation() {
    if (gpsRequested.current || gpsLoading || gpsShared) return;

    if (!navigator.geolocation) {
      setGpsStatus('Browser tidak mendukung layanan lokasi.');
      return;
    }

    gpsRequested.current = true;
    setGpsLoading(true);
    setGpsStatus('Menunggu izin dan mengambil lokasi GPS...');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const result = await recordSurveyGps({
            consent: true,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });

          if (result.success) {
            setGpsShared(true);
            setGpsStatus('Lokasi berhasil dibagikan.');
          } else {
            gpsRequested.current = false;
            setGpsStatus(
              result.message ?? 'Gagal menyimpan lokasi.'
            );
          }
        } catch (error) {
          console.error('[RizNet] GPS save error:', error);

          gpsRequested.current = false;
          setGpsStatus('Terjadi kesalahan saat menyimpan lokasi.');
        } finally {
          setGpsLoading(false);
        }
      },
      (error) => {
        gpsRequested.current = false;
        setGpsLoading(false);

        if (error.code === error.PERMISSION_DENIED) {
          setGpsStatus('Izin lokasi tidak diberikan.');
        } else if (error.code === error.TIMEOUT) {
          setGpsStatus('Pengambilan lokasi melewati batas waktu.');
        } else {
          setGpsStatus('Lokasi tidak dapat ditemukan.');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 60000,
      }
    );
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!experience || !satisfaction) {
      setMessage('Silakan lengkapi seluruh pertanyaan wajib.');
      return;
    }

    if (loading) return;

    setLoading(true);
    setMessage('');

    try {
      const result = await submitSurvey({
        experience,
        satisfaction,
        suggestion: suggestion.trim(),
      });

      if (!result.success) {
        setMessage(result.message ?? 'Gagal mengirim survei.');
        return;
      }

      setSubmitted(true);
      setMessage(
        result.message ?? 'Jawaban survei berhasil dikirim.'
      );

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } catch (error) {
      console.error('[RizNet] Survey submission error:', error);
      setMessage('Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  }

  const experienceOptions: {
    value: Experience;
    label: string;
    description: string;
  }[] = [
    {
      value: 'sangat_baik',
      label: 'Sangat baik',
      description: 'Pengalaman sangat memuaskan',
    },
    {
      value: 'baik',
      label: 'Baik',
      description: 'Sesuai dengan harapan',
    },
    {
      value: 'cukup',
      label: 'Cukup',
      description: 'Masih dapat ditingkatkan',
    },
    {
      value: 'kurang',
      label: 'Kurang',
      description: 'Belum memenuhi harapan',
    },
  ];

  const satisfactionOptions: {
    value: Satisfaction;
    label: string;
  }[] = [
    { value: 'sangat_puas', label: 'Sangat puas' },
    { value: 'puas', label: 'Puas' },
    { value: 'netral', label: 'Netral' },
    { value: 'tidak_puas', label: 'Tidak puas' },
  ];

  return (
    <main className={styles.page}>
      {/* Enterprise Navigation */}
      <nav className={styles.navigation}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.brand}>
            Riz<span>.</span>Net
          </Link>

          <span className={styles.navLabel}>
            COMMUNITY EXPERIENCE
          </span>

          <Link href="#survey" className={styles.navLink}>
            Mulai survei
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <p className={styles.eyebrow}>
          RIZ.NET COMMUNITY EXPERIENCE
        </p>

        <h1 className={styles.heroTitle}>
          Pendapatmu.
          <span> Perubahan kami.</span>
        </h1>

        <p className={styles.heroDescription}>
          Kami percaya pengalaman terbaik dimulai dengan
          mendengarkan komunitas. Bagikan pendapatmu dan
          bantu Riz.Net terus berkembang.
        </p>

        <Link href="#survey" className={styles.primaryButton}>
          Mulai memberikan pendapat
        </Link>

        <div className={styles.heroVisual}>
          <div className={styles.visualOrb} />

          <div className={styles.visualContent}>
            <span className={styles.visualBrand}>
              RIZ.NET
            </span>

            <span className={styles.visualText}>
              Better experiences
              <br />
              start with you.
            </span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className={styles.intro}>
        <div className={styles.introInner}>
          <p className={styles.eyebrow}>
            YOUR VOICE MATTERS
          </p>

          <h2 className={styles.sectionTitle}>
            Singkat. Jujur. Berarti.
          </h2>

          <p className={styles.sectionDescription}>
            Luangkan sedikit waktu untuk menjawab beberapa
            pertanyaan berdasarkan pengalamanmu sendiri.
            Setiap masukan memiliki arti bagi kami.
          </p>
        </div>
      </section>

      {/* Survey */}
      <section id="survey" className={styles.surveySection}>
        <div className={styles.surveyContainer}>
          {!submitted ? (
            <>
              <div className={styles.formHeader}>
                <p className={styles.eyebrow}>
                  RIZ.NET COMMUNITY SURVEY
                </p>

                <h2 className={styles.formTitle}>
                  Bagikan pengalamanmu.
                </h2>

                <p className={styles.formDescription}>
                  Jawab pertanyaan berikut dengan jujur.
                  Pertanyaan bertanda wajib harus diisi.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className={styles.form}
              >
                {/* Question 01 */}
                <fieldset className={styles.fieldset}>
                  <legend className={styles.question}>
                    01. Bagaimana pengalamanmu menggunakan
                    layanan Riz.Net?
                  </legend>

                  <div className={styles.optionList}>
                    {experienceOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`${styles.option} ${
                          experience === option.value
                            ? styles.optionActive
                            : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="experience"
                          value={option.value}
                          checked={experience === option.value}
                          onChange={() =>
                            setExperience(option.value)
                          }
                          required
                        />

                        <span className={styles.optionContent}>
                          <span className={styles.optionTitle}>
                            {option.label}
                          </span>

                          <span className={styles.optionDescription}>
                            {option.description}
                          </span>
                        </span>

                        <span className={styles.optionIndicator} />
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={styles.separator} />

                {/* Question 02 */}
                <fieldset className={styles.fieldset}>
                  <legend className={styles.question}>
                    02. Seberapa puas kamu terhadap layanan kami?
                  </legend>

                  <div className={styles.satisfactionGrid}>
                    {satisfactionOptions.map((option) => (
                      <label
                        key={option.value}
                        className={`${styles.satisfactionOption} ${
                          satisfaction === option.value
                            ? styles.satisfactionActive
                            : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="satisfaction"
                          value={option.value}
                          checked={satisfaction === option.value}
                          onChange={() =>
                            setSatisfaction(option.value)
                          }
                          required
                        />

                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className={styles.separator} />

                {/* Question 03 */}
                <div className={styles.fieldset}>
                  <label
                    htmlFor="suggestion"
                    className={styles.question}
                  >
                    03. Apa saran atau masukan untuk Riz.Net?
                  </label>

                  <p className={styles.fieldDescription}>
                    Ceritakan apa yang perlu kami tingkatkan.
                    Pertanyaan ini opsional.
                  </p>

                  <textarea
                    id="suggestion"
                    value={suggestion}
                    onChange={(event) =>
                      setSuggestion(event.target.value)
                    }
                    maxLength={2000}
                    rows={5}
                    placeholder="Tuliskan pendapatmu di sini..."
                    className={styles.textarea}
                  />

                  <p className={styles.characterCount}>
                    {suggestion.length}/2000
                  </p>
                </div>

                {/* Privacy */}
                <div className={styles.privacy}>
                  <h3 className={styles.privacyTitle}>
                    Privasi dan pengelolaan data
                  </h3>

                  <p className={styles.privacyText}>
                    Riz.Net memproses jawaban survei untuk
                    evaluasi dan peningkatan layanan. Informasi
                    teknis seperti alamat IP dan informasi browser
                    dapat diproses untuk keamanan, pencegahan
                    penyalahgunaan, serta pengelolaan sistem
                    berdasarkan kebijakan privasi yang berlaku.
                  </p>

                  <p className={styles.privacyText}>
                    Informasi lokasi GPS hanya dikirim jika kamu
                    secara terpisah memilih fitur berbagi lokasi
                    dan memberikan izin melalui browser.
                    Berbagi GPS bukan persyaratan pengiriman survei.
                  </p>

                  <Link
                    href="/legal"
                    className={styles.privacyLink}
                  >
                    Lihat kebijakan dan informasi legal Riz.Net →
                  </Link>
                </div>

                {/* Optional GPS */}
                <div className={styles.locationPanel}>
                  <div>
                    <h3 className={styles.locationTitle}>
                      Berbagi lokasi GPS
                    </h3>

                    <p className={styles.locationDescription}>
                      Bantu kami memahami jangkauan wilayah layanan
                      dengan membagikan lokasi perangkatmu.
                      Fitur ini sepenuhnya opsional.
                    </p>

                    {gpsStatus && (
                      <p
                        role="status"
                        className={styles.locationStatus}
                      >
                        {gpsStatus}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleShareLocation}
                    disabled={
                      gpsLoading || gpsRequested.current || gpsShared
                    }
                    className={styles.locationButton}
                  >
                    {gpsLoading
                      ? 'Mengambil lokasi...'
                      : gpsShared
                        ? 'Lokasi dibagikan'
                        : 'Bagikan lokasi'}
                  </button>
                </div>

                {message && (
                  <p
                    role="alert"
                    className={styles.message}
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={styles.submitButton}
                >
                  {loading
                    ? 'Mengirim jawaban...'
                    : 'Kirim jawaban survei'}
                </button>

                <p className={styles.formFootnote}>
                  Dengan mengirim jawaban, kamu mengonfirmasi
                  bahwa informasi yang diberikan merupakan
                  pendapat berdasarkan pengalamanmu.
                </p>
              </form>
            </>
          ) : (
            <div className={styles.successPanel}>
              <p className={styles.eyebrow}>
                RIZ.NET COMMUNITY SURVEY
              </p>

              <h2 className={styles.successTitle}>
                Terima kasih.
                <span> Pendapatmu berarti.</span>
              </h2>

              <p className={styles.successDescription}>
                Jawaban surveimu telah berhasil diterima.
                Masukanmu menjadi bagian dari evaluasi dan
                peningkatan layanan Riz.Net.
              </p>

              <Link
                href="/"
                className={styles.primaryButton}
              >
                Kembali ke Riz.Net
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Enterprise Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Link href="/">
              Riz<span>.</span>Net
            </Link>
          </div>

          <p className={styles.footerDescription}>
            Community. Technology. Better experiences.
          </p>

          <div className={styles.footerLinks}>
            <Link href="/">Homepage</Link>
            <Link href="/legal">Legal Center</Link>
            <Link href="/legal">Privacy &amp; Policies</Link>
          </div>

          <div className={styles.footerBottom}>
            <span>
              © {new Date().getFullYear()} Riz.Net.
              All rights reserved.
            </span>

            <span>
              Official Community Survey
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
