'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import styles from './survey.module.css';

import { recordSurveyPageView } from '@/lib/actions/visitor-actions';
import { submitSurvey } from '@/lib/actions/survey-response-actions';

type Experience = 'sangat_baik' | 'baik' | 'cukup' | 'kurang';

type Satisfaction =
  | 'sangat_puas'
  | 'puas'
  | 'netral'
  | 'tidak_puas';

const experienceOptions: {
  value: Experience;
  label: string;
  description: string;
}[] = [
  {
    value: 'sangat_baik',
    label: 'Sangat baik',
    description: 'Website mudah digunakan dan berjalan dengan baik.',
  },
  {
    value: 'baik',
    label: 'Baik',
    description: 'Secara keseluruhan pengalaman saya menyenangkan.',
  },
  {
    value: 'cukup',
    label: 'Cukup',
    description: 'Masih ada beberapa bagian yang perlu ditingkatkan.',
  },
  {
    value: 'kurang',
    label: 'Kurang',
    description: 'Saya mengalami kesulitan saat menggunakan website.',
  },
];

const satisfactionOptions: {
  value: Satisfaction;
  label: string;
}[] = [
  { value: 'sangat_puas', label: 'Sangat puas' },
  { value: 'puas', label: 'Puas' },
  { value: 'netral', label: 'Biasa saja' },
  { value: 'tidak_puas', label: 'Tidak puas' },
];

export default function SurveyClient() {
  const pageViewRecorded = useRef(false);

  const [experience, setExperience] = useState<Experience | ''>('');
  const [satisfaction, setSatisfaction] = useState<Satisfaction | ''>('');
  const [suggestion, setSuggestion] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState('');

  // Catat kunjungan secara otomatis ketika halaman dibuka.
  useEffect(() => {
    if (pageViewRecorded.current) return;

    pageViewRecorded.current = true;

    void recordSurveyPageView({}).catch((error) => {
      console.error('[Survey] Page view tracking error:', error);
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!experience || !satisfaction || loading) {
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const result = await submitSurvey({
        experience,
        satisfaction,
        suggestion: suggestion.trim(),
      });

      if (!result.success) {
        setMessage(result.message);
        return;
      }

      setSubmitted(true);
      setMessage(result.message);
    } catch (error) {
      console.error('[Survey] Submit error:', error);
      setMessage('Terjadi kesalahan. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.page}>
      <nav className={styles.navigation}>
        <div className={styles.navInner}>
          <Link href="/" className={styles.brand} aria-label="RizNet Homepage">
            <span className={styles.brandLogo}>RN</span>
            <span className={styles.brandName}>RizNet</span>
          </Link>

          <Link href="/" className={styles.homeLink}>
            Kembali ke beranda
          </Link>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>RIZNET WEBSITE EXPERIENCE</span>

          <h1>
            Bantu kami membuat
            <span> RizNet lebih baik.</span>
          </h1>

          <p>
            Ceritakan pengalamanmu menggunakan website RizNet.
            Masukanmu membantu kami meningkatkan tampilan, performa,
            dan kemudahan penggunaan.
          </p>
        </div>
      </section>

      <section className={styles.formSection}>
        {submitted ? (
          <div className={styles.successPanel}>
            <div className={styles.successIcon} aria-hidden="true">
              ✓
            </div>

            <span className={styles.eyebrow}>SURVEI TERKIRIM</span>

            <h2>Terima kasih!</h2>

            <p>
              Masukanmu telah berhasil dikirim. Terima kasih telah
              membantu perkembangan website RizNet.
            </p>

            <Link href="/" className={styles.submitButton}>
              Kembali ke RizNet
            </Link>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formHeading}>
              <span className={styles.eyebrow}>WE VALUE YOUR FEEDBACK</span>
              <h2>Bagikan pengalamanmu</h2>
              <p>
                Isi beberapa pertanyaan berikut. Prosesnya hanya membutuhkan
                waktu singkat.
              </p>
            </div>

            <fieldset className={styles.question}>
              <legend>
                <span className={styles.questionNumber}>01</span>
                Bagaimana pengalamanmu menjelajahi website RizNet?
              </legend>

              <div className={styles.options}>
                {experienceOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`${styles.option} ${
                      experience === option.value ? styles.optionSelected : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="experience"
                      value={option.value}
                      checked={experience === option.value}
                      onChange={() => setExperience(option.value)}
                      required
                    />

                    <span className={styles.optionContent}>
                      <strong>{option.label}</strong>
                      <small>{option.description}</small>
                    </span>

                    <span className={styles.radioMark} aria-hidden="true" />
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={styles.question}>
              <legend>
                <span className={styles.questionNumber}>02</span>
                Seberapa puas kamu dengan tampilan dan kemudahan penggunaan
                website?
              </legend>

              <div className={styles.options}>
                {satisfactionOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`${styles.option} ${
                      satisfaction === option.value
                        ? styles.optionSelected
                        : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="satisfaction"
                      value={option.value}
                      checked={satisfaction === option.value}
                      onChange={() => setSatisfaction(option.value)}
                      required
                    />

                    <span className={styles.optionContent}>
                      <strong>{option.label}</strong>
                    </span>

                    <span className={styles.radioMark} aria-hidden="true" />
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.question}>
              <label htmlFor="suggestion">
                <span className={styles.questionNumber}>03</span>
                Apa yang ingin kamu tingkatkan dari website RizNet?
                <span className={styles.optional}>Opsional</span>
              </label>

              <textarea
                id="suggestion"
                name="suggestion"
                value={suggestion}
                onChange={(event) => setSuggestion(event.target.value)}
                placeholder="Tulis saran tentang desain, kecepatan, navigasi, tampilan mobile, atau fitur website..."
                maxLength={2000}
                rows={5}
              />

              <div className={styles.characterCount}>
                {suggestion.length}/2000
              </div>
            </div>

            <div className={styles.privacy}>
              <span className={styles.privacyIcon} aria-hidden="true">
                ◈
              </span>

              <p>
                Informasi teknis kunjungan website dapat dicatat secara
                otomatis untuk keamanan dan analisis layanan. Jawaban survei
                hanya dikirim ketika kamu menekan tombol kirim. Baca{' '}
                <Link href="/legal">Legal Center</Link> untuk informasi
                selengkapnya.
              </p>
            </div>

            {message && (
              <p className={styles.message} role="alert">
                {message}
              </p>
            )}

            <button
              type="submit"
              className={styles.submitButton}
              disabled={!experience || !satisfaction || loading}
            >
              {loading ? 'Mengirim jawaban...' : 'Kirim jawaban'}
              {!loading && <span aria-hidden="true"> →</span>}
            </button>

            <p className={styles.formNote}>
              Jawabanmu membantu kami mengembangkan RizNet.
            </p>
          </form>
        )}
      </section>

      <footer className={styles.footer}>
        <Link href="/" className={styles.footerBrand}>
          <span className={styles.brandLogo}>RN</span>
          <span>RizNet</span>
        </Link>

        <div className={styles.footerLinks}>
          <Link href="/">Homepage</Link>
          <Link href="/legal">Legal Center</Link>
        </div>

        <p>© {new Date().getFullYear()} RizNet. All rights reserved.</p>
      </footer>
    </main>
  );
}
