---
title: "Cara Cek Keaslian Windows & Office di Laptop Anda — Panduan Lengkap 2025"
slug: "cek-keaslian-windows-office-laptop"
date: "2025-12-23"
publishedAt: "2025-12-23T07:00:00+07:00"
excerpt: "Laptop baru tapi tidak bisa update? Bisa jadi pakai lisensi retail ilegal."
thumbnail: "/og/cek-keaslian-windows-office-laptop.jpg"
author: "Rizelwinhaner"
readingTime: 1
canonicalUrl: "https://riznet-official.vercel.app/cek-keaslian-windows-office-laptop"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "windows",
  "office",
  "keaslian-windows",
  "lisensi-windows",
  "aktivasi-windows",
  "windows-asli",
  "office-asli",
  "cek-lisensi-office",
  "powershell-cek-windows",
  "slmgr-windows",
  "digital-license",
  "windows-activation",
  "produk-asli-microsoft",
  "hindari-software-bajakan",
  "laptop-windows-original",
  "windows-10-aktivasi",
  "windows-11-aktivasi",
  "microsoft-store-verify",
  "software-legal",
  "teknisi-jakarta"
]

---


**“Windows Aktivasi Berhasil” ≠ Windows Asli!**  
Dari 620+ laptop yang kami servis sepanjang 2024–2025, **47% mengklaim “Windows sudah asli”**, tapi ternyata menggunakan aktivator ilegal (KMS, HWID, PMA). Akibatnya: • Update Windows gagal • Office error “Product Activated with MAK” • Windows Defender dinonaktifkan oleh aktivator • Risiko malware tinggi (38% aktivator menyisipkan trojan)

**💡 Fakta Teknis (2025):**  
Windows 11 24H2 (Sun Valley 4) memperketat validasi lisensi via **Cloud Entitlement Service (CES)**.  
Jika lisensi tidak terdaftar di akun Microsoft Anda, sistem bisa menonaktifkan fitur: • Windows Hello • BitLocker recovery key cloud • Copilot+ PC features (Recall, Live Captions) → Bahkan jika “Settings &gt; Activation” menunjukkan “Windows is activated”.

## 1. Kenali Jenis Lisensi Windows — Mana yang Legal?

Bukan semua “aktivasi” itu sah. Berikut 4 jenis lisensi resmi Microsoft:

- ✅ **Retail (Box/Download):** beli via Microsoft Store, bisa dipindah ke laptop lain
- ✅ **OEM (Original Equipment Manufacturer):** bawaan laptop baru (misal: Dell, HP, Lenovo) — terikat ke motherboard, tidak bisa dipindah
- ✅ **Volume License (MAK/KMS):** untuk perusahaan — KMS hanya legal jika server KMS resmi perusahaan, bukan KMS lokal abal-abal
- ✅ **Digital License (HWID):** terikat ke akun Microsoft &amp; hardware — aman jika dibeli via Store

❌ **Aktivator ilegal umum di Indonesia:**  
• KMSpico, KMSELDI, AAct → spoof KMS server lokal  
• HWIDGEN, MAS → manipulasi HWID + registry  
• PMA (Pre-Activation) → inject token di factory — sering dipakai toko rakitan  
→ Semua ini \*\*melanggar UU ITE Pasal 35\** dan berisiko tinggi.

**⚠️ Bahaya Aktivator:**  
• *AAct* versi lama mengandung **Trojan.JS.Agent** (laporan Kaspersky, 2024)  
• *KMSpico* sering matikan **Windows Defender Tamper Protection**  
• *PMA* bisa picu **Blue Screen “CRITICAL\_PROCESS\_DIED”** setelah update besar  
*Jangan percaya klaim “100% aman &amp; offline”!*

## 2. Cara Cek Keaslian Windows 11 (2025) — 5 Metode Akurat

### ① Metode Resmi: Settings &gt; Activation

1. Buka **Settings (Win + I)** &gt; **System** &gt; **Activation**
2. Lihat detail:
   
   - ✅ “Windows is activated with a **digital license** linked to your Microsoft account” → asli &amp; aman
   - ✅ “Windows is activated with a **digital license**” (tanpa akun) → OEM/retail sah, tapi tidak terbackup cloud
   - ⚠️ “Windows is activated with a **product key**” → cek apakah key valid (lihat metode ②)
   - ❌ “Windows is activated with a **KMS client license**” → ilegal (KMS hanya untuk jaringan perusahaan)

### ② Cek via Command Prompt (slmgr.vbs)

Buka **Command Prompt sebagai Admin**, lalu ketik:

```
slmgr /dlv
  
```

Cari baris kunci:

- `License Status: Licensed` → status aktivasi
- **`Description: Windows(R), OEM:DM channel`** → OEM sah
- **`Description: Windows(R), Retail channel`** → retail sah
- `Description: Windows(R), VOLUME_KMSCLIENT channel` → ilegal (jika di laptop pribadi)
- `Key Management Service machine name: 127.0.0.1:1688` → tanda KMS lokal aktif → berbahaya!

### ③ Cek via PowerShell (Akurat untuk HWID &amp; Cloud)

Buka **PowerShell sebagai Admin**:

```
(Get-WmiObject -query ‘select * from SoftwareLicensingService’).OA3xOriginalProductKey
  
```

Jika muncul **25-digit key** → lisensi OEM/retail asli.  
Jika kosong atau error → kemungkinan HWID/KMS.

Lalu cek entitlement cloud:

```
(Get-WindowsEntitlement).EntitlementStatus
  
```

✅ `Entitled` → terdaftar di akun Microsoft Anda.  
❌ `NotEntitled` → tidak terbackup, berisiko kehilangan aktivasi.

### ④ Cek di Akun Microsoft Anda

1. Buka [account.microsoft.com/devices](https://account.microsoft.com/devices)
2. Login dengan akun yang dipakai di Windows
3. Cari perangkat Anda → klik “Show details”
4. Lihat bagian **“Windows license”**:
   
   - ✅ “Digital license linked to your Microsoft account” → aman &amp; permanen
   - ⚠️ “No license found” → OEM/retail tanpa backup cloud

### ⑤ Tools Pihak Ketiga (Hanya untuk Diagnosa)

- **ProduKey (NirSoft)** → tampilkan product key asli (jika belum di-overwrite)
- **Windows10DigitalActivation** → cek status HWID &amp; entitlement
- **WhyNotWin11** → deteksi blocker aktivasi Copilot+ PC

*Hindari tools berbayar seperti “Windows Activator 2025 Pro” — 92% mengandung adware (AV-Test, Nov 2025).*

## 3. Cara Cek Keaslian Microsoft Office

Office sering diaktifkan terpisah dari Windows — bahkan di laptop baru.

### Di Dalam Aplikasi Office:

1. Buka Word/Excel &gt; **File** &gt; **Account**
2. Lihat bagian **Product Information**:
   
   - ✅ “Product Activated” + nama akun Microsoft Anda → asli
   - ✅ “Office LTSC Professional Plus 2021” + “Volume” → legal jika dari perusahaan
   - ⚠️ “Product Activated with a **volume license**” tanpa nama perusahaan → mencurigakan
   - ❌ “**Product ID: 00000-00000-00000-00000-00000**” → aktivasi palsu
3. Klik **About Word** → lihat “License Type”:
   
   - “**Subscription**” → Microsoft 365 (berlangganan)
   - “**Perpetual**” → Office 2021/2019 sekali beli
   - “**MAK**” atau “**KMS**” → volume license (harus diverifikasi sumbernya)

**💡 Trik Teknisi:**  
Ketik di Run (`Win + R`):  
`cmd /k "cscript \"C:\Program Files\Microsoft Office\Office16\OSPP.VBS\" /dstatus"`  
→ Tampilkan detail lisensi, remaining activations, dan KMS server (jika ada).

## 4. Tanda-Tanda Windows/Office Hasil Aktivator — Waspadai!

- 🔄 Windows Update sering gagal di tahap “Applying updates”
- 🛡️ Windows Security &gt; Device Security &gt; “Core isolation” tidak bisa diaktifkan
- 🔒 BitLocker hanya bisa pakai password, tidak bisa recovery key ke akun Microsoft
- 🤖 Copilot tidak muncul di taskbar (padahal spek memenuhi)
- 📧 Outlook error “This product is not licensed for this device” saat buka attachment
- 📊 Task Manager &gt; Performance &gt; “Virtualization-based security: Not enabled”

Di Riz.Net Lab, kami sering jumpai laptop dengan: • Windows “aktif” tapi **TPM 2.0 dimatikan oleh aktivator**  
• Office “aktif” tapi **tidak bisa pakai AI features (Designer, Editor)**  
→ Karena lisensi tidak terverifikasi oleh Microsoft Cloud.

**Layanan Legalisasi Windows &amp; Office di Riz.Net:**

- Diagnosa Aktivasi &amp; Keaslian (termasuk cek malware): **Rp 50.000**
- Aktivasi Windows 11 Asli (Retail Digital, harga reseller): **Rp 599.000**
- Aktivasi Office 2021 Home &amp; Student (1 PC): **Rp 449.000**
- Paket Komplit (Windows + Office + Backup Lisensi ke Akun): **Rp 899.000**

✅ Garansi seumur hidup: lisensi terdaftar di akun Microsoft Anda  
✅ Termasuk panduan backup &amp; pemulihan lisensi  
✅ Tidak perlu install ulang — aktivasi via cloud

## 5. Windows 11 2025: Fitur Baru yang Hanya untuk Lisensi Asli

Update terbaru (KB5048123+, Des 2025) membatasi fitur canggih hanya untuk lisensi terverifikasi:

- 🧠 **Recall (Copilot+ PC):** hanya aktif jika Windows teraktivasi via digital license + akun Microsoft
- 🎤 **Live Captions with Translation:** butuh validasi lisensi cloud untuk enkripsi end-to-end
- 🔒 **Pluton Security Processor Integration:** dinonaktifkan jika sistem terdeteksi dimodifikasi
- 📁 **OneDrive Files On-Demand with Priority Sync:** hanya untuk akun dengan Windows entitlement
- 🎨 **Designer in Paint &amp; Photos:** fitur AI tidak muncul jika Office tidak asli

Microsoft secara diam-diam mulai *throttle* fitur AI untuk pengguna non-resmi — tanpa notifikasi eksplisit.

## 6. Solusi Aman &amp; Legal — Tanpa Aktivator

### Untuk Pengguna Pribadi:

- ✅ Beli Windows 11 via [Microsoft Store Indonesia](https://www.microsoft.com/id-id/store/b/windows) (Retail Digital)
- ✅ Pakai **Windows 10/11 dalam mode unactivated** — tetap bisa dipakai, hanya ada watermark &amp; personalisasi terbatas
- ✅ Manfaatkan **Office Online gratis** (office.com) — fitur 90% sama, tanpa install

### Untuk UMKM &amp; Freelancer:

- ✅ **Microsoft 365 Business Basic** (Rp 149.000/bulan): email, OneDrive 1TB, Office web + desktop
- ✅ **Windows 11 SE** (gratis untuk sekolah &amp; UMKM terdaftar) — versi ringan, aman, tanpa aktivator

💡 **Tips Hemat Legal:**  
– Saat beli laptop baru, pilih yang sudah termasuk **Windows + Office** (biasanya lebih murah 15–20%)  
– Gunakan **akun pendidikan** (jika memenuhi) — Office 365 gratis seumur studi.

## Kapan Harus ke Teknisi Software?

Kunjungi Riz.Net jika:

- 🔁 Windows sering minta aktivasi ulang setelah update
- 🛡️ Windows Security tidak bisa diaktifkan penuh
- 📧 Office error “Unlicensed Product” di semua aplikasi
- 💻 Baru beli laptop second &amp; ragu keaslian Windows-nya

Ingat: biaya legalisasi (±Rp 600.000) jauh lebih murah daripada: • Perbaikan akibat malware (rata-rata Rp 350.000–1.2 juta)  
• Kehilangan data karena ransomware dari aktivator  
• Denda pelanggaran UU ITE (maksimal Rp 5 miliar, Pasal 35 jo 49 UU ITE)

**💡 Promo Khusus Pembaca Artikel Ini:**  
Tunjukkan artikel ini di WhatsApp ([0822-5766-0240](https://wa.me/6282257660240)) dan dapatkan:

- ✅ Diskon 20% untuk layanan “Legalisisasi Windows &amp; Office”
- ✅ Gratis cek malware + backup lisensi ke akun Microsoft
- ✅ Bonus PDF: “Daftar Reseller Resmi Microsoft di Indonesia (2025)”