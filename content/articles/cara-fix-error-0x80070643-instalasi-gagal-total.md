---
title: "Cara Fix Error 0x80070643 Instalasi Gagal Total"
slug: "cara-fix-error-0x80070643-instalasi-gagal-total"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/cara-fix-error-0x80070643-instalasi-gagal-total.webp"
author: "Rizelwinhaner"
readingTime: 15
canonicalUrl: "https://riznetofficial.com/cara-fix-error-0x80070643-instalasi-gagal-total"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "0x80070643",
  "instalasi",
  "gagal",
  "total",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Cara fix error 0x80070643 instalasi gagal total

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu Error 0x80070643?](#apa-itu-error-0x80070643)
3. [Kemungkinan Penyebab](#kemungkinan-penyebab)
4. [Gejala Umum Error 0x80070643](#gejala-umum-error-0x80070643)
5. [Skenario Umum Munculnya Error](#skenario-umum-munculnya-error)
6. [Persiapan Sebelum Memulai Perbaikan](#persiapan-sebelum-memulai-perbaikan)
7. [Langkah Solusi (Berurutan)](#langkah-solusi-berurutan)
   - 1. Restart PC dan cek pembaruan
   - 2. Jalankan SFC dan DISM
   - 3. Gunakan Troubleshooter bawaan
   - 4. Reset komponen Windows Update
   - 5. Update driver penting
   - 6. Cek RAM dan disk
   - 7. System Restore
   - 8. Uninstall update terbaru
   - 9. Perbaikan Registry
   - 10. Safe Mode dan Clean Boot
   - 11. Manual install update
   - 12. Reset This PC sebagai opsi akhir
8. [Tips Pencegahan](#tips-pencegahan)
9. [FAQ](#faq)
10. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
11. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

Error ini umumnya terjadi karena file sistem korup, konflik driver, layanan Windows Update bermasalah, atau registry rusak. Ikuti langkah dari yang paling ringan terlebih dahulu.

Error 0x80070643 adalah salah satu error Windows paling frustrating yang bisa Anda temui. Error ini muncul dengan pesan "Fatal error during installation" dan bisa terjadi saat Anda mencoba menginstall update Windows, aplikasi, atau bahkan driver. Kode error ini adalah kode HRESULT standar Microsoft yang menunjukkan "Fatal error during installation" (FATAL_ERROR_DURING_INSTALL).

Yang membuat error ini begitu menjengkelkan adalah sifatnya yang tidak spesifik — error ini bisa muncul dalam berbagai konteks dan tidak selalu jelas apa penyebab utamanya. Panduan ini akan membantu Anda mengidentifikasi penyebab spesifik dan menyelesaikannya langkah demi langkah.

---

## Apa Itu Error 0x80070643?

Error 0x80070643 adalah kode error Windows Installer yang menunjukkan terjadinya kegagalan fatal selama proses instalasi. Kode ini berasal dari sistem error standar Microsoft (HRESULT) dan diterjemahkan sebagai "FATAL_ERROR_DURING_INSTALL".

### Mekanisme di Balik Error Ini

Ketika Anda menginstall software atau update di Windows, prosesnya melibatkan banyak komponen:

1. **Windows Installer (msiexec.exe)**: Service yang mengelola proses instalasi.
2. **Windows Update Service (wuauserv)**: Service yang mengelola update Windows.
3. **Background Intelligent Transfer Service (BITS)**: Service yang mengelola transfer file di background.
4. **Cryptographic Service (cryptsvc)**: Service yang memverifikasi signature file instalasi.
5. **Registry**: Database konfigurasi yang menyimpan info instalasi.
6. **File System**: Tempat file instalasi disimpan.

Jika salah satu komponen ini gagal, error 0x80070643 bisa muncul.

### Kode Error Terkait

Error 0x80070643 sering muncul bersamaan dengan kode error lain:

| Kode | Nama | Keterangan |
|------|------|------------|
| `0x80070643` | FATAL_ERROR_DURING_INSTALL | Kegagalan fatal saat instalasi |
| `0x80070642` | INSTALL_NOT_USED | Instalasi tidak digunakan |
| `0x80070641` | INSTALL_SERVICE_FAILURE | Service instalasi gagal |
| `0x8007064A` | INSTALL_REMOTE_PROHIBITED | Instalasi remote dilarang |
| `0x8007065C` | INSTALL_PACKAGE_VERSION | Versi package tidak valid |
| `0x800F081F` | CBS_E_SOURCE_MISSING | Sumber file CBS hilang |

### Konteks Umum Error 0x80070643

Error ini paling sering muncul dalam konteks berikut:

1. **Windows Update gagal**: Saat menginstall cumulative update atau feature update.
2. **Instalasi .NET Framework**: Saat menginstall atau memperbarui .NET Framework.
3. **Instalasi Microsoft Office**: Saat menginstall atau update Office.
4. **Instalasi driver**: Saat menginstall driver tertentu.
5. **Instalasi aplikasi pihak ketiga**: Saat menginstall aplikasi yang menggunakan Windows Installer.
6. **Windows Defender update**: Saat update definisi virus Windows Defender gagal.

---

## Kemungkinan Penyebab

### 1. File Sistem (System File) Korup

File sistem Windows yang korup adalah penyebab paling umum error 0x80070643:

- File instalasi Windows Update korup di folder `SoftwareDistribution`.
- File sistem inti Windows rusak.
- File .NET Framework korup atau hilang.
- File DLL yang diperlukan untuk instalasi rusak.
- File cabinet (.cab) yang berisi komponen update rusak.

Penyebab file sistem korup:
- Pemaduan listrik mendadak.
- Hard shutdown saat update berlangsung.
- Malware yang memodifikasi file sistem.
- Bad sector pada disk.
- Konflik software yang menimpa file sistem.

### 2. Driver Tidak Kompatibel atau Usang

Driver yang bermasalah bisa mengganggu proses instalasi:

- Driver yang konflik dengan komponen yang sedang diinstall.
- Driver usang yang tidak kompatibel dengan versi Windows terbaru.
- Driver tidak resmi yang menyebabkan ketidakstabilan sistem.
- Driver yang korup setelah update gagal.
- Driver yang meninggalkan residual setelah uninstall.

### 3. Komponen Windows Update Bermasalah

Windows Update adalah komponen yang sering terlibat dalam error 0x80070643:

- Layanan `wuauserv` tidak responsif atau rusak.
- Layanan `bits` gagal mengelola transfer file.
- Folder `SoftwareDistribution` korup.
- Folder `catroot2` bermasalah.
- Registry Windows Update memiliki entry yang invalid.
- Cache Windows Update penuh atau korup.

### 4. Konflik Aplikasi Pihak Ketiga

Aplikasi pihak ketiga bisa mengganggu proses instalasi:

- **Antivirus pihak ketiga**: Mengunci file yang sedang diinstall, menyebabkan instalasi gagal.
- **Software security**: Memblokir modifikasi registry atau file sistem.
- **Software monitoring**: Mengganggu service Windows Installer.
- **Software optimization**: Menghapus entry registry atau file yang diperlukan.
- **Software uninstaller**: Meninggalkan residual yang konflik dengan instalasi baru.

### 5. Hardware (RAM/HDD/SSD) Mulai Bermasalah

Masalah hardware bisa menyebabkan instalasi gagal:

- **RAM rusak**: Data instalasi rusak saat berada di memori.
- **Bad sector pada disk**: File instalasi tidak bisa ditulis dengan benar.
- **Disk penuh**: Tidak cukup ruang untuk instalasi.
- **Disk write-protected**: Tidak bisa menulis ke disk.
- **Koneksi disk longgar**: Data instalasi korup saat transfer.

### 6. Registry Rusak

Registry yang rusak bisa menyebabkan error ini:

- Entry registry Windows Installer korup.
- Entry registry aplikasi yang akan diinstall sudah ada tapi korup.
- Permission registry tidak benar.
- Registry key yang dihapus oleh software pihak ketiga.
- Registry hive yang korup.

### 7. .NET Framework Bermasalah

Karena banyak update dan aplikasi bergantung pada .NET Framework:

- .NET Framework korup atau tidak lengkap.
- Versi .NET Framework konflik.
- .NET Framework tidak terdaftar di registry dengan benar.
- File .NET Framework rusak.

### 8. Windows Installer Service Bermasalah

Windows Installer (msiexec.exe) adalah service inti untuk instalasi:

- Service tidak berjalan.
- Service rusak atau korup.
- Permission service tidak benar.
- File msiexec.exe rusak.
- Konflik dengan service lain.

---

## Gejala Umum Error 0x80070643

### Gejala Saat Windows Update

- Windows Update menampilkan error 0x80070643 setelah download selesai.
- Update terdownload tapi gagal saat install.
- Update stuck di persentase tertentu (misalnya 45%, 80%).
- Update mengulang dari awal setelah gagal.
- Update history menampilkan "Failed — Error 0x80070643".
- Windows Update terus mencoba install update yang sama tapi selalu gagal.

### Gejala Saat Instalasi Aplikasi

- Instalasi berjalan normal tapi gagal di akhir.
- Instalasi gagal di awal dengan error 0x80070643.
- Instalasi rollback (undo) setelah error.
- Aplikasi setengah terinstall (ada di Control Panel tapi tidak bisa di-uninstall).
- File aplikasi ada di disk tapi tidak bisa dijalankan.

### Gejala Saat Instalasi .NET Framework

- .NET Framework tidak bisa diinstall.
- .NET Framework terlihat sudah terinstall tapi aplikasi yang membutuhkannya tetap error.
- Error "0x80070643" muncul saat install .NET Framework 3.5 atau 4.8.
- .NET Framework Repair Tool tidak bisa memperbaiki.

### Gejala Saat Instalasi Microsoft Office

- Office installation stuck di "Installing..." lalu gagal.
- Office tidak bisa di-update.
- Office setengah terinstall dan tidak bisa di-uninstall atau di-repair.
- Error muncul saat install Office dari installer offline.

### Gejala Sistem Secara Umum

- PC menjadi lambat setelah error muncul.
- Windows Explorer sering crash.
- Aplikasi sering not responding.
- Event Viewer menampilkan banyak error dari Windows Installer.
- Service Windows Installer sering berhenti sendiri.

---

## Skenario Umum Munculnya Error

### Skenario 1: Update Windows Kumulatif Gagal

Windows secara otomatis mendownload update kumulatif. Saat mencoba install, error 0x80070643 muncul. Update terus dicoba tapi selalu gagal. Windows Update history menampilkan error berulang.

**Penyebab umum**: Folder SoftwareDistribution korup, atau file update yang didownload tidak lengkap.

### Skenario 2: Instalasi .NET Framework 3.5 Gagal

Saat mencoba menginstall aplikasi yang membutuhkan .NET Framework 3.5, Windows mencoba menginstallnya tapi gagal dengan error 0x80070643. Hal ini sering terjadi di Windows 11 yang tidak menyertakan .NET Framework 3.5 secara default.

**Penyebab umum**: Sumber instalasi .NET Framework tidak tersedia, atau file sistem Windows yang menjadi sumber korup.

### Skenario 3: Microsoft Office Tidak Bisa Di-update

Microsoft Office mencoba update otomatis tapi gagal dengan error 0x80070643. Office mungkin masih bisa digunakan tapi beberapa fitur tidak berfungsi dengan benar.

**Penyebab umum**: File Office korup, atau konflik dengan antivirus pihak ketiga.

### Skenario 4: Instalasi Driver Gagal

Saat menginstall driver dari vendor (NVIDIA, AMD, Intel, dll.), instalasi gagal dengan error 0x80070643. Driver lama mungkin sudah di-uninstall tapi driver baru tidak bisa diinstall.

**Penyebab umum**: Residual driver lama yang konflik, atau Windows Installer service bermasalah.

### Skenario 5: Windows Defender Update Gagal

Windows Defender mencoba update definisi virus tapi gagal dengan error 0x80070643. Defender mungkin masih berjalan tapi dengan definisi virus yang usang.

**Penyebab umum**: File definisi yang korup, atau konflik dengan antivirus pihak ketiga.

---

## Persiapan Sebelum Memulai Perbaikan

### 1. Backup Data

Sebelum melakukan perbaikan apapun:

- Salin file penting ke flash drive atau hard drive eksternal.
- Upload dokumen penting ke cloud storage (OneDrive, Google Drive).
- Ekspor bookmark browser.
- Catat lisensi software penting.
- Buat daftar software yang terinstall.

### 2. Buat Restore Point

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Pada tab **System Protection**, klik **Create**.
3. Beri nama restore point (misalnya "Sebelum perbaikan error 0x80070643").
4. Klik **Create** dan tunggu proses selesai.

### 3. Catat Informasi Error

Catat informasi berikut untuk membantu diagnosa:

- Kapan error muncul (saat Windows Update, install aplikasi, dll.).
- Apa yang sedang diinstall saat error muncul.
- Apakah error muncul setelah update tertentu.
- Apakah error muncul setelah install software tertentu.
- Kode error lengkap (0x80070643 atau ada kode lain).
- Pesan error lengkap.

### 4. Siapkan Tools yang Dibutuhkan

- **Command Prompt** dengan akses Administrator.
- **Windows Installation Media** (USB bootable) untuk perbaikan lanjutan.
- **.NET Framework Repair Tool** (jika error terkait .NET Framework).
- **Microsoft Install/Uninstall Troubleshooter**.
- **Koneksi internet stabil** untuk download update dan tools.

### 5. Cek Ruang Disk

Pastikan ada cukup ruang di disk sistem:

1. Buka **This PC**.
2. Cek drive C: — pastikan ada minimal 10 GB ruang kosong.
3. Jika kurang, hapus file tidak penting atau pindahkan ke drive lain.
4. Kosongkan Recycle Bin.
5. Jalankan **Disk Cleanup**:
   - Klik kanan drive C: → **Properties** → **Disk Cleanup**.
   - Centang semua kategori.
   - Klik **OK** → **Delete Files**.

---

## Langkah Solusi (Berurutan)

### 1. Restart PC dan cek pembaruan

Banyak masalah hilang setelah restart bersih. Restart membantu Windows membersihkan memori, menutup proses yang stuck, dan menerapkan update yang tertunda.

#### Cara Melakukan Restart Bersih

1. Simpan semua pekerjaan Anda.
2. Tutup semua aplikasi yang sedang berjalan.
3. Klik **Start → Power → Restart** (bukan Shutdown, lalu nyalakan lagi).
4. Tunggu hingga PC menyala kembali dengan sempurna.

> **Catatan**: Pilih **Restart**, bukan **Shutdown**. Pada Windows 11, fitur "Fast Startup" membuat Shutdown tidak benar-benar mematikan sistem sepenuhnya, sedangkan Restart melakukannya.

#### Cek Pembaruan Windows

Setelah restart, cek apakah ada pembaruan yang tertunda:

1. Buka **Settings** (Win + I).
2. Navigasi ke **Windows Update**.
3. Klik **Check for updates**.
4. Jika ada update, klik **Download and install**.
5. Tunggu hingga selesai, lalu restart PC.

#### Cek Update History

1. Pada **Windows Update**, klik **Update history**.
2. Cari update yang gagal dengan error 0x80070643.
3. Catat KB number update yang gagal.
4. Jika error muncul setelah update tertentu, update tersebut mungkin penyebabnya.

#### Cek Update Opsional

1. Pada halaman **Windows Update**, klik **Advanced options**.
2. Pilih **Optional updates**.
3. Periksa tab **Driver updates** dan **Quality updates**.
4. Install jika ada yang tersedia.

---

### 2. Jalankan SFC dan DISM

System File Checker (SFC) dan Deployment Image Servicing and Management (DISM) adalah tools bawaan Windows untuk memperbaiki file sistem yang korup.

#### Menjalankan DISM Terlebih Dahulu

DISM memperbaiki image Windows yang menjadi sumber SFC. Jalankan DISM terlebih dahulu agar SFC memiliki sumber yang bersih:

1. Buka **Command Prompt as Administrator**:
   - Klik **Start**, ketik `cmd`.
   - Klik kanan **Command Prompt**, pilih **Run as administrator**.
   - Klik **Yes** pada prompt UAC.

2. Jalankan perintah berikut:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth
```

3. Tunggu hingga proses mencapai 100%. Proses ini bisa memakan waktu 10-20 menit.

4. Jika DISM gagal, coba dengan sumber alternatif:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth /Source:WIM:D:\sources\install.wim:1 /LimitAccess
```
   (Ganti `D:` dengan huruf drive USB instalasi Windows Anda)

5. Jika menggunakan file install.esd:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth /Source:ESD:D:\sources\install.esd:1 /LimitAccess
```

#### Menjalankan SFC

Setelah DISM selesai, jalankan SFC:

1. Pada Command Prompt Admin yang sama, jalankan:
```cmd
sfc /scannow
```

2. Tunggu hingga proses selesai. Hasil yang mungkin muncul:
   - **"Windows Resource Protection did not find any integrity violations"** — File sistem baik.
   - **"Windows Resource Protection found corrupt files and successfully repaired them"** — File diperbaiki.
   - **"Windows Resource Protection found corrupt files but was unable to fix some of them"** — Perlu langkah lanjutan.

3. Jika SFC menemukan file korup tapi tidak bisa memperbaiki, jalankan kembali:
```cmd
sfc /scannow
```

4. Untuk melihat detail file yang diperbaiki:
```cmd
findstr /c:"[SR]" %windir%\Logs\CBS\CBS.log > "%userprofile%\Desktop\sfc_details.txt"
```

5. Restart PC setelah selesai.

#### Jika SFC dan DISM Tidak Membantu

Jika kedua tools ini tidak menyelesaikan masalah:

- Jalankan SFC dalam **Safe Mode**.
- Gunakan USB instalasi Windows untuk menjalankan SFC offline.
- Lakukan **In-place Upgrade** (reinstall Windows tanpa kehilangan data).

---

### 3. Gunakan Troubleshooter Bawaan

Windows 11 memiliki troubleshooter bawaan yang dapat secara otomatis mendeteksi dan memperbaiki berbagai masalah.

#### Mengakses Troubleshooter

1. Buka **Settings** (Win + I).
2. Navigasi ke **System → Troubleshoot → Other troubleshooters**.

#### Windows Update Troubleshooter

1. Klik **Run** di samping **Windows Update**.
2. Troubleshooter akan memeriksa:
   - Layanan Windows Update.
   - Registry update.
   - Komponen update.
   - Folder SoftwareDistribution.
3. Ikuti instruksi di layar.
4. Restart PC setelah selesai.

#### Program Compatibility Troubleshooter

Jika error muncul saat install aplikasi tertentu:

1. Klik **Run** di samping **Program Compatibility Troubleshooter**.
2. Pilih aplikasi yang menyebabkan masalah.
3. Ikuti wizard untuk mengatur mode kompatibilitas.

#### Windows Installer Troubleshooter

Jika Windows Installer bermasalah:

1. Download **Microsoft Program Install and Uninstall Troubleshooter** dari Microsoft Support.
2. Jalankan tool.
3. Pilih **Installing** atau **Uninstalling**.
4. Pilih program yang bermasalah.
5. Tool akan memperbaiki registry keys yang terkait.

#### Membaca Hasil Troubleshooter

- **Green checkmark**: Masalah ditemukan dan diperbaiki.
- **Yellow exclamation**: Masalah ditemukan tapi tidak bisa diperbaiki otomatis.
- **Red X**: Masalah serius ditemukan.
- **No issues found**: Tidak ada masalah yang terdeteksi.

---

### 4. Reset komponen Windows Update

Jika Windows Update bermasalah, reset komponennya dapat membantu.

#### Langkah Reset Manual

1. Buka **Command Prompt as Administrator**.

2. Hentikan layanan Windows Update:
```cmd
net stop wuauserv
net stop bits
net stop cryptsvc
net stop msiserver
```

3. Ganti nama folder cache:
```cmd
ren C:\Windows\SoftwareDistribution SoftwareDistribution.old
ren C:\Windows\System32\catroot2 catroot2.old
```

4. Jalankan kembali layanan:
```cmd
net start wuauserv
net start bits
net start cryptsvc
net start msiserver
```

5. Restart PC dan coba cek update lagi.

#### Script Otomatis Reset Windows Update

Buat file `.bat` dengan isi berikut:

```cmd
@echo off
echo ========================================
echo Reset Windows Update Components
echo ========================================
echo.

net stop wuauserv
net stop bits
net stop cryptSvc
net stop msiserver

echo Menghapus cache...
del /s /q /f C:\Windows\SoftwareDistribution\*.*
rd /s /q C:\Windows\SoftwareDistribution

rd /s /q C:\Windows\System32\catroot2

echo Mereset registry...
reg delete "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate" /v AccountDomainSid /f
reg delete "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate" /v PingID /f
reg delete "HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate" /v SusClientId /f

echo Mereset Winsock...
netsh winsock reset
netsh winhttp reset proxy

echo Menjalankan kembali layanan...
net start wuauserv
net start bits
net start cryptSvc
net start msiserver

echo.
echo Reset selesai! Silakan restart PC Anda.
pause
```

Simpan sebagai `reset_wu.bat`, klik kanan, pilih **Run as administrator**.

#### Re-register DLL Windows Update

Jika reset di atas tidak cukup, coba re-register DLL yang terkait:

```cmd
regsvr32 msxml3.dll /s
regsvr32 msxml6.dll /s
regsvr32 softpub.dll /s
regsvr32 wintrust.dll /s
regsvr32 initpki.dll /s
regsvr32 dssenh.dll /s
regsvr32 rsaenh.dll /s
regsvr32 gpkcsp.dll /s
regsvr32 sccbase.dll /s
regsvr32 slbcsp.dll /s
regsvr32 cryptdlg.dll /s
regsvr32 wuapi.dll /s
regsvr32 wuaueng.dll /s
regsvr32 wuaueng1.dll /s
regsvr32 wucltux.dll /s
regsvr32 wudrv.dll /s
regsvr32 wups.dll /s
regsvr32 wups2.dll /s
regsvr32 wuwebv.dll /s
```

Restart PC setelah menjalankan perintah di atas.

---

### 5. Update driver penting

Driver yang usang atau tidak kompatibel bisa mengganggu proses instalasi.

#### Menggunakan Device Manager

1. Klik kanan **Start** → pilih **Device Manager**.
2. Perluas kategori dan cari driver dengan tanda seru kuning.
3. Klik kanan device → **Update driver**.
4. Pilih **Search automatically for drivers**.

#### Driver yang Perlu Diupdate Prioritas

**Display/GPU Driver**:
- NVIDIA: Unduh dari nvidia.com/drivers
- AMD: Unduh dari amd.com/support
- Intel: Unduh dari intel.com/support

**Chipset Driver**:
- Unduh dari vendor motherboard/laptop.
- Chipset driver penting untuk stabilitas sistem.

**Storage Controller Driver**:
- Cek di Device Manager → Storage controllers.
- Untuk NVMe, unduh dari vendor SSD.

**Network Adapter Driver**:
- Cek di Device Manager → Network adapters.
- Unduh dari vendor (Realtek, Intel, Broadcom).

#### Rollback Driver

Jika error muncul setelah update driver:

1. Buka **Device Manager**.
2. Klik kanan device → **Properties** → tab **Driver**.
3. Klik **Roll Back Driver**.
4. Restart PC.

#### Uninstall Driver Bermasalah

1. Buka **Device Manager**.
2. Klik kanan device → **Uninstall device**.
3. Centang **Attempt to remove the driver for this device**.
4. Klik **Uninstall**.
5. Restart PC.

---

### 6. Cek RAM dan disk

Masalah hardware bisa menyebabkan instalasi gagal.

#### Windows Memory Diagnostic

1. Tekan Win + R, ketik `mdsched.exe`, tekan Enter.
2. Pilih **Restart now and check for problems**.
3. PC akan restart dan menjalankan tes memori.
4. Hasil akan ditampilkan setelah login.

#### MemTest86

Jika Windows Memory Diagnostic tidak menemukan masalah:

1. Unduh MemTest86 dari memtest86.com.
2. Buat USB bootable.
3. Boot dari USB.
4. Jalankan tes minimal 4 pass.
5. Jika ada error, RAM perlu diganti.

#### Check Disk (CHKDSK)

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
chkdsk C: /f /r
```

3. Ketik `Y` untuk menjadwalkan scan saat restart.
4. Restart PC.
5. Tunggu scan selesai (1-3 jam).

#### CrystalDiskInfo

1. Unduh CrystalDiskInfo dari crystalmark.info.
2. Jalankan aplikasi.
3. Periksa status disk:
   - **Good**: Disk dalam kondisi baik.
   - **Caution**: Disk mulai bermasalah.
   - **Bad**: Disk rusak, segera ganti.

---

### 7. System Restore

System Restore mengembalikan sistem ke kondisi sebelum error muncul.

#### Mengaktifkan System Restore

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Pilih drive C: → klik **Configure**.
3. Pilih **Turn on system protection**.
4. Atur disk space usage (5-10%).
5. Klik **Apply → OK**.

#### Melakukan System Restore

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Klik **System Restore**.
3. Pilih **Choose a different restore point** → **Next**.
4. Centang **Show more restore points**.
5. Pilih restore point sebelum error muncul.
6. Klik **Scan for affected programs**.
7. Klik **Next → Finish → Yes**.
8. Tunggu proses selesai.

#### System Restore dari Safe Mode

Jika Windows tidak bisa boot normal:

1. Restart PC.
2. Saat booting, tahan **Shift** dan klik **Restart**.
3. Pilih **Troubleshoot → Advanced options → System Restore**.
4. Pilih restore point dan ikuti wizard.

---

### 8. Uninstall update terbaru

Jika error muncul setelah update tertentu, uninstall update tersebut.

#### Uninstall via Settings

1. Buka **Settings → Windows Update → Update history**.
2. Gulir ke bawah dan klik **Uninstall updates**.
3. Cari update terbaru yang terinstall sebelum error muncul.
4. Klik **Uninstall**.
5. Restart PC.

#### Uninstall via Command Prompt

1. Buka **Command Prompt as Administrator**.
2. Lihat daftar update:
```cmd
wmic qfe list brief /format:table
```

3. Catat KB number update yang ingin diuninstall.
4. Jalankan:
```cmd
wusa /uninstall /kb:XXXXXXX /quiet /norestart
```

5. Restart PC.

#### Uninstall via DISM

```cmd
dism /online /get-packages
dism /online /remove-package /packagename:Package_for_KBXXXXXXX
```

---

### 9. Perbaikan Registry

Registry yang rusak bisa menyebabkan error 0x80070643.

#### Backup Registry

1. Tekan Win + R, ketik `regedit`, tekan Enter.
2. Pilih **Computer** (root).
3. Klik **File → Export**.
4. Simpan file `.reg` di lokasi aman.

#### Reset Windows Installer Registry

1. Buka Registry Editor.
2. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\MSIServer
```

3. Pastikan nilai **Start** adalah `3` (Manual).
4. Jika tidak, ubah ke `3`.

5. Navigasi ke:
```
HKEY_CLASSES_ROOT\Installer\Products
```

6. Cari entry yang terkait dengan aplikasi yang gagal diinstall.
7. Jika ada entry korup, export terlebih dahulu sebagai backup, lalu hapus.

#### Re-register Windows Installer

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
msiexec /unregister
msiexec /regserver
```

3. Restart PC.

#### Peringatan tentang Registry Cleaner

Hindari penggunaan registry cleaner pihak ketiga. Registry cleaner yang terlalu agresif bisa menghapus entry penting dan justru menyebabkan error 0x80070643.

---

### 10. Safe Mode dan Clean Boot

Safe Mode dan Clean Boot membantu mengisolasi penyebab error.

#### Masuk ke Safe Mode

1. Buka **Settings → System → Recovery**.
2. Di samping **Advanced startup**, klik **Restart now**.
3. Pilih **Troubleshoot → Advanced options → Startup Settings → Restart**.
4. Tekan **4** atau **F4** untuk Safe Mode.

#### Menguji di Safe Mode

Coba install update atau aplikasi yang gagal di Safe Mode:
- Jika berhasil di Safe Mode: Penyebabnya adalah service, driver, atau aplikasi pihak ketiga.
- Jika gagal di Safe Mode: Masalah lebih dalam, kemungkinan file sistem inti rusak.

#### Clean Boot

1. Tekan Win + R, ketik `msconfig`, tekan Enter.
2. Pada tab **Services**:
   - Centang **Hide all Microsoft services**.
   - Klik **Disable all**.
3. Pada tab **Startup**, klik **Open Task Manager**.
4. Disable semua item startup.
5. Tutup Task Manager.
6. Klik **OK** pada System Configuration.
7. Restart PC.

#### Menguji dengan Clean Boot

Setelah Clean Boot, coba install yang gagal:
- Jika berhasil: Aktifkan service satu per satu untuk menemukan penyebab.
- Jika gagal: Masalah bukan dari software pihak ketiga.

#### Mengembalikan ke Boot Normal

1. Buka `msconfig`.
2. Klik **Normal startup**.
3. Aktifkan semua services dan startup items.
4. Restart PC.

---

### 11. Manual install update

Jika Windows Update gagal, coba install update secara manual.

#### Download Update Manual

1. Catat KB number update yang gagal dari Windows Update history.
2. Buka [Microsoft Update Catalog](https://www.catalog.update.microsoft.com).
3. Cari KB number di search bar.
4. Download update yang sesuai dengan versi Windows Anda.
5. Pilih yang sesuai:
   - **Windows 11 x64**: Untuk Windows 11 64-bit.
   - **Windows 11 ARM64**: Untuk Windows 11 ARM.
   - **Windows 10 x64**: Untuk Windows 10 64-bit.

#### Install Update Manual

1. Jalankan file `.msu` yang sudah didownload.
2. Ikuti wizard instalasi.
3. Tunggu hingga selesai.
4. Restart PC.
5. Cek Windows Update history untuk memastikan update berhasil.

#### Install .NET Framework Manual

Jika error terkait .NET Framework:

1. Buka **Settings → Apps → Optional features**.
2. Klik **View features**.
3. Cari ".NET Framework 3.5".
4. Centang dan klik **Next → Install**.

Atau via Command Prompt (Admin):
```cmd
DISM /Online /Enable-Feature /FeatureName:NetFx3 /All /LimitAccess /Source:D:\sources\sxs
```
(Ganti `D:` dengan huruf drive USB instalasi Windows)

#### Install Office Manual

Jika error terkait Microsoft Office:

1. Download **Microsoft Support and Recovery Assistant** dari Microsoft.
2. Jalankan tool.
3. Pilih masalah instalasi Office.
4. Ikuti wizard untuk repair atau reinstall Office.

---

### 12. Reset This PC sebagai opsi akhir

Jika semua langkah di atas tidak berhasil, Reset This PC adalah opsi terakhir.

#### Reset dengan Keep My Files

1. Buka **Settings → System → Recovery**.
2. Klik **Reset PC**.
3. Pilih **Keep my files**.
4. Pilih **Cloud download** atau **Local reinstall**.
5. Klik **Next → Reset**.
6. Tunggu proses selesai (30-60 menit).

#### In-Place Upgrade

Sebelum reset, coba In-Place Upgrade:

1. Unduh **Windows 11 Installation Assistant** dari Microsoft.
2. Jalankan tool.
3. Pilih **Keep personal files and apps**.
4. Ikuti wizard hingga selesai.
5. PC akan restart beberapa kali.

#### Clean Install (Opsi Terakhir)

Jika Reset This PC tidak berhasil:

1. Buat USB instalasi Windows 11 dengan **Media Creation Tool**.
2. Backup semua data penting.
3. Boot dari USB.
4. Pilih **Custom: Install Windows only (advanced)**.
5. Hapus semua partisi di disk sistem.
6. Install Windows dari awal.
7. Install semua driver dan software.

---

## Tips Pencegahan

### 1. Selalu Aktifkan System Restore

- Buka **Create a restore point**.
- Konfigurasi drive C: dengan disk space 5-10%.
- Buat restore point manual sebelum install software atau update besar.

### 2. Hindari Mematikan PC Paksa Saat Update

- Jangan tekan tombol power saat update.
- Jangan cabut kabel power.
- Tunggu hingga proses selesai.

### 3. Gunakan Antivirus Ringan

- Windows Defender sudah cukup untuk kebanyakan pengguna.
- Jika menggunakan antivirus pihak ketiga, matikan sementara saat install update besar.
- Hindari menjalankan lebih dari satu antivirus.

### 4. Backup Data Secara Berkala

Terapkan strategi backup 3-2-1:
- 3 copy data.
- 2 media berbeda.
- 1 copy offsite (cloud).

### 5. Update Driver Secara Berkala

- Cek update driver setiap 1-2 bulan.
- Gunakan software vendor resmi.
- Buat restore point sebelum update driver.

### 6. Jaga Kesehatan Disk

- Gunakan CrystalDiskInfo untuk cek kesehatan disk.
- Jangan isi disk lebih dari 80-90%.
- Jalankan CHKDSK secara berkala.
- Ganti disk sebelum terlalu tua.

### 7. Jaga Kebersihan Software

- Uninstall software yang tidak digunakan.
- Hindari install software dari sumber tidak terpercaya.
- Gunakan Microsoft Store jika memungkinkan.

### 8. Gunakan UPS

UPS mencegah kerusakan file sistem akibat power failure:
- Pilih UPS dengan kapasitas yang sesuai.
- Test UPS secara berkala.

### 9. Monitor Event Viewer

Cek Event Viewer secara berkala untuk mendeteksi masalah sebelum memburuk:
1. Klik kanan **Start** → **Event Viewer**.
2. Navigasi ke **Windows Logs → Application**.
3. Cari error dari **MsiInstaller** atau **Windows Update**.

### 10. Hindari Overclocking

Overclocking bisa menyebabkan ketidakstabilan sistem:
- Jika PC untuk pekerjaan penting, jangan overclock.
- Jika overclock, test stabilitas dengan Prime95 atau OCCT.

---

## FAQ

### Q: Apakah error 0x80070643 berbahaya?

Tidak secara langsung berbahaya, tapi menunjukkan ada masalah dengan sistem instalasi Windows. Jika dibiarkan, Windows Update tidak akan berfungsi dan beberapa aplikasi tidak bisa diinstall.

### Q: Berapa sering error ini muncul sebelum harus khawatir?

Jika error muncul setiap kali mencoba update atau install, segera lakukan perbaikan. Jika hanya muncul sekali dan berhasil setelah retry, mungkin hanya glitch sementara.

### Q: Apakah saya perlu menginstal ulang Windows?

Tidak selalu. Sebagian besar kasus dapat diatasi dengan SFC, DISM, dan reset komponen Windows Update. Clean install adalah opsi terakhir.

### Q: Apakah error ini disebabkan oleh virus?

Kemungkinan, tapi jarang. Malware bisa merusak file sistem yang menyebabkan error ini. Scan dengan Windows Defender untuk memastikan.

### Q: Bisakah saya mengabaikan error ini?

Tidak disarankan. Jika diabaikan, Windows Update tidak akan berfungsi, yang berarti PC tidak mendapatkan patch keamanan penting.

### Q: Apakah antivirus pihak ketiga menyebabkan error ini?

Ya, beberapa antivirus pihak ketiga bisa mengganggu proses instalasi. Coba matikan antivirus sementara saat install update, lalu nyalakan kembali setelah selesai.

### Q: Apakah error ini spesifik untuk Windows 11?

Tidak. Error ini juga muncul di Windows 10, 8, dan 7. Solusi mungkin sedikit berbeda tergantung versi Windows.

### Q: Berapa biaya perbaikan di service center?

- Software only: Rp 100.000 - Rp 300.000
- Clean install: Rp 150.000 - Rp 400.000
- Hardware replacement: Rp 500.000 - jutaan

### Q: Apakah .NET Framework Repair Tool bisa membantu?

Ya, jika error terkait .NET Framework. Download tool gratis dari Microsoft dan jalankan untuk memperbaiki instalasi .NET Framework.

### Q: Bagaimana cara mencegah error ini muncul lagi?

- Update Windows dan driver secara berkala.
- Jangan hard shutdown saat update.
- Gunakan antivirus dan scan teratur.
- Backup data secara berkala.
- Jaga kesehatan disk.

### Q: Apakah saya bisa install update secara manual?

Ya. Download update dari Microsoft Update Catalog berdasarkan KB number, lalu install secara manual. Ini sering berhasil jika Windows Update gagal.

### Q: Apakah reset komponen Windows Update aman?

Ya, reset komponen Windows Update aman. Folder SoftwareDistribution hanya berisi cache update yang akan dibuat ulang otomatis oleh Windows.

### Q: Apakah saya perlu koneksi internet untuk perbaikan?

Ya, beberapa langkah memerlukan internet:
- DISM /Online /Cleanup-Image /RestoreHealth (download dari server Microsoft).
- Download update manual.
- Download tools perbaikan.

### Q: Berapa lama waktu perbaikan?

- SFC: 10-30 menit.
- DISM: 10-20 menit.
- Reset komponen Windows Update: 5-10 menit.
- System Restore: 15-30 menit.
- Reset This PC: 30-60 menit.
- Clean install: 1-2 jam.

### Q: Apakah data saya akan hilang saat perbaikan?

- SFC, DISM, CHKDSK: Data aman.
- System Restore: Data aman, tapi software setelah restore point akan hilang.
- Reset This PC (Keep my files): Data aman, aplikasi dihapus.
- Reset This PC (Remove everything): Semua data hilang.
- Clean install: Semua data hilang.

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware atau file sistem inti yang rusak parah. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

### Tanda-Tanda Kerusakan Hardware

Segera bawa ke teknisi jika:

1. **Error muncul bahkan di Safe Mode** — Masalah pada file sistem inti.
2. **PC tidak bisa boot sama sekali** — Sistem rusak parah.
3. **CHKDSK menemukan banyak bad sector** — Disk rusak.
4. **RAM test menemukan error** — RAM perlu diganti.
5. **Disk tidak terdeteksi di BIOS** — Disk rusak.
6. **PC mati mendadak saat instalasi** — Power supply bermasalah.
7. **Bunyi aneh dari disk** — Hardware rusak.
8. **Suhu PC sangat tinggi** — Cooling system bermasalah.

### Yang Perlu Dibawa ke Service Center

- PC/laptop beserta charger.
- Bukti pembelian untuk klaim garansi.
- Keterangan masalah (kapan error muncul, apa yang gagal diinstall).
- Daftar langkah perbaikan yang sudah dicoba.
- Password Windows (jika diminta).
- Daftar software penting yang harus diinstall kembali.

### Estimasi Biaya Perbaikan

**Perbaikan Software:**
- Diagnosa dan troubleshooting: Rp 100.000 - Rp 250.000
- Clean install Windows: Rp 150.000 - Rp 400.000
- Driver installation: Rp 50.000 - Rp 150.000

**Perbaikan Hardware:**
- Penggantian RAM: Rp 300.000 - Rp 1.500.000
- Penggantian SSD: Rp 500.000 - Rp 2.000.000
- Penggantian HDD: Rp 400.000 - Rp 1.000.000
- Penggantian Power Supply: Rp 500.000 - Rp 2.000.000
- Penggantian Motherboard: Rp 1.500.000 - Rp 5.000.000+

### Memilih Teknisi yang Tepat

1. **Service Center Resmi**: Pilihan terbaik jika masih dalam garansi.
2. **Toko Komputer Terpercaya**: Untuk PC custom atau lewat garansi.
3. **Teknisi Freelance**: Untuk masalah software sederhana.

---

## Kesimpulan

Error 0x80070643 adalah error yang frustrating tapi sebagian besar kasus dapat diatasi dengan langkah-langkah sistematis. Kunci utama adalah:

1. **Jangan panik**: Error ini umum dan biasanya bisa diperbaiki.
2. **Ikuti langkah berurutan**: Mulai dari yang paling sederhana (restart) hingga yang paling kompleks (clean install).
3. **Backup data selalu**: Sebelum melakukan perbaikan apapun.
4. **Catat setiap langkah**: Untuk referensi jika perlu menghubungi teknisi.
5. **Jangan ragu minta bantuan**: Jika ragu, hubungi teknisi profesional.

Dengan mengikuti panduan ini, sebagian besar kasus error 0x80070643 dapat diatasi tanpa harus ke service center.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Referensi dan Sumber

1. Microsoft Documentation — [Windows Update Troubleshooter](https://support.microsoft.com/en-us/windows/windows-update-troubleshooter)
2. Microsoft Learn — [System File Checker (SFC)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc)
3. Microsoft Learn — [DISM Command-Line Options](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/deployment-image-servicing-and-management--dism--command-line-options)
4. Microsoft Support — [Microsoft Program Install and Uninstall Troubleshooter](https://support.microsoft.com/en-us/topic/fix-problems-that-block-programs-from-being-installed-or-removed-cca7d1b6-65a9-3d98-426b-e9f927e1eb3d)
5. Microsoft Update Catalog — [catalog.update.microsoft.com](https://www.catalog.update.microsoft.com)
6. Microsoft Support — [.NET Framework Repair Tool](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net40)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus error Windows, instalasi gagal, dan perbaikan hardware.

### Layanan Riz.Net

- **Service Laptop & PC**: Perbaikan hardware dan software untuk semua merek.
- **Instalasi Ulang Windows**: Clean install Windows 10/11 dengan driver lengkap.
- **Data Recovery**: Pemulihan data dari HDD/SSD yang rusak.
- **Virus & Malware Removal**: Pembersihan virus dan malware profesional.
- **Upgrade Hardware**: Upgrade RAM, SSD, GPU untuk performa lebih baik.
- **Networking**: Setup jaringan kabel dan Wi-Fi untuk rumah dan kantor.
- **Maintenance Berkala**: Perawatan rutin untuk menjaga performa PC.
- **Konsultasi IT**: Saran profesional untuk kebutuhan IT Anda.

### Hubungi Riz.Net

- **Website**: [riznetofficial.com](https://riznetofficial.com)
- **Lokasi**: Jakarta, Indonesia
- **Jam Operasional**: Senin - Sabtu, 09:00 - 21:00 WIB
- **Garansi**: Semua perbaikan dilengkapi garansi resmi

---

_Panduan ini disusun sebagai referensi umum untuk kasus: **Cara fix error 0x80070643 instalasi gagal total**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._