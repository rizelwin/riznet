"use client";

import { FormEvent, useState } from "react";
import styles from "./survey.module.css";

type Answers = {
  experience: string;
  frequency: string;
  priority: string;
  feedback: string;
  contact: string;
  consent: boolean;
};

const initial: Answers = {
  experience: "",
  frequency: "",
  priority: "",
  feedback: "",
  contact: "",
  consent: false,
};

export default function SurveyClient() {
  const [answers, setAnswers] = useState<Answers>(initial);
  const [submitted, setSubmitted] = useState(false);
  const update = <K extends keyof Answers>(key: K, value: Answers[K]) =>
    setAnswers((current) => ({ ...current, [key]: value }));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (answers.consent) setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className={styles.page}>
        <div className={styles.shell}>
          <Header />
          <section className={styles.success} aria-live="polite">
            <div className={styles.successIcon}>✓</div>
            <p className={styles.eyebrow}>TERIMA KASIH</p>
            <h1>Terima kasih atas masukan Anda.</h1>
            <p>Ini adalah demo antarmuka. Jawaban belum dikirim atau disimpan ke server.</p>
            <button className={styles.primary} onClick={() => { setAnswers(initial); setSubmitted(false); }}>Kembali ke survei</button>
          </section>
          <Footer />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <Header />
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>RIZNET INSIGHTS · 2027</p>
            <h1>Suara Anda membantu membentuk pengalaman digital yang lebih baik.</h1>
            <p className={styles.heroText}>
              Luangkan sekitar dua menit untuk membagikan pendapat. Survei ini dikelola oleh RizNet dan bukan program resmi GoPay, DANA, atau penyedia layanan pembayaran lainnya.
            </p>
            <div className={styles.meta}><span>● Survei sukarela</span><span>± 2 menit</span><span>5 pertanyaan</span></div>
          </div>
          <div className={styles.art} aria-hidden="true">
            <div className={styles.artOrb} />
            <div className={styles.artCard}><small>YOUR VOICE</small><div className={styles.bars}><i /><i /><i /><i /><i /></div><strong>Insight<br />starts here.</strong><small>RIZNET / RESEARCH</small></div>
            <span className={styles.artBadge}>01 — 05</span>
          </div>
        </section>

        <div className={styles.grid}>
          <aside className={styles.sidebar}>
            <p className={styles.sideEyebrow}>ABOUT THIS SURVEY</p>
            <h2>Masukan nyata. Perbaikan nyata.</h2>
            <p>Kami ingin memahami kebiasaan, kebutuhan, dan prioritas pengguna saat mengakses layanan digital.</p>
            <div className={styles.rule} />
            <div className={styles.point}><b>01</b><div><strong>Terbuka</strong><small>Tujuan survei dijelaskan dengan jelas.</small></div></div>
            <div className={styles.point}><b>02</b><div><strong>Sukarela</strong><small>Anda bebas berhenti kapan saja.</small></div></div>
            <div className={styles.point}><b>03</b><div><strong>Minimal</strong><small>Jangan masukkan PIN, OTP, atau kata sandi.</small></div></div>
          </aside>

          <section className={styles.panel}>
            <div className={styles.panelHead}><div><p className={styles.eyebrow}>QUESTIONNAIRE</p><h2>Ceritakan pengalaman Anda</h2></div><span>01 <i>/</i> 05</span></div>
            <form onSubmit={submit}>
              <fieldset className={styles.fieldset}>
                <legend>1. Bagaimana pengalaman Anda menggunakan layanan digital sehari-hari?</legend>
                <div className={styles.options}>{["Sangat baik", "Baik", "Cukup", "Perlu ditingkatkan"].map((v) => <label className={styles.option} key={v}><input type="radio" name="experience" required checked={answers.experience === v} onChange={() => update("experience", v)} /><span>{v}</span></label>)}</div>
              </fieldset>
              <fieldset className={styles.fieldset}>
                <legend>2. Seberapa sering Anda menggunakan layanan digital?</legend>
                <div className={styles.options}>{["Setiap hari", "Beberapa kali seminggu", "Beberapa kali sebulan", "Jarang"].map((v) => <label className={styles.option} key={v}><input type="radio" name="frequency" required checked={answers.frequency === v} onChange={() => update("frequency", v)} /><span>{v}</span></label>)}</div>
              </fieldset>
              <fieldset className={styles.fieldset}>
                <legend>3. Hal apa yang paling penting bagi Anda?</legend>
                <div className={styles.options}>{["Keamanan dan privasi", "Kemudahan penggunaan", "Kecepatan layanan", "Informasi yang jelas"].map((v) => <label className={styles.option} key={v}><input type="radio" name="priority" required checked={answers.priority === v} onChange={() => update("priority", v)} /><span>{v}</span></label>)}</div>
              </fieldset>
              <div className={styles.field}><label htmlFor="feedback">4. Apa saran atau masukan Anda? <em>Opsional</em></label><textarea id="feedback" rows={4} maxLength={700} placeholder="Tuliskan masukan Anda di sini..." value={answers.feedback} onChange={(e) => update("feedback", e.target.value)} /><small>Maksimal 700 karakter. Jangan sertakan data rahasia.</small></div>
              <div className={styles.field}><label htmlFor="contact">5. Email untuk dihubungi <em>Opsional</em></label><input id="contact" type="email" autoComplete="email" placeholder="nama@email.com" value={answers.contact} onChange={(e) => update("contact", e.target.value)} /><small>Isi hanya jika Anda bersedia dihubungi oleh RizNet.</small></div>
              <label className={styles.consent}><input type="checkbox" checked={answers.consent} onChange={(e) => update("consent", e.target.checked)} required /><span>Saya memahami survei ini dikelola oleh RizNet, bersifat sukarela, dan bukan promosi resmi penyedia dompet digital. Saya setuju mengirim jawaban yang saya isi.</span></label>
              <button className={styles.primary} type="submit" disabled={!answers.consent}>Kirim jawaban <span>→</span></button>
              <p className={styles.note}>Versi awal ini hanya menampilkan alur survei di browser. Jawaban belum dikirim atau disimpan ke server.</p>
            </form>
          </section>
        </div>
        <Footer />
      </div>
    </main>
  );
}

function Header() {
  return <header className={styles.header}><a className={styles.brand} href="/" aria-label="RizNet"><span className={styles.brandMark}>R</span><span>Riz<span>Net</span></span></a><span className={styles.headerTag}>INDEPENDENT SURVEY</span></header>;
}

function Footer() {
  return <footer className={styles.footer}><span>© {new Date().getFullYear()} RizNet. All rights reserved.</span><span>Independent survey portal · Built for better digital experiences</span></footer>;
}
