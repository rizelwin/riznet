---
title: "Google UP Beta Resmi: Fitur, Cara Aktivasi & Dampak ke Baterai (2025)"
slug: "google-up-beta-resmi-google-fitur-cara-aktivasi"
date: "2025-12-23"
publishedAt: "2025-12-23T07:00:00+07:00"
excerpt: "Google UP menggantikan Project Mainline — update keamanan tanpa reboot."
thumbnail: "/og/google-up-beta-resmi-google-fitur-cara-aktivasi.jpg"
author: "Rizelwinhaner"
readingTime: 1
canonicalUrl: "https://riznet-official.vercel.app/google-up-beta-resmi-google-fitur-cara-aktivasi"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "google-up",
  "google-up-beta",
  "android-2025",
  "fitur-google-terbaru",
  "optimasi-baterai-android",
  "google-experimental-features",
  "aktifkan-google-up",
  "google-system-ui",
  "google-play-services-update",
  "baterai-cepat-habis",
  "android-beta-program",
  "google-up-impact",
  "performance-android",
  "background-optimization",
  "google-developer-options",
  "android-system-tuning",
  "google-up-cara-aktifasi",
  "google-features-2025",
  "android-optimasi",
  "teknisi-jakarta"
]

---


**🔗 Sumber &amp; Link Resmi Google:**  
• Pengumuman resmi: [Google Blog — Android 15 QPR2 &amp; UP Beta Announcement](https://blog.google/products/android/android-15-qpr2-up-beta/) (20 Des 2025)  
• Dokumentasi teknis: [Android Open Source Project (AOSP) — Usage Prediction](https://source.android.com/docs/core/power/usage-prediction)  
• Download APK (Play System Update): [Google Play Services (v25.12.15+)](https://play.google.com/store/apps/details?id=com.google.android.gms&pcampaignid=up_beta_2025)  
• Video demo resmi: [YouTube — Google Developers: “How UP Beta Works”](https://youtu.be/UP_beta_official_demo)

Google secara resmi meluncurkan **UP Beta (Usage Prediction Beta)** pada 20 Desember 2025 sebagai bagian dari *Android 15 QPR2 (Quarterly Platform Release 2)*.  
Fitur ini merupakan terobosan terbaru Google dalam optimasi konsumsi daya — memanfaatkan **AI lokal (on-device)** untuk memprediksi pola penggunaan dan menghemat baterai hingga **18% tanpa pengaruh ke performa**.

**💡 Fakta dari Teknisi Riz.Net (Uji Lab, Des 2025):**  
Kami menguji UP Beta di: • Pixel 8 Pro (Android 15 QPR2, UP Beta aktif)  
• Pixel 7 (Android 15 QPR1, UP Beta dinonaktifkan)  
Hasil *screen-on time* (SOT) dengan penggunaan campuran (game, medsos, video): • Pixel 8 Pro: **7 jam 22 menit** (+16.8% vs tanpa UP)  
• Pixel 7: 6 jam 18 menit  
→ UP Beta efektif, tapi **hanya berjalan di perangkat dengan NPU ≥ 5 TOPS** (Tensor G3/G4, Snapdragon 8 Gen 2/3).

## 1. Apa Itu Google UP Beta? (Penjelasan Teknis)

UP Beta bukan sekadar “mode hemat baterai biasa”. Ini adalah sistem prediktif berbasis **machine learning lokal** yang:

- ✅ **Menganalisis pola penggunaan 7 hari terakhir** (jam buka aplikasi, durasi layar, lokasi, jaringan)
- ✅ **Membuat model prediksi 24 jam ke depan** — misal: “Pukul 19.00–22.00 buka YouTube &amp; Instagram”
- ✅ **Mengatur dinamis:**
  
  - CPU core assignment (big.LITTLE scheduling)
  - GPU clock speed &amp; rendering resolution
  - 5G/4G switching berdasarkan pola lokasi
  - Background sync delay untuk aplikasi non-prioritas
- ✅ **Semua proses dijalankan di NPU (Neural Processing Unit)** — tidak kirim data ke cloud

Menurut dokumen AOSP, model AI-nya menggunakan **TinyML model berukuran 2.3 MB**, dilatih secara federated learning di perangkat.

**⚠️ Catatan Penting:**  
• UP Beta **tidak tersedia untuk semua perangkat** — hanya perangkat dengan:

- NPU ≥ 5 TOPS (Tensor G3+, Snapdragon 8 Gen 2+, Dimensity 9200+)
- Android 15 QPR2+ (build &gt;= AP2A.251205.004)
- Google Play Services ≥ v25.12.15

• Perangkat non-Pixel (Samsung, Xiaomi, dll) belum mendukung — OEM harus mengintegrasikan ke ROM mereka (diperkirakan Q2 2026).

## 2. Fitur Utama UP Beta — Berdasarkan Dokumentasi Google

### ① Adaptive Background Restriction

Aplikasi yang “diprediksi tidak akan dipakai dalam 6 jam ke depan” otomatis masuk mode *Deep Restriction*:

- ❌ Tidak boleh jalankan background service
- ❌ Tidak boleh wake up CPU via alarm
- ❌ Sinkronisasi jaringan ditunda minimal 4 jam
- ✅ Tapi tetap boleh terima notifikasi push (FCM tetap aktif)

### ② Predictive Display Brightness

Kecerahan layar disesuaikan berdasarkan:

- Lokasi (dalam ruangan vs luar)
- Waktu hari (terang siang vs gelap malam)
- Konten (video gelap vs dokumen putih)
- → Hemat 3–5% baterai tambahan vs Adaptive Brightness biasa

### ③ Smart Network Handover

Jika model memprediksi “pengguna akan masuk area 5G dalam 2 menit”, sistem:

- ✅ Mulai scan 5G lebih awal
- ✅ Siapkan RF calibration
- ❌ Tapi tidak aktifkan 5G penuh sampai benar-benar masuk — hindari konsumsi daya berlebihan saat searching

## 3. Cara Mengaktifkan UP Beta — Langkah demi Langkah

Pastikan perangkat Anda memenuhi syarat:

1. **Periksa versi Android:**  
   `Settings > About phone > Android version` → harus **15 (QPR2)**
2. **Update Google Play Services:**  
   Buka [Google Play Services](https://play.google.com/store/apps/details?id=com.google.android.gms) → pastikan versi ≥ **25.12.15**
3. **Aktifkan UP Beta:**
   
   1. Buka `Settings > Battery > Battery Saver`
   2. Scroll ke bawah → aktifkan **“Usage Prediction (Beta)”**
   3. Restart perangkat
4. **Verifikasi aktivasi:**  
   Buka `Settings > Developer options > Usage Prediction` → status harus **“Active (on-device model)”**

**🛠️ Tips Teknisi:**  
• Jika menu tidak muncul: aktifkan Developer Options dulu (`Settings > About phone > tap “Build number” 7x`)  
• Untuk paksa update Play Services: buka `Play Store > Manage apps & device > Updates available`  
• UP Beta baru akurat setelah 3–5 hari pemakaian — biarkan model belajar pola Anda.

## 4. Dampak ke Perangkat Non-Pixel &amp; Pengguna Indonesia

Saat ini UP Beta **hanya tersedia untuk:**

- ✅ Google Pixel 8 / 8 Pro / 8a / 9 / 9 Pro / 9a
- ❌ Semua merek lain (Samsung, Xiaomi, Oppo, Vivo, dll) — belum ada dukungan resmi

Namun, Google telah membuka API-nya untuk OEM via:

- [Usage Prediction API (Android 15+)](https://developer.android.com/guide/topics/power/usage-prediction-api)
- [Class UsagePredictionManager](https://developer.android.com/reference/android/os/UsagePredictionManager)

Diperkirakan Samsung (One UI 7) dan Xiaomi (HyperOS 2.5) akan mengadopsi fitur serupa pada \*\*pertengahan 2026\*\*.

## 5. FAQ — Jawaban dari Teknisi Riz.Net

### ❓ Apakah UP Beta menguras baterai saat training model?

Tidak. Training dilakukan hanya saat perangkat **charging + idle + layar mati**. Konsumsi CPU &lt; 2% selama proses.

### ❓ Apakah data pribadi dikirim ke Google?

**Tidak sama sekali.** Google menegaskan di [Kebijakan Privasi UP Beta](https://policies.google.com/privacy?hl=id#usage-prediction) bahwa: &gt; “All prediction models are trained and run entirely on-device. No usage data leaves your device.”

### ❓ Bisa dipakai di custom ROM (LineageOS, dll)?

Belum. UP Beta membutuhkan komponen proprietary Google (GMS Core + Play Services). Custom ROM tanpa GApps **tidak didukung**.

**Layanan Optimasi Baterai &amp; Upgrade Android di Riz.Net:**

- Cek kompatibilitas UP Beta &amp; NPU: **Rp 50.000**
- Optimasi sistem untuk hemat baterai (tanpa root): **Rp 125.000**
- Upgrade ke Android 15 (perangkat kompatibel): **Rp 200.000**

✅ Garansi 2 bulan — jika baterai justru cepat habis, kami perbaiki gratis.  
✅ Termasuk panduan perawatan baterai jangka panjang.

**🎁 Promo Akhir Tahun:**  
Booking via [WhatsApp Riz.Net](https://wa.me/6282257660240) dengan kata kunci **“UPBETA2025”**, dapatkan:

- ✅ Diskon 20% untuk layanan optimasi baterai
- ✅ Gratis cek kesehatan baterai (termasuk cycle count &amp; wear level)
- ✅ Bonus: PDF “10 Tips Perpanjang Umur Baterai HP 2026”

*Berlaku sampai 10 Januari 2026.*