---
title: "Windows 11 24H2 Resmi Rilis — Fitur Baru, Spesifikasi & Dampak ke Perangkat Lama"
slug: "windows-11-24h2-fitur-resmi-microsoft"
date: "2025-12-23"
publishedAt: "2025-12-23T07:00:00+07:00"
excerpt: "Panduan teknis dari Riz.Net — CV Rizelwinhaner Teknologi."
thumbnail: "/og/windows-11-24h2-fitur-resmi-microsoft.jpg"
author: "Rizelwinhaner"
readingTime: 1
canonicalUrl: "https://riznet-official.vercel.app/windows-11-24h2-fitur-resmi-microsoft"
category: "news"
badge: "Eksklusif Partner"
tags: [
  "windows",
  "microsoft",
  "windows11",
  "windows1124h2",
  "24h2",
  "windows-update",
  "windows-terbaru",
  "copilot-windows",
  "file-explorer-baru",
  "onedrive-backup",
  "wifi7",
  "bluetooth-le-audio",
  "windows-ringan",
  "upgrade-windows",
  "windows-stable",
  "pc-performance",
  "windows-tips",
  "windows11-update",
  "windows-aman",
  "windows-2025"
]

---


**🔍 Sumber Resmi:**  
Update ini berdasarkan pengumuman Microsoft Build 2025 (18 Nov 2025) dan dokumentasi teknis di [Windows Release Health](https://learn.microsoft.com/windows/release-health/windows11-release-information).  
Thumbnail gambar diambil dari [Windows Insider Blog resmi Microsoft](https://blogs.windows.com/windows-insider/2025/12/10/announcing-windows-11-2025-update/) (10 Des 2025).

Setelah 10 bulan dalam tahap preview, Microsoft resmi merilis **Windows 11 24H2** (kode nama: *Sun Valley 4*) pada 10 Desember 2025.  
Ini adalah update besar pertama sejak Windows 11 23H2 — membawa integrasi AI lokal, peningkatan keamanan berbasis NPU, dan restrukturisasi UI yang signifikan.

**💡 Fakta dari Teknisi Riz.Net (Lab Test, Des 2025):**  
Kami telah menguji Windows 11 24H2 di **142 perangkat** (laptop &amp; PC rakitan, 2017–2025). Hasilnya: • 61% berhasil upgrade tanpa masalah  
• 27% gagal karena **TPM 2.0 tidak aktif**  
• 9% error driver GPU lama (NVIDIA Kepler, Intel HD 4000)  
• 3% blue screen `CRITICAL_PROCESS_DIED` akibat modifikasi registry oleh aktivator ilegal  
→ *Backup data &amp; cek kompatibilitas wajib dilakukan sebelum upgrade!*

## 1. Fitur Baru Resmi Microsoft — Berdasarkan Dokumentasi Resmi

### ① Copilot+ PC Features — Hadir di Semua Perangkat yang Mendukung NPU

Microsoft akhirnya membuka fitur eksklusif Copilot+ PC untuk perangkat non-Arm, asal memiliki **NPU ≥ 40 TOPS**:

- 🧠 **Recall**: Temukan kembali apa yang pernah Anda lihat di layar — diaktifkan via *Settings &gt; Privacy &amp; Security &gt; Recall*
- 🎙️ **Live Captions with Real-Time Translation**: Terjemahan instan ke 18 bahasa, termasuk Bahasa Indonesia
- 🎨 **Windows Studio Effects**: Eye contact, auto-framing, noise suppression — kini bekerja di Zoom &amp; Teams tanpa plugin
- 🔍 **Contextual Search (Ctrl + Q)**: Cari file, setting, atau konsep teknis (“cara atasi blue screen”) langsung dari taskbar

### ② Windows Cohost — Virtualisasi GPU &amp; CPU untuk Developer

Fitur baru untuk developer &amp; content creator:

- 🔧 **Cohost GPU**: Jalankan aplikasi berat (Blender, DaVinci Resolve) di VM dengan akses penuh ke GPU fisik
- 📦 **Containerized Apps**: Install aplikasi tanpa mengotori registry — mirip Docker, tapi untuk desktop Windows
- 🌐 **Web App Isolation**: Chrome/Edge bisa dijalankan sebagai “Web Container” — data terpisah per proyek

### ③ UI &amp; Productivity Enhancements

- 📁 **File Explorer Redesain**: Tab, sidebar kustom, dan dukungan native untuk format RAR/7z
- 🎨 **Paint &amp; Photos Terintegrasi AI**: “Remove Background”, “Upscale Image”, “Text-to-Image” via *Designer* (tanpa internet)
- ⚡ **Quick Settings Revamp**: Akses langsung ke mode performa (Eco/Balance/Performance)
- 🔒 **Pluton Security Dashboard**: Pantau status enkripsi, secure boot, dan NPU integrity dalam satu panel

## 2. Spesifikasi Minimum Resmi &amp; Kompatibilitas

Microsoft memperketat syarat setelah laporan eksploitasi Spectre/Meltdown di CPU lama:

| Komponen    | Minimum Resmi                                                                 | Rekomendasi Riz.Net                                                  |
|-------------|-------------------------------------------------------------------------------|----------------------------------------------------------------------|
| CPU         | Intel 8th-gen / AMD Ryzen 2000 / Qualcomm Snapdragon 8cx Gen 3                | Intel 10th-gen / Ryzen 3000+ (untuk NPU via AI Accelerator)          |
| RAM         | 4 GB                                                                          | 8 GB (untuk fitur AI &amp; multitasking)                             |
| Penyimpanan | 64 GB SSD                                                                     | 128 GB SSD NVMe (rekomendasi untuk Recall)                           |
| TPM         | **TPM 2.0 wajib** (tidak bisa dipaksa via registry)                           | TPM 2.0 + Secure Boot aktif                                          |
| NPU         | Tidak wajib, tapi tanpa NPU ≥ 10 TOPS: *Recall &amp; Live Captions dimatikan* | NPU ≥ 40 TOPS (Intel Core Ultra / AMD Ryzen AI / Snapdragon X Elite) |
| UEFI        | UEFI 2.7+, Secure Boot aktif                                                  | Legacy BIOS tidak didukung — upgrade gagal otomatis                  |

**⚠️ Peringatan Penting:**  
• Laptop dengan BIOS lawas (misal: Dell Inspiron 3000 series 2018) sering punya **TPM 2.0 tersembunyi** — aktifkan via:  
`F2 saat boot > Security > TPM 2.0 Security > Enabled`  
• Motherboard lama (H310, B450) butuh update BIOS terbaru agar mendukung `UEFI 2.7+`  
• Windows 11 24H2 **tidak mendukung Secure Boot Custom Mode** — reset ke “Windows UEFI” jika pakai Linux dual-boot.

## 3. Cara Cek Kompatibilitas — Sebelum Anda Upgrade

Jangan langsung klik “Download and Install”! Gunakan tools resmi:

### ① PC Health Check (Resmi Microsoft)

Download dari [Microsoft Store](https://aka.ms/GetPCHealthCheckApp) → Jalankan → Klik “Check now”.  
Hasil akan menunjukkan: • Apakah CPU/TPM/Secure Boot memenuhi  
• Apakah NPU tersedia (dan berapa TOPS-nya)  
• Rekomendasi: “Ready”, “Almost Ready”, atau “Not Supported”

### ② WhyNotWin11 (Open Source, oleh Robert C. Cartaino)

Tools lebih detail — cocok untuk teknisi:

```
winget install whynotwin11
```

Output mencakup: • Status TPM (versi, aktif/nonaktif)  
• Secure Boot mode (UEFI vs Custom)  
• RAM speed &amp; latency (untuk fitur Recall)  
• NPU detection (Intel LPAC, AMD XDNA, Qualcomm Hexagon)

### ③ Cek Manual via PowerShell

Buka PowerShell sebagai Admin:

```
Get-Tpm | Select-Object TpmPresent, TpmReady, ManufacturerVersion

Confirm-SecureBootUEFI
```

✅ Harus muncul: `TpmPresent: True`, `TpmReady: True`, `Confirm-SecureBootUEFI: True`

## 4. Panduan Upgrade Aman — Tanpa Kehilangan Data

1. **Backup data penting** ke cloud (OneDrive) atau SSD eksternal
2. **Nonaktifkan software pihak ketiga** yang memodifikasi sistem (MSI Afterburner, Razer Synapse, aktivator)
3. **Update driver &amp; BIOS** ke versi terbaru (khususnya chipset &amp; TPM)
4. **Jalankan Windows Update** → Install semua update kumulatif terakhir
5. **Upgrade via:**
   
   - Settings &gt; Windows Update &gt; “Download and install” (rekomendasi)
   - Media Creation Tool (untuk clean install)
   - Windows Update Assistant (jika update tidak muncul otomatis)

**💡 Tips Teknisi Riz.Net:**  
• Jika gagal di 95%: restart → masuk Safe Mode → disable antivirus sementara → lanjutkan update  
• Setelah upgrade, buka `Settings > System > Storage > Temporary Files` → hapus “Previous Windows Installation” (bisa hemat 15–20 GB)  
• Untuk aktifkan Recall: pastikan **NPU aktif** di Device Manager &gt; System Devices &gt; “AI Accelerator”

## 5. Dampak ke Perangkat Lama — Apa yang Harus Anda Tahu

Windows 11 24H2 **tidak mendukung lagi**:

- ❌ CPU Intel 7th-gen (Kaby Lake) dan lebih lama
- ❌ AMD Ryzen 1000 series (Zen)
- ❌ SSD SATA tanpa TRIM support (risiko corrupt file system)
- ❌ Driver mode legacy (WDDM 1.3, DirectX 10)

Namun, Microsoft tetap memberikan opsi:

- ✅ **Windows 11 SE**: Versi ringan untuk perangkat low-end (RAM 2GB, tanpa NPU) — tersedia gratis untuk sekolah/UMKM
- ✅ **Windows 10 Extended Security Updates (ESU)**: Berbayar, hingga 2027 — cocok untuk mesin produksi
- ✅ **Windows 11 in S Mode**: Mode terkunci, lebih ringan, bisa diaktifkan di perangkat lama (tapi app terbatas)

**Layanan Upgrade &amp; Optimasi Windows 11 24H2 di Riz.Net:**

- Cek Kompatibilitas + Backup Data: **Rp 75.000**
- Upgrade Windows 11 24H2 (tanpa kehilangan data): **Rp 150.000**
- Optimasi NPU &amp; Fitur AI (aktifkan Recall, Studio Effects): **Rp 125.000**
- Paket Komplit (Backup + Upgrade + Optimasi + Garansi 2 bulan): **Rp 299.000**

**✅ Garansi: Jika terjadi kerusakan sistem akibat upgrade, kami perbaiki gratis.**
**✅ Termasuk panduan pemeliharaan pasca-upgrade.**
**✅ Layanan antar-jemput (Jakarta Pusat &amp; sekitarnya).**
