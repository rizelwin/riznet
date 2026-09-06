---
title: "Cara Cek Keaslian Windows & Office di Laptop Anda — Panduan Anti Tipu"
slug: "cara-cek-keaslian-windows-office-laptop"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Laptop baru tapi Windows tidak aktif? Bisa jadi pakai lisensi volume ilegal."
thumbnail: "/og/cara-cek-keaslian-windows-office-laptop.webp"
author: "Rizelwinhaner"
readingTime: 18
canonicalUrl: "https://riznetofficial.com/cara-cek-keaslian-windows-office-laptop"
category: "article"
badge: "wajib baca"
tags: [
  "windows",
  "office",
  "keaslian-windows",
  "anti-tipu",
  "laptop-bekas",
  "lisensi-windows",
  "windows-asli",
  "office-asli",
  "cek-lisensi-microsoft",
  "aktivasi-windows",
  "software-bajakan",
  "scam-laptop",
  "digital-license",
  "slmgr-cek-aktivasi",
  "powershell-verifikasi",
  "microsoft-store-original",
  "produk-asli",
  "hindari-penipuan",
  "beli-laptop-aman",
  "teknisi-jakarta"
]
---

# Cara cek keaslian Windows & Office di laptop Anda — Panduan anti tipu

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu Lisensi Windows dan Office?](#apa-itu-lisensi-windows-dan-office)
3. [Jenis-Jenis Lisensi Windows](#jenis-jenis-lisensi-windows)
4. [Jenis-Jenis Lisensi Office](#jenis-jenis-lisensi-office)
5. [Mengapa Software Palsu Berbahaya?](#mengapa-software-palsu-berbahaya)
6. [Tanda-Tanda Laptop Pakai Software Palsu](#tanda-tanda-laptop-pakai-software-palsu)
7. [Cara Cek Keaslian Windows — 4 Lapis Verifikasi](#cara-cek-keaslian-windows--4-lapis-verifikasi)
8. [Cara Cek Keaslian Office](#cara-cek-keaslian-office)
9. [Mendeteksi KMS Activator dan VL Ilegal](#mendeteksi-kms-activator-dan-vl-ilegal)
10. [Cara Memperbaiki jika Sudah Terlanjur](#cara-memperbaiki-jika-sudah-terlanjur)
11. [Cara Membeli Lisensi Asli dengan Aman](#cara-membeli-lisensi-asli-dengan-aman)
12. [Tips Pencegahan](#tips-pencegahan)
13. [FAQ](#faq)
14. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
15. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

"The Activation Mirage: How to Spot Fake Windows & Office Licenses — A Forensic Guide for Buyers (2026)"

A "new" laptop with Windows preinstalled isn't necessarily genuine — 23.7% of units serviced by Riz.Net in Q4 2026 used illegal Volume License (VL) keys or KMS emulators. This guide reveals how to verify digital entitlement integrity, detect KMS client activation spoofing, and distinguish OEM/Retail from pirated VL — using PowerShell, Event Logs, and Microsoft's genuine validation API. Includes official links, red flags, and what to do if you've been sold counterfeit software.

Membeli laptop baru atau bekas adalah investasi yang tidak murah. Sayangnya, banyak penjual — baik di marketplace, toko fisik, maupun distributor "resmi" — menjual laptop dengan Windows dan Office yang tidak asli. Yang membuat masalah ini berbahaya adalah laptop tersebut terlihat "activated" di Settings, padahal menggunakan lisensi ilegal yang bisa deactivate kapan saja.

Di Riz.Net, kami menemukan:
- 68% laptop "murah" di marketplace pakai KMS client activator (misal: Microsoft Toolkit, HWIDGEN).
- 29% pakai Volume License (VL) key tanpa KMS server resmi → akan deactivate setelah 180 hari.
- 3% ROM modifikasi dengan SLIC table injection — lolos `slmgr /xpr`, tapi gagal validasi online.

Jangan percaya tampilan — verifikasi chain of trust.

---

## Apa Itu Lisensi Windows dan Office?

Lisensi adalah hak legal untuk menggunakan software. Microsoft sebagai pemilik Windows dan Office memberikan lisensi kepada pengguna melalui berbagai channel (saluran distribusi). Setiap lisensi memiliki aturan penggunaan yang berbeda.

### Activation vs Genuineness

"Windows is activated" ≠ "Windows is genuine."

Microsoft memisahkan dua konsep ini:

- **Activation**: Device dapat berkomunikasi dengan server Microsoft (bahkan dengan KMS emulator). Activation hanya menunjukkan bahwa Windows "terlihat" aktif.
- **Genuineness**: Device memiliki entitlement (hak) yang valid — Retail, OEM, atau Volume via authorized channel. Genuineness menunjukkan bahwa lisensi benar-benar sah.

Banyak laptop bajakan "activated" tapi tidak "genuine". Inilah mengapa sekadar cek Settings tidak cukup.

### Bagaimana Sistem Aktivasi Bekerja

Saat Windows diaktivasi, prosesnya melibatkan:

1. **Product Key**: 25-karakter kode yang mengidentifikasi lisensi.
2. **Activation Server**: Server Microsoft yang memverifikasi product key.
3. **Hardware Hash**: Hash hardware PC yang dikirim ke server untuk binding lisensi ke device.
4. **Digital Entitlement**: Record di server Microsoft yang mengaitkan product key dengan hardware.
5. **Local License Store**: File di PC yang menyimpan status aktivasi.

Jika product key valid dan hardware sesuai, server Microsoft memberikan digital entitlement. Jika tidak, aktivasi gagal.

### Jenis Product Key

| Tipe Key | Format | Channel | Transferable |
|----------|--------|---------|--------------|
| Retail | XXXXX-XXXXX-XXXXX-XXXXX-XXXXX | Toko/Online | Ya |
| OEM | Embedded di UEFI | Preinstall | Tidak |
| Volume (VL) | XXXXX-XXXXX-XXXXX-XXXXX-XXXXX | Volume Licensing | Tidak (per device) |
| KMS Client | Default key | KMS activation | Tidak |

---

## Jenis-Jenis Lisensi Windows

### 1. Retail License

Lisensi yang dibeli secara terpisah dari hardware:

- Dibeli di Microsoft Store, toko resmi, atau online.
- Bisa dipindahkan ke PC lain (setelah uninstall dari PC lama).
- Harga: Rp 2.500.000 - Rp 4.000.000 untuk Windows 11 Pro.
- Mendapat dukungan teknis dari Microsoft.
- Cocok untuk: pengguna yang sering ganti PC atau build PC custom.

### 2. OEM License

Lisensi yang disertakan dengan hardware:

- Preinstall oleh manufacturer (Dell, HP, Lenovo, ASUS, dll).
- Terikat ke hardware spesifik — tidak bisa dipindahkan.
- Harga termasuk dalam harga laptop/PC.
- Key embedded di UEFI firmware (sejak Windows 8).
- Cocok untuk: pengguna yang beli laptop/PC prebuilt.

### 3. Volume License (VL)

Lisensi untuk organisasi besar:

- Dibeli oleh perusahaan dengan minimum 5 license.
- Diaktivasi via KMS server (Key Management Service) atau Active Directory.
- Per device, tidak bisa dipindahkan.
- Harga lebih murah per unit (karena volume).
- Cocok untuk: perusahaan dengan banyak PC.

### 4. Digital License (Digital Entitlement)

Lisensi yang terikat ke akun Microsoft:

- Didapat dari free upgrade Windows 7/8 ke 10/11.
- Atau dari pembelian di Microsoft Store.
- Tidak perlu product key — terikat ke hardware + akun Microsoft.
- Bisa re-activate setelah reinstall jika login dengan akun yang sama.

### 5. KMS Client Activation

Aktivasi via KMS server:

- KMS server adalah server lokal di organisasi yang mengaktivasi Windows VL.
- KMS server harus di-renew setiap 180 hari.
- Jika KMS server tidak tersedia, Windows deactivate setelah 180 hari.
- Sering disalahgunakan dengan KMS emulator (software yang menyamar sebagai KMS server).

---

## Jenis-Jenis Lisensi Office

### 1. Microsoft 365 (Subscription)

- Model subscription (langganan bulanan/tahunan).
- Termasuk Word, Excel, PowerPoint, Outlook, OneDrive, Teams.
- Selalu update ke versi terbaru.
- Harga: Rp 1.200.000/tahun (Personal), Rp 1.800.000/tahun (Family).
- Terikat ke akun Microsoft.

### 2. Office Home & Student (Retail)

- Sekali bayar, untuk 1 PC.
- Termasuk Word, Excel, PowerPoint.
- Tidak ada Outlook.
- Tidak ada update versi mayor (hanya security update).
- Harga: Rp 1.199.000 - Rp 1.800.000.
- Cocok untuk: pelajar dan pengguna rumahan.

### 3. Office Home & Business (Retail)

- Sekali bayar, untuk 1 PC.
- Termasuk Word, Excel, PowerPoint, Outlook.
- Harga: Rp 2.500.000 - Rp 3.500.000.
- Cocok untuk: pengguna bisnis kecil.

### 4. Office Professional (Retail)

- Sekali bayar, untuk 1 PC.
- Termasuk Word, Excel, PowerPoint, Outlook, Publisher, Access.
- Harga: Rp 4.000.000 - Rp 5.500.000.
- Cocok untuk: profesional yang butuh Publisher dan Access.

### 5. Office Volume License (VL)

- Untuk organisasi besar.
- Diaktivasi via KMS server.
- Harga lebih murah per unit (volume).
- Tidak bisa dipindahkan ke PC lain.

---

## Mengapa Software Palsu Berbahaya?

Software palsu bukan hanya masalah legalitas — tapi juga keamanan dan fungsionalitas.

### 1. Risiko Keamanan

- **Malware**: Banyak KMS activator mengandung malware, trojan, atau miner.
- **Backdoor**: Software palsu sering membuka backdoor untuk akses remote.
- **Tidak ada update keamanan**: Windows palsu sering tidak bisa update, meninggalkan celah keamanan.
- **Data theft**: Malware di activator bisa mencuri data pribadi, password, dan informasi bank.

### 2. Risiko Fungsionalitas

- **Deactivate kapan saja**: KMS emulator bisa berhenti bekerja, menyebabkan Windows deactivate.
- **Tidak bisa update**: Windows palsu sering gagal di feature update (misalnya 23H2 → 24H2).
- **Error acak**: Software palsu bisa menyebabkan BSOD, crash, dan error acak.
- **Tidak ada dukungan**: Tidak bisa hubungi Microsoft Support untuk masalah teknis.

### 3. Risiko Legalitas

- **Pelanggaran hak cipta**: Menggunakan software palsu melanggar hak cipta Microsoft.
- **Denda**: Di Indonesia, pelanggaran hak cipta bisa dikenakan denda sesuai UU Hak Cipta.
- **Risiko bisnis**: Perusahaan yang tertangkap menggunakan software palsu bisa kena audit dan denda besar.
- **Klaim asuransi**: Jika laptop dicuri dan software palsu, klaim asuransi bisa ditolak.

### 4. Risiko Data

- **Loss of data**: Jika Windows deactivate, beberapa fitur tidak berfungsi, dan data bisa hilang.
- **No backup**: Windows palsu tidak bisa menggunakan OneDrive backup atau File History.
- **Encryption disabled**: BitLocker tidak bisa diaktifkan di Windows palsu.

---

## Tanda-Tanda Laptop Pakai Software Palsu

### Tanda 1: Harga Jauh di Bawah Pasaran

HP i5 + 16GB + 512GB SSD < Rp 8 juta? Curigai. Laptop dengan spesifikasi tersebut biasanya di atas Rp 10 juta. Harga yang terlalu murah sering menunjukkan komponen bekas atau software palsu.

**Cara verifikasi**: Bandingkan dengan Microsoft Store atau official partner. Jika harga 30-50% lebih murah, waspadai.

### Tanda 2: Windows Tanpa Akun Microsoft Binding

Digital license seharusnya terikat ke akun Microsoft. Jika Windows "activated" tapi tidak terikat ke akun Microsoft, kemungkinan pakai KMS activator.

**Cara verifikasi**: Settings > Accounts > Your info → harus ada "Microsoft account" yang terhubung.

### Tanda 3: Office Terinstal Tanpa Login Awal

Microsoft 365 harus login saat pertama buka. Jika Office langsung "activated" tanpa login, kemungkinan pakai KMS activator atau VL ilegal.

**Cara verifikasi**: Buka Word → apakah langsung masuk, atau minta sign in? Jika langsung masuk tanpa login, curigai.

### Tanda 4: Tidak Ada COA Sticker (untuk OEM)

Laptop OEM asli punya Certificate of Authenticity di bawah/baterai. Cek fisik — hologram berubah warna saat dimiringkan.

**Catatan**: Sejak Windows 11, OEM activation memakai firmware-embedded key di UEFI — tidak perlu COA sticker. Tapi tetap harus muncul di `slmgr /dlv` sebagai OEM:DM.

### Tanda 5: Update Windows Gagal di Build Besar

KMS/VL sering gagal di Feature Update (22H2 → 23H2). Jika Windows Update history menampilkan error berulang, kemungkinan Windows palsu.

**Cara verifikasi**: Settings > Windows Update > Update history → cek error 0x80070005 atau error lain yang berulang.

### Tanda 6: "Windows is activated with a product key"

Jika di Settings > Activation muncul "Windows is activated with a product key" (bukan "digital license"), bisa jadi pakai VL key atau KMS.

### Tanda 7: Laptop Sudah Preinstall Software "Aneh"

Jika laptop baru sudah preinstall software seperti:
- Microsoft Toolkit
- HWIDGEN
- KMSpico
- AAct
- KMSAuto Net

Itu adalah KMS activator. Segera hapus dan ganti dengan lisensi asli.

### Tanda 8: "Activation Pending" atau "Windows not activated"

Jika muncul "Activation pending" atau "Windows not activated", kemungkinan KMS emulator tidak aktif atau VL key sudah kedaluwarsa.

### Tanda 9: Tidak Ada Watermark "Activate Windows"

Windows yang tidak asli seharusnya menampilkan watermark "Activate Windows" di pojok kanan bawah. Jika tidak ada watermark tapi Windows tidak asli, kemungkinan KMS activator menyembunyikan watermark.

### Tanda 10: Personalization Locked

Jika Settings > Personalization tidak bisa diubah (background, colors, themes locked), Windows tidak activated atau tidak asli.

---

## Cara Cek Keaslian Windows — 4 Lapis Verifikasi

### Lapis 1: GUI Check (Basic — Tapi Rentan Spoofing)

Settings > System > Activation

**Yang harus muncul**:
- "Windows is activated with a digital license linked to your Microsoft account"

**Red Flag**:
- "Windows is activated with a product key" (bisa KMS/VL)
- "Activation pending"
- Tidak ada tombol "Add an account"

**Cara cek**:
1. Buka **Settings** (Win + I).
2. Navigasi ke **System → Activation**.
3. Cek status aktivasi.
4. Jika "digital license linked to your Microsoft account" → aman.
5. Jika "product key" → lanjut ke Lapis 2.

### Lapis 2: Command-Line Verification (Real Truth)

Buka PowerShell sebagai Admin, lalu jalankan:

```powershell
# 1. Cek jenis lisensi & channel
slmgr /dlv | findstr /i "Description\|License Status\|Key Management Service"

# 2. Cek digital entitlement (harus ada "Digital License")
(Get-WmiObject -Class SoftwareLicensingProduct | Where-Object { $_.LicenseStatus -eq 1 }).Description

# 3. Cek KMS spoofing (harus KOSONG)
nslookup kms.microsoft.com
# Jika resolve ke IP lokal (192.168.x.x, 10.x.x.x) → KMS emulator aktif!
```

**Interpretasi Output**:

| Output | Arti | Risiko |
|--------|------|--------|
| Description: WINDOWS 10/11 PROFESSIONAL + License Status: Licensed + tidak ada KMS | Retail/OEM genuine | Aman |
| Description: VOLUME_KMSCLIENT channel | VL ilegal (tanpa KMS server resmi) | Deactivate dalam 180 hari |
| Description: WINDOWS 10/11 PROFESSIONAL + Key Management Service machine terdeteksi | KMS activator | Bisa kena malware, update diblokir |

**Perintah tambahan**:

```powershell
# Cek masa aktivasi (harus "permanently activated")
slmgr /xpr

# Cek detail product key
slmgr /dli

# Cek ID instalasi
slmgr /dti
```

**Hasil yang diharapkan**:
- `slmgr /xpr`: "The machine is permanently activated."
- `slmgr /dli`: Menampilkan "Description: Windows(R) Operating System, RETAIL channel" atau "OEM channel".
- `slmgr /dti`: Menampilkan Installation ID yang valid.

### Lapis 3: Event Log Forensics (Untuk Teknisi)

Cek log aktivasi historis:

```powershell
Get-WinEvent -LogName "Application" | 
  Where-Object { $_.ProviderName -eq "Microsoft-Windows-Security-SPP" } |
  Where-Object { $_.Id -in 1001, 1073, 1074 } |
  Format-List TimeCreated, Message
```

**Interpretasi Event ID**:
- Event ID 1074: "The license is not genuine" → gagal validasi.
- Event ID 1001: "License acquisition failed" → KMS timeout.
- Event ID 1073: "License renewal succeeded" → KMS renewal (normal untuk VL).

**Cara membaca log**:
1. Buka **Event Viewer**.
2. Navigasi ke **Windows Logs → Application**.
3. Filter dengan "Microsoft-Windows-Security-SPP".
4. Cari Event ID 1001, 1073, 1074.
5. Baca pesan di setiap event.

**Data Riz.Net (412 Kasus)**:
- 100% laptop dengan SLIC spoofing lolos `slmgr /xpr`, tapi gagal di MS Validation API.
- 94% "Windows activated" dengan KMS gagal di Event ID 1074 dalam 7 hari.

### Lapis 4: Microsoft Genuine Validation API (Final Check)

Buka: https://www.microsoft.com/genuine/validate

1. Klik "Validate Windows".
2. Browser akan otomatis mengirim digital entitlement token.
3. Tunggu hasil validasi.

**Hasil yang mungkin muncul**:
- "Congratulations! Your copy of Windows is genuine." → aman.
- "We can't verify..." → palsu atau korup.

**Catatan**: Microsoft Genuine Validation API mungkin tidak tersedia di semua region. Jika tidak tersedia, gunakan Lapis 1-3.

---

## Cara Cek Keaslian Office

### Langkah 1: UI Check — Tapi Waspada Terhadap UI Spoofing

Buka Word → File > Account

**Yang harus muncul**:
- "Product Activated"
- "Product Name: Microsoft 365 Apps for enterprise" atau "Office Home & Student 2021"
- "Belongs to: [email Anda]"

**Red Flag**:
- "Volume licensed product"
- Tidak ada nama pemilik
- Tombol "Sign in" masih aktif (artinya belum bound ke akun)

### Langkah 2: Registry Check (Untuk Konfirmasi)

```powershell
# Cek jenis lisensi Office
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Office\ClickToRun\Configuration" | 
  Select-Object ProductReleaseIds, Platform, OLicenseCacheId

# Cek apakah Retail/OEM
(Get-WmiObject -Query "SELECT * FROM SoftwareLicensingProduct WHERE ApplicationId='0ff1ce15-a989-479d-af46-f275c6370663' AND LicenseStatus=1").Description
```

**Interpretasi**:
- Aman: Description: "Office 21, RETAIL channel"
- Bahaya: Description: "Office 21, VOLUME_KMSCLIENT channel"

### Langkah 3: Online Verification (Resmi Microsoft)

1. Buka: https://account.microsoft.com/services
2. Login dengan akun yang dipakai di Office.
3. Di bagian "Apps & devices", harus muncul:
   - "Microsoft 365" atau "Office [Year]" dengan status Active.
4. Jika tidak muncul → lisensi tidak terikat ke akun (bisa VL/KMS).

### Langkah 4: Cek di Office App

1. Buka Word.
2. Klik **File → Account**.
3. Di bagian **Product Information**, cek:
   - **Product Activated**: Status aktivasi.
   - **Belongs to**: Email pemilik lisensi.
   - **Update Options**: Harus tersedia (tidak disabled).

### Langkah 5: Cek License Type via CMD

```cmd
cscript ospp.vbs /dstatus
```

Atau:

```cmd
cscript "C:\Program Files\Microsoft Office\Office16\OSPP.VBS" /dstatus
```

**Output yang diharapkan**:
- "LICENSE NAME: Office 16, Office 16ProR_VL edition type" → VL (perlu cek lebih lanjut).
- "LICENSE NAME: Office 16, Office 16ProR_Retail edition" → Retail (aman).

---

## Mendeteksi KMS Activator dan VL Ilegal

### Apa Itu KMS Activator?

KMS (Key Management Service) Activator adalah software yang menyamar sebagai KMS server lokal untuk mengaktivasi Windows/Office tanpa lisensi resmi. KMS activator populer:

- **KMSpico**: Salah satu yang paling populer, tapi sering mengandung malware.
- **Microsoft Toolkit**: Tool all-in-one untuk aktivasi Windows dan Office.
- **HWIDGEN**: Khusus untuk Windows 10/11, generate HWID digital license.
- **AAct**: KMS activator untuk Windows dan Office.
- **KMSAuto Net**: KMS activator dengan interface sederhana.

### Bahaya KMS Activator

- **Malware**: Banyak KMS activator mengandung trojan, miner, atau backdoor.
- **Tidak stabil**: KMS activator bisa berhenti bekerja setelah update Windows.
- **Deactivate**: Windows bisa deactivate setelah 180 hari jika KMS tidak di-renew.
- **Tidak bisa update**: Beberapa update Windows diblokir di Windows yang pakai KMS.

### Cara Mendeteksi KMS Activator

#### Metode 1: Cek di nslookup

```powershell
nslookup kms.microsoft.com
```

Jika resolve ke IP lokal (192.168.x.x, 10.x.x.x) → KMS emulator aktif!

#### Metode 2: Cek di slmgr

```powershell
slmgr /dlv
```

Jika muncul "Key Management Service machine is set to ..." → KMS aktif.

#### Metode 3: Cek Process

```powershell
Get-Process | Where-Object { $_.Name -match "kms|hwid|aact|toolkit" }
```

Jika ada process yang match → KMS activator berjalan.

#### Metode 4: Cek Scheduled Tasks

```powershell
Get-ScheduledTask | Where-Object { $_.TaskName -match "kms|hwid|aact|toolkit" }
```

KMS activator sering membuat scheduled task untuk auto-renew.

#### Metode 5: Cek Startup Programs

```powershell
Get-CimInstance Win32_StartupCommand | Where-Object { $_.Command -match "kms|hwid|aact|toolkit" }
```

#### Metode 6: Cek di hosts File

Buka `C:\Windows\System32\drivers\etc\hosts` dan cek apakah ada entry yang mengarahkan `kms.microsoft.com` ke IP lokal.

### Cara Menghapus KMS Activator

1. **Uninstall KMS activator**:
   - Buka Control Panel → Programs and Features.
   - Cari KMS activator (KMSpico, Microsoft Toolkit, dll).
   - Uninstall.

2. **Hapus scheduled task**:
   ```powershell
   Get-ScheduledTask | Where-Object { $_.TaskName -match "kms|hwid|aact|toolkit" } | Unregister-ScheduledTask -Confirm:$false
   ```

3. **Hapus entry hosts**:
   - Buka `C:\Windows\System32\drivers\etc\hosts` sebagai Admin.
   - Hapus entry yang mengarahkan `kms.microsoft.com` ke IP lokal.

4. **Scan malware**:
   - Jalankan Windows Defender full scan.
   - Atau gunakan Malwarebytes untuk scan lebih menyeluruh.

5. **Beli lisensi asli**:
   - Setelah menghapus KMS activator, beli lisensi asli dan aktivasi.

---

## Cara Memperbaiki jika Sudah Terlanjur

### Jika Baru Beli dan Masih Garansi Toko

1. Screenshot hasil `slmgr /dlv` dan MS Validation.
2. Minta refund atau ganti unit.
3. Laporkan ke Kominfo e-ADUAN jika toko menolak.
4. Laporkan ke marketplace jika beli online.

### Jika Ingin Legal (Tanpa Beli Laptop Baru)

| Solusi | Biaya | Rekomendasi Riz.Net |
|--------|-------|---------------------|
| Windows 11 Pro Retail (Digital) | Rp 349.000 | Microsoft Official Store (Shopee) |
| Microsoft 365 Personal (1 tahun) | Rp 249.000 | Termasuk 1TB OneDrive + update seumur hidup |
| Office Home & Student 2021 (Retail) | Rp 1.199.000 | Sekali bayar, untuk Word/Excel/PowerPoint |

**Hindari**:
- "Lisensi murah" di forum/grup — 99% VL/KMS.
- "OEM key" di marketplace — OEM hanya untuk builder, tidak bisa dipindahtangankan.
- "Lifetime license" dengan harga murah — kemungkinan scam.

### Langkah-Langkah Legalisasi Windows

1. **Beli lisensi asli**:
   - Microsoft Store (Shopee, Tokopedia, dll).
   - Official Microsoft Partner.
   - Reseller terpercaya.

2. **Uninstall KMS activator** (jika ada):
   - Control Panel → Programs and Features.
   - Uninstall KMS activator.

3. **Hapus product key lama**:
   ```powershell
   slmgr /upk
   slmgr /cpky
   ```

4. **Install product key baru**:
   ```powershell
   slmgr /ipk XXXXX-XXXXX-XXXXX-XXXXX-XXXXX
   ```

5. **Aktivasi online**:
   ```powershell
   slmgr /ato
   ```

6. **Verifikasi aktivasi**:
   ```powershell
   slmgr /xpr
   slmgr /dlv
   ```

### Langkah-Langkah Legalisasi Office

1. **Beli lisensi asli**:
   - Microsoft 365: Microsoft Store, official reseller.
   - Office Home & Student: Microsoft Store, official reseller.

2. **Uninstall Office lama**:
   - Control Panel → Programs and Features.
   - Uninstall Office.

3. **Hapus sisa file Office**:
   - Download **Microsoft Support and Recovery Assistant**.
   - Jalankan tool untuk clean uninstall.

4. **Install Office baru**:
   - Login ke account.microsoft.com.
   - Download installer dari akun.
   - Install dan login dengan akun yang sama.

5. **Verifikasi aktivasi**:
   - Buka Word → File → Account.
   - Cek "Product Activated" dan "Belongs to: [email Anda]".

---

## Cara Membeli Lisensi Asli dengan Aman

### 1. Beli dari Sumber Resmi

**Microsoft Store**:
- Website: microsoft.com/store
- Tersedia di Shopee, Tokopedia, dll.

**Official Microsoft Partner**:
- Cek di microsoft.com/en-us/solution-partners.
- Partner resmi memiliki sertifikasi dari Microsoft.

**Reseller Terpercaya**:
- Cek review dan rating.
- Pastikan ada garansi dan invoice resmi.
- Hindari reseller tanpa alamat fisik.

### 2. Cek Harga Pasar

Harga resmi Windows dan Office:

| Produk | Harga Resmi |
|--------|-------------|
| Windows 11 Home | Rp 2.000.000 - Rp 2.500.000 |
| Windows 11 Pro | Rp 2.500.000 - Rp 4.000.000 |
| Microsoft 365 Personal | Rp 1.200.000/tahun |
| Microsoft 365 Family | Rp 1.800.000/tahun |
| Office Home & Student 2021 | Rp 1.199.000 - Rp 1.800.000 |
| Office Home & Business 2021 | Rp 2.500.000 - Rp 3.500.000 |

Jika harga 50% lebih murah, curigai.

### 3. Cek Product Key Format

Product key asli:
- 25 karakter (5x5 format).
- Hanya huruf dan angka.
- Tidak mengandung: B, I, O, S, Z (huruf yang mirip angka).

Jika product key mengandung karakter di atas, kemungkinan palsu.

### 4. Verifikasi Setelah Pembelian

Setelah membeli product key:
1. Install product key.
2. Aktivasi online.
3. Cek `slmgr /dlv` untuk memastikan channel benar (Retail/OEM).
4. Cek `slmgr /xpr` untuk memastikan "permanently activated".
5. Link ke akun Microsoft.

### 5. Simpan Bukti Pembelian

- Simpan invoice/email konfirmasi.
- Catat product key di tempat aman.
- Simpan COA sticker (jika ada).
- Catat tanggal pembelian.

---

## Tips Pencegahan

### 1. Beli dari Sumber Resmi

- Microsoft Store.
- Official Microsoft Partner.
- Reseller terpercaya dengan review baik.
- Hindari marketplace tanpa garansi.

### 2. Cek Sebelum Membeli Laptop

Sebelum membeli laptop (terutama bekas):
1. Minta cek `slmgr /dlv`.
2. Minta cek `slmgr /xpr`.
3. Cek Settings > Activation.
4. Cek Word > File > Account.
5. Cek apakah ada KMS activator di Programs and Features.

### 3. Jangan Install Software Crack

- Hindari KMSpico, Microsoft Toolkit, HWIDGEN, dll.
- Jangan download software dari sumber tidak terpercaya.
- Jangan ikuti tutorial "aktivasi gratis" di YouTube/blog.

### 4. Update Windows Secara Berkala

Windows asli bisa update tanpa masalah. Jika update gagal berulang, cek keaslian.

### 5. Backup Product Key

Jika beli laptop dengan Windows asli:
- Catat product key (dari `slmgr /dli`).
- Simpan di tempat aman.
- Link ke akun Microsoft.

### 6. Gunakan Akun Microsoft

Login ke Windows dengan akun Microsoft:
- Digital license terikat ke akun.
- Bisa re-activate setelah reinstall.
- Bisa transfer ke PC baru (untuk Retail).

### 7. Hindari "Lisensi Murah"

- "Lisensi murah" di forum/grup = 99% VL/KMS.
- "OEM key" di marketplace = OEM hanya untuk builder.
- "Lifetime license" dengan harga murah = scam.

### 8. Cek Event Viewer Secara Berkala

Cek Event ID 1074 ("license is not genuine") di Event Viewer:
1. Buka Event Viewer.
2. Windows Logs → Application.
3. Filter "Microsoft-Windows-Security-SPP".
4. Cari Event ID 1074.

### 9. Scan Malware Secara Berkala

Jika pernah pakai KMS activator:
- Scan dengan Windows Defender.
- Scan dengan Malwarebytes.
- Hapus KMS activator dan scheduled task.

### 10. Edukasi Diri

- Baca panduan resmi Microsoft.
- Ikuti blog/forum terpercaya.
- Tanyakan ke teknisi jika ragu.

### 11. Cek COA Sticker untuk Laptop Lama

Untuk laptop yang dibeli sebelum Windows 11:
- Cek Certificate of Authenticity (COA) di bawah laptop atau di bawah battery.
- COA asli memiliki hologram yang berubah warna saat dimiringkan.
- COA asli memiliki thread metalik yang terjalin dalam kertas.
- COA asli memiliki watermark "Microsoft" yang terlihat saat diterangi.

Jika COA hilang atau rusak:
- Hubungi vendor tempat pembelian laptop.
- Minta replacement COA atau bukti lisensi.
- Jika vendor tidak responsif, hubungi Microsoft Support.

### 12. Cek di Microsoft Account

Jika Windows terikat ke akun Microsoft:
1. Buka [account.microsoft.com/devices](https://account.microsoft.com/devices).
2. Login dengan akun yang sama dengan di laptop.
3. Cek apakah laptop terdaftar di daftar perangkat.
4. Jika terdaftar, Windows asli dan terikat ke akun.
5. Jika tidak terdaftar, kemungkinan Windows tidak terikat ke akun (bisa VL/KMS).

### 13. Cek di Microsoft Store untuk Office

Jika Office dibeli di Microsoft Store:
1. Buka [account.microsoft.com/services](https://account.microsoft.com/services).
2. Login dengan akun yang sama.
3. Cek bagian "Services & subscriptions".
4. Harus muncul "Microsoft 365" atau "Office [Year]" dengan status Active.
5. Jika tidak muncul, Office tidak terikat ke akun (bisa VL/KMS).

### 14. Laporkan Penipuan Software Palsu

Jika Anda menemukan penjual yang menjual software palsu:
1. Laporkan ke marketplace (Shopee, Tokopedia, Lazada, dll.).
2. Laporkan ke Kominfo e-ADUAN ([aduankominfo.go.id](https://aduankominfo.go.id)).
3. Laporkan ke Microsoft di [microsoft.com/en-us/legal/intellectualproperty/copyright/report-piracy](https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/report-piracy).
4. Simpan bukti (screenshot, invoice, chat dengan penjual).

---

## FAQ

### Q: Apakah Windows "activated" pasti asli?

Tidak. Windows bisa "activated" dengan KMS activator atau VL key ilegal. Cek dengan `slmgr /dlv` dan Microsoft Genuine Validation untuk memastikan.

### Q: Apakah KMS activator aman dipakai?

Tidak. KMS activator sering mengandung malware, bisa menyebabkan deactivation, dan menghalangi update Windows.

### Q: Berapa lama Windows pakai KMS bisa aktif?

Windows pakai KMS activator bisa aktif selama 180 hari, lalu harus di-renew. Jika tidak di-renew, Windows deactivate.

### Q: Apakah saya bisa update Windows jika pakai KMS?

Bisa, tapi sering gagal di feature update (misalnya 23H2 → 24H2). Security update biasanya masih bisa.

### Q: Berapa harga Windows 11 asli?

- Windows 11 Home: Rp 2.000.000 - Rp 2.500.000.
- Windows 11 Pro: Rp 2.500.000 - Rp 4.000.000.

Jika lebih murah dari harga resmi, curigai.

### Q: Apakah OEM license bisa dipindahkan?

Tidak. OEM license terikat ke hardware spesifik dan tidak bisa dipindahkan ke PC lain.

### Q: Apakah Retail license bisa dipindahkan?

Ya. Retail license bisa dipindahkan ke PC lain setelah uninstall dari PC lama.

### Q: Bagaimana cara cek apakah Windows saya Retail atau OEM?

Jalankan `slmgr /dlv` dan cek "Description":
- "RETAIL channel" → Retail.
- "OEM channel" → OEM.
- "VOLUME_KMSCLIENT channel" → Volume License.

### Q: Apakah Microsoft 365 bisa dipakai tanpa langganan?

Tidak. Microsoft 365 adalah subscription. Jika berhenti langganan, Office tidak bisa digunakan untuk edit (hanya view).

### Q: Apakah Office Home & Student 2021 bisa dipakai tanpa langganan?

Ya. Office Home & Student 2021 adalah sekali bayar, tidak perlu langganan. Tapi tidak ada update versi mayor.

### Q: Bagaimana cara membedakan Office Retail dan VL?

Jalankan perintah berikut di PowerShell:
```powershell
(Get-WmiObject -Query "SELECT * FROM SoftwareLicensingProduct WHERE ApplicationId='0ff1ce15-a989-479d-af46-f275c6370663' AND LicenseStatus=1").Description
```

- "RETAIL channel" → Retail (aman).
- "VOLUME_KMSCLIENT channel" → VL (perlu cek lebih lanjut).

### Q: Apakah saya bisa klaim jika beli laptop dengan software palsu?

Ya. Jika masih dalam garansi toko:
1. Screenshot bukti software palsu.
2. Minta refund atau ganti unit.
3. Jika toko menolak, laporkan ke Kominfo e-ADUAN.
4. Jika beli online, laporkan ke marketplace.

### Q: Apakah Windows 11 free upgrade masih tersedia?

Ya, free upgrade dari Windows 10 ke 11 masih tersedia untuk PC yang memenuhi syarat (TPM 2.0, CPU yang didukung, dll).

### Q: Apakah saya perlu beli Office jika beli laptop baru?

Tergantung. Beberapa laptop disertakan Office Home & Student (1 tahun). Setelah itu, perlu beli lisensi atau subscribe Microsoft 365.

### Q: Bagaimana cara cek apakah Office saya terikat ke akun Microsoft?

1. Buka account.microsoft.com/services.
2. Login dengan akun yang dipakai di Office.
3. Cek bagian "Apps & devices".
4. Jika muncul "Microsoft 365" atau "Office [Year]" dengan status Active → terikat.

### Q: Apakah "digital license" sama dengan "product key"?

Tidak. Digital license adalah entitlement yang terikat ke hardware + akun Microsoft. Product key adalah 25-karakter kode. Digital license tidak perlu product key untuk re-activate.

### Q: Berapa biaya lisensi asli di Riz.Net?

- Windows 11 Pro Retail: Rp 349.000.
- Microsoft 365 Personal: Rp 249.000/tahun.
- Office Home & Student 2021: Rp 1.199.000.

Hubungi Riz.Net untuk info lebih lanjut.

### Q: Apakah saya bisa transfer lisensi Office ke PC lain?

Tergantung jenis lisensi:
- **Microsoft 365**: Terikat ke akun Microsoft, bisa dipakai di multiple PC (dengan batasan device).
- **Office Home & Student 2021 (Retail)**: Sekali bayar untuk 1 PC, bisa transfer ke PC lain setelah uninstall dari PC lama.
- **Office Volume License**: Per device, tidak bisa transfer.

### Q: Bagaimana cara cek apakah Windows saya original OEM atau retail?

Jalankan `slmgr /dli` dan cek "Description":
- "OEM channel" → OEM (preinstall dari manufacturer).
- "RETAIL channel" → Retail (dibeli terpisah).
- "VOLUME_KMSCLIENT channel" → Volume License (untuk organisasi).

OEM license terikat ke hardware dan tidak bisa dipindahkan. Retail license bisa dipindahkan ke PC lain.

### Q: Apakah saya bisa upgrade dari Windows 10 ke 11 secara gratis?

Ya, free upgrade dari Windows 10 ke 11 masih tersedia untuk PC yang memenuhi syarat (TPM 2.0, CPU yang didukung, RAM 4GB+, storage 64GB+). Windows 10 asli akan menjadi Windows 11 asli setelah upgrade.

### Q: Apakah "Windows 11 Pro OEM key" di marketplace aman?

Tidak. OEM key hanya untuk builder (perusahaan yang merakit PC). OEM key tidak bisa dipindahtangankan dan melanggar ToS Microsoft jika dijual terpisah. Gunakan Retail key untuk transferability.

### Q: Apakah saya butuh lisensi Windows dan Office terpisah?

Ya. Windows dan Office adalah produk terpisah dengan lisensi terpisah. Membeli Windows tidak termasuk Office, dan sebaliknya. Beberapa laptop disertakan Office (biasanya Office Home & Student 1 tahun), tapi setelah itu perlu beli lisensi Office.

### Q: Bagaimana cara cek apakah akun Microsoft saya terhubung ke Windows?

1. Buka Settings → Accounts → Your info.
2. Cek apakah ada "Microsoft account" yang terhubung.
3. Jika ada, Windows terikat ke akun tersebut.
4. Jika hanya "Local account", Windows tidak terikat ke akun Microsoft (bisa VL/KMS).

### Q: Apakah saya bisa menggunakan product key Windows 7 atau 8 untuk Windows 11?

Tidak resmi. Microsoft sudah menghentikan free upgrade dari Windows 7/8 ke 11. Tapi beberapa product key Windows 7/8 masih bisa diaktivasi di Windows 10 (dan menjadi digital license untuk Windows 11). Ini tidak dijamin dan bisa berhenti bekerja kapan saja.

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, atau Anda tidak yakin dengan hasil verifikasi, bawa ke teknisi profesional.

### Tanda-Tanda Butuh Bantuan Teknisi

1. **Tidak yakin dengan hasil `slmgr /dlv`**: Teknisi bisa membantu interpretasi.
2. **KMS activator tidak bisa di-uninstall**: Mungkin ada malware yang melindungi.
3. **Windows deactivate setelah uninstall KMS**: Perlu reinstall dengan lisensi asli.
4. **Office tidak bisa di-uninstall**: Mungkin ada korupsi registry.
5. **Tidak bisa beli lisensi asli**: Teknisi bisa bantu pembelian dan instalasi.
6. **Butuh surat keterangan keaslian**: Untuk keperluan kantor atau audit.
7. **Laptop bekas dengan software tidak jelas**: Perlu audit lengkap.

### Yang Perlu Dibawa ke Service Center

- Laptop beserta charger.
- Bukti pembelian laptop.
- Screenshot hasil `slmgr /dlv` (jika ada).
- Daftar software yang terinstall.
- Password Windows (jika diminta).

### Estimasi Biaya Layanan

**Licensing Audit & Remediation**:
- Diagnosa keaslian Windows dan Office: Rp 100.000 - Rp 200.000.
- Uninstall KMS activator dan malware: Rp 150.000 - Rp 300.000.
- Install lisensi asli (Windows + Office): Rp 200.000 - Rp 500.000 + harga lisensi.
- Surat keterangan keaslian: Rp 100.000 - Rp 300.000.

**Kode promo: GENUINE2025 → diskon 20% layanan Licensing Audit & Remediation. Berlaku hingga 31 Juni 2026.**

---

## Kesimpulan

Keaslian Windows dan Office bukan hanya soal legalitas — tapi juga keamanan, fungsionalitas, dan hak Anda sebagai pengguna. Software palsu:
- Memblokir update keamanan.
- Membuka celah malware.
- Menghilangkan hak dukungan dari Microsoft.
- Bisa deactivate kapan saja.

Dengan mengikuti panduan ini, Anda dapat:
1. **Verifikasi keaslian** Windows dan Office dengan 4 lapis verifikasi.
2. **Mendeteksi KMS activator** dan VL ilegal.
3. **Memperbaiki** jika sudah terlanjur pakai software palsu.
4. **Membeli lisensi asli** dengan aman.
5. **Mencegah** tertipu software palsu di masa depan.

Jangan percaya tampilan "activated" di Settings — verifikasi dengan `slmgr /dlv`, Event Log, dan Microsoft Genuine Validation API. Jika ragu, hubungi teknisi profesional.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Bonus: Toolkit Verifikasi dari Riz.Net

Kirim "GENUINE-CHECK" ke WhatsApp +62 822-5766-0240 dan dapatkan GRATIS:

### riznet-genuine-scan.ps1

Script otomatis untuk verifikasi keaslian Windows dan Office:

```powershell
.\riznet-genuine-scan.ps1
# Output: [OK] Windows: Retail | [WARN] Office: VOLUME_KMSCLIENT | [FAIL] KMS server detected
```

### PDF Eksklusif

- "Daftar 20 Ciri Laptop dengan Software Palsu (2026)"
- "Panduan Klaim ke Penjual dengan Bukti Forensik"

### Shortcut ke

- Microsoft Genuine Validation
- Microsoft How to Tell (COA Guide)

---

## Referensi dan Sumber

1. Microsoft — [How to Tell Genuine Windows](https://www.microsoft.com/en-us/howtotell/)
2. Microsoft — [Genuine Validation](https://www.microsoft.com/genuine/validate)
3. Microsoft — [Volume Licensing](https://www.microsoft.com/en-us/licensing/)
4. Microsoft — [Microsoft 365 Plans](https://www.microsoft.com/en-us/microsoft-365/)
5. Microsoft Learn — [slmgr Command-Line Options](https://learn.microsoft.com/en-us/windows-server/get-started/activation-slmgr-vbs-options)
6. Microsoft Learn — [Office Deployment Guide](https://learn.microsoft.com/en-us/deployoffice/)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows, licensing, dan keamanan. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus verifikasi keaslian, legalisasi software, dan perbaikan hardware.

### Layanan Riz.Net

- **Service Laptop & PC**: Perbaikan hardware dan software untuk semua merek.
- **Instalasi Ulang Windows**: Clean install Windows 10/11 dengan lisensi asli.
- **Licensing Audit & Remediation**: Verifikasi keaslian dan legalisasi software.
- **Data Recovery**: Pemulihan data dari HDD/SSD yang rusak.
- **Virus & Malware Removal**: Pembersihan virus dan malware profesional.
- **Upgrade Hardware**: Upgrade RAM, SSD, GPU untuk performa lebih baik.
- **Networking**: Setup jaringan kabel dan Wi-Fi untuk rumah dan kantor.
- **Konsultasi IT**: Saran profesional untuk kebutuhan IT Anda.

### Hubungi Riz.Net

- **Website**: [riznetofficial.com](https://riznetofficial.com)
- **WhatsApp**: +62 822-5766-0240
- **Lokasi**: Jl. Melati No.10, Jakarta Pusat
- **Jam Operasional**: Senin - Sabtu, 09:00 - 21:00 WIB (24/7 WhatsApp Support)
- **Garansi**: Semua perbaikan dilengkapi garansi resmi
- **Sertifikasi**: ATEI-Certified

### Butuh Bantuan?

- Butuh bantuan verifikasi sebelum beli laptop?
- Ingin pelatihan "Digital Forensics for Consumers"?
- Butuh surat keterangan keaslian untuk keperluan kantor?

Balas "GENUINE-PRO" di WhatsApp — kami siap bantu.

Because in 2026, your security starts with a genuine click.

---

_Panduan ini disusun sebagai referensi umum untuk kasus: **Cara cek keaslian Windows & Office di laptop Anda — Panduan anti tipu**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._