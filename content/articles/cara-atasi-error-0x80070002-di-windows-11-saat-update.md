---
title: "Cara Atase Error 0x80070002 Di Windows 11 Saat Update"
slug: "cara-atase-error-0x80070002-di-windows-11-saat-update"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/cara-atasi-error-0x80070002-di-windows-11-saat-update.webp"
author: "Rizelwinhaner"
readingTime: 14
canonicalUrl: "https://riznetofficial.com/cara-atasi-error-0x80070002-di-windows-11-saat-update"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "0x80070002",
  "update",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Cara atasi error 0x80070002 di Windows 11 saat update

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu Error 0x80070002?](#apa-itu-error-0x80070002)
3. [Kemungkinan Penyebab](#kemungkinan-penyebab)
4. [Gejala Umum Error](#gejala-umum-error)
5. [Skenario Umum Munculnya Error](#skenario-umum-munculnya-error)
6. [Persiapan Sebelum Memulai Perbaikan](#persiapan-sebelum-memulai-perbaikan)
7. [Langkah Solusi (Berurutan)](#langkah-solusi-berurutan)
   - 1. Restart PC dan cek pembaruan
   - 2. Jalankan Windows Update Troubleshooter
   - 3. Jalankan SFC dan DISM
   - 4. Reset komponen Windows Update
   - 5. Nonaktifkan antivirus sementara
   - 6. Hapus folder SoftwareDistribution
   - 7. Perbaiki registry
   - 8. Update driver penting
   - 9. Cek RAM dan disk
   - 10. System Restore
   - 11. Reset This PC sebagai opsi akhir
8. [Cara Diagnosa dengan Event Viewer](#cara-diagnosa-dengan-event-viewer)
9. [Cara Diagnosa dengan Command Prompt](#cara-diagnosa-dengan-command-prompt)
10. [Cara Update Manual dengan USB Bootable](#cara-update-manual-dengan-usb-bootable)
11. [Tips Pencegahan](#tips-pencegahan)
12. [FAQ](#faq)
13. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
14. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

Error ini umumnya terjadi karena file sistem korup, konflik driver, layanan Windows Update bermasalah, atau registry rusak. Ikuti langkah dari yang paling ringan terlebih dahulu.

Error 0x80070002 adalah salah satu error Windows Update yang paling umum di Windows 11. Error ini muncul saat Windows gagal menemukan file yang diperlukan untuk update. Pesan error yang muncul biasanya: "The system cannot find the file specified."

Error ini bisa terjadi saat:
- Windows Update gagal menemukan file update.
- Aplikasi gagal menemukan file yang diperlukan.
- System Restore gagal menemukan file.
- Backup gagal menemukan file.

Panduan ini akan membantu Anda mendiagnosis dan memperbaiki error 0x80070002 di Windows 11, mulai dari langkah sederhana hingga perbaikan lanjutan.

---

## Apa Itu Error 0x80070002?

### Penjelasan Teknis

Error 0x80070002 adalah Windows error code yang menunjukkan **file not found**. Dalam istilah teknis:

- **0x8007**: Prefix untuk Windows HRESULT.
- **0002**: Error code untuk ERROR_FILE_NOT_FOUND.

Error ini muncul saat sistem mencoba mengakses file yang tidak ada atau tidak bisa ditemukan. Dalam konteks Windows Update, ini berarti Windows Update mencoba mengakses file update yang tidak ada di lokasi yang diharapkan.

### Mekanisme Windows Update

Saat Windows Update berjalan, prosesnya melibatkan:

1. **Download**: Windows Update mendownload file update dari server Microsoft.
2. **Verify**: Windows Update memverifikasi file download (hash, signature).
3. **Stage**: Windows Update menempatkan file di folder staging.
4. **Install**: Windows Update menginstall file ke sistem.
5. **Commit**: Windows Update commit perubahan ke registry dan filesystem.

Jika file hilang di salah satu langkah, error 0x80070002 muncul.

### Penyebab Umum File Tidak Ditemukan

File bisa hilang karena:
- Download tidak lengkap (koneksi terputus).
- File dihapus oleh antivirus.
- File dihapus oleh cleanup tool.
- File korup dan tidak bisa diakses.
- Path file salah di registry.
- Permission file salah.

### Kapan Error 0x80070002 Muncul?

Error 0x80070002 bisa muncul dalam berbagai konteks:

1. **Windows Update**: Saat Windows Update gagal menemukan file update.
2. **System Restore**: Saat System Restore gagal menemukan file restore point.
3. **Backup**: Saat Backup gagal menemukan file yang akan di-backup.
4. **Aplikasi Install**: Saat aplikasi gagal menemukan file install.
5. **File Explorer**: Saat File Explorer gagal menemukan file.
6. **Command Prompt**: Saat command gagal menemukan file.

### Error Code Terkait

Error 0x80070002 sering muncul bersamaan dengan error Windows Update lain:

| Kode | Nama | Keterangan |
|------|------|------------|
| 0x80070002 | ERROR_FILE_NOT_FOUND | File tidak ditemukan |
| 0x80070003 | ERROR_PATH_NOT_FOUND | Path tidak ditemukan |
| 0x80070005 | ERROR_ACCESS_DENIED | Akses ditolak |
| 0x80070020 | ERROR_SHARING_VIOLATION | File sedang digunakan |
| 0x8007000D | ERROR_INVALID_DATA | Data tidak valid |
| 0x800F081F | CBS_E_SOURCE_MISSING | Source file hilang |
| 0x80240034 | WU_E_DOWNLOAD_FAILED | Download gagal |
| 0xC1900107 | MOSETUP_E_INSTALL_HASH_MISSING | Hash file hilang |

---

## Kemungkinan Penyebab

### 1. File Sistem (System File) Korup

File sistem yang korup adalah penyebab umum error 0x80070002:

- **File Windows Update rusak**: File di folder `SoftwareDistribution` rusak atau hilang.
- **File sistem Windows rusak**: File inti Windows (`ntoskrnl.exe`, `hal.dll`, `winload.efi`) rusak.
- **File DLL rusak**: File DLL yang diperlukan untuk Windows Update rusak.
- **File registry rusak**: File registry (`SYSTEM`, `SOFTWARE`, `SAM`, `SECURITY`) rusak.

Penyebab file sistem korup:
- Pemadaman listrik mendadak saat PC sedang menyala.
- Hard shutdown (mematikan PC paksa dengan tombol power).
- Malware yang memodifikasi file sistem.
- Bad sector pada disk.
- Update Windows yang gagal dan meninggalkan file setengah tulis.

### 2. Download Tidak Lengkap

Windows Update mendownload file update dari server Microsoft. Jika download tidak lengkap (karena koneksi terputus, server down, dll.), file tidak lengkap dan error 0x80070002 muncul.

### 3. Antivirus Menghapus File

Antivirus yang terlalu agresif bisa menghapus file update yang dianggap malware (false positive). Akibatnya, file hilang dan error 0x80070002 muncul.

### 4. Cleanup Tool Menghapus File

Cleanup tool (CCleaner, Windows Disk Cleanup, Storage Sense) bisa menghapus file update yang masih diperlukan. Akibatnya, file hilang dan error 0x80070002 muncul.

### 5. Registry Rusak

Registry yang rusak bisa menyebabkan error:

- Registry key Windows Update rusak.
- Registry key path file salah.
- Registry key COM rusak.
- Registry permission salah.

### 6. Service Windows Bermasalah

Service Windows yang bermasalah bisa menyebabkan error:

- **Windows Update service (wuauserv)**: Service yang mengelola Windows Update.
- **Background Intelligent Transfer Service (BITS)**: Service yang mengelola download background.
- **Cryptographic service (CryptSvc)**: Service yang mengelola certificate.
- **Windows Installer service (msiserver)**: Service yang mengelola install aplikasi.

Jika salah satu service ini bermasalah (crash, stuck, korup), Windows Update bisa gagal.

### 7. Konflik Driver

Driver yang konflik bisa menyebabkan error:

- Driver storage controller yang bug.
- Driver filesystem yang bug.
- Driver network yang bug.

### 8. Hardware (RAM/HDD/SSD) Bermasalah

Masalah hardware bisa menyebabkan file korup:

- **RAM rusak**: Data korup saat di memori.
- **HDD bad sector**: File korup di bad sector.
- **SSD controller rusak**: File korup saat write.
- **Kabel SATA longgar**: Koneksi tidak stabil.

### 9. Permission File Salah

Permission file yang salah bisa menyebabkan error:

- File tidak punya permission untuk SYSTEM.
- File tidak punya permission untuk TrustedInstaller.
- File tidak punya permission untuk Administrator.

### 10. Malware atau Virus

Malware atau virus bisa menyebabkan error:

- Malware menghapus file update.
- Malware memodifikasi file sistem.
- Malware mengganggu service Windows.

### 11. Waktu dan Tanggal Salah

Waktu dan tanggal yang salah bisa menyebabkan Windows Update gagal:
- Sertifikat SSL dianggap kedaluwarsa.
- Windows Update server menolak koneksi.
- File update dianggap tidak valid.

### 12. Proxy atau VPN

Proxy atau VPN bisa menyebabkan Windows Update gagal:
- Proxy memblokir server Windows Update.
- VPN mengubah DNS yang menyebabkan resolusi gagal.
- SSL inspection oleh proxy menyebabkan sertifikat tidak valid.

---

## Gejala Umum Error

### Gejala Utama

- Windows Update gagal dengan error 0x80070002.
- System Restore gagal dengan error 0x80070002.
- Aplikasi gagal install dengan error 0x80070002.
- PC menampilkan pesan "The system cannot find the file specified."

### Gejala di Windows Update

- Windows Update menampilkan "There were some problems installing updates, but we'll try again later."
- Windows Update menampilkan error code 0x80070002.
- Windows Update stuck di "Downloading..." atau "Installing...".
- Windows Update history menampilkan "Failed" dengan error 0x80070002.

### Gejala di System Restore

- System Restore gagal dengan error 0x80070002.
- System Restore menampilkan "The system cannot find the file specified."
- System Restore menampilkan "System Restore did not complete successfully."

### Gejala di Aplikasi

- Aplikasi gagal install dengan error 0x80070002.
- Aplikasi gagal update dengan error 0x80070002.
- Aplikasi menampilkan "The system cannot find the file specified."

### Gejala di Event Viewer

- Event ID 16 dari WindowsUpdateClient.
- Event ID 20 dari WindowsUpdateClient.
- Event ID 1001 dari WindowsUpdateClient.
- Event ID 7000 dari Service Control Manager.

---

## Skenario Umum Munculnya Error

### Skenario 1: Saat Windows Update

PC mencoba menginstall update Windows. Tiba-tiba muncul error 0x80070002. Update gagal.

**Penyebab umum**: File update tidak ditemukan (download tidak lengkap, file dihapus, atau path salah).

### Skenario 2: Saat System Restore

PC mencoba melakukan System Restore. Tiba-tiba muncul error 0x80070002. Restore gagal.

**Penyebab umum**: File restore point tidak ditemukan (restore point korup, file dihapus, atau path salah).

### Skenario 3: Saat Install Aplikasi

PC mencoba menginstall aplikasi. Tiba-tiba muncul error 0x80070002. Install gagal.

**Penyebab umum**: File install tidak ditemukan (installer korup, file dihapus, atau path salah).

### Skenario 4: Setelah Update Windows

Setelah update Windows, PC menampilkan error 0x80070002 saat mencoba melakukan tindakan tertentu.

**Penyebab umum**: Update Windows mengubah path atau permission yang menyebabkan file tidak ditemukan.

### Skenario 5: Setelah Cleanup Tool

Setelah menjalankan cleanup tool (CCleaner, Windows Disk Cleanup), PC menampilkan error 0x80070002.

**Penyebab umum**: Cleanup tool menghapus file yang masih diperlukan.

### Skenario 6: Setelah Antivirus Scan

Setelah antivirus scan, PC menampilkan error 0x80070002.

**Penyebab umum**: Antivirus menghapus file update yang dianggap malware (false positive).

### Skenario 7: Setelah Ganti Hardware

Setelah ganti hardware (HDD ke SSD, tambah RAM), PC menampilkan error 0x80070002.

**Penyebab umum**: Driver baru konflik atau path berubah.

### Skenario 8: Setelah Malware Attack

PC terkena malware. Setelah malware dihapus, PC menampilkan error 0x80070002.

**Penyebab umum**: Malware menghapus file sistem atau update.

---

## Persiapan Sebelum Memulai Perbaikan

### 1. Catat Informasi Error

Catat informasi berikut:
- Kapan error muncul (saat Windows Update, System Restore, install aplikasi, dll.).
- Apa yang Anda lakukan sebelum error muncul.
- Apakah error muncul setelah update, cleanup, atau ganti hardware.
- Apakah ada pesan error lain yang menyertai.
- Apakah error muncul di semua aplikasi atau hanya satu.

### 2. Backup Data

Sebelum melakukan perbaikan:
1. Backup data ke cloud atau external HDD.
2. Catat akun dan password.
3. Catat aplikasi yang terinstall.

### 3. Siapkan Tools

- **Command Prompt** dengan akses Administrator.
- **Windows Update Troubleshooter** (download dari Microsoft).
- **Event Viewer** untuk cek log.
- **Device Manager** untuk update driver.
- **USB bootable Windows 11** (jika perlu).

### 4. Catat Informasi Sistem

Catat informasi sistem:
- Versi Windows (Home, Pro, Education).
- Build Windows (cek di Settings → System → About).
- Update terakhir yang berhasil.
- Update terakhir yang gagal.

### 5. Buat Restore Point

Sebelum melakukan perbaikan:
1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Klik **Create**.
3. Beri nama restore point.
4. Klik **Create**.
5. Tunggu hingga selesai.

---

## Langkah Solusi (Berurutan)

### 1. Restart PC dan cek pembaruan

Banyak masalah hilang setelah restart bersih. Setelah menyala, buka **Settings → Windows Update → Check for updates**.

#### Mengapa Restart Membantu?

Restart PC membersihkan:
- Memory (RAM).
- Cache sementara.
- Service yang crash.
- Proses background yang bermasalah.
- File lock yang stuck.

Jika error 0x80070002 disebabkan oleh service yang crash atau file lock yang stuck, restart akan memperbaikinya.

#### Cara Restart PC

1. Klik **Start → Power → Restart** (bukan Shutdown, lalu nyalakan lagi).
2. Tunggu hingga PC menyala kembali.
3. Coba Windows Update lagi.

---

### 2. Jalankan Windows Update Troubleshooter

**Settings → System → Troubleshoot → Other troubleshooters → Windows Update → Run**.

#### Mengapa Troubleshooter Membantu?

Windows Update Troubleshooter adalah tool otomatis yang mendeteksi dan memperbaiki masalah Windows Update. Troubleshooter melakukan hal berikut:

1. **Cek service Windows Update**: Memastikan service berjalan.
2. **Cek service BITS**: Memastikan service BITS berjalan.
3. **Cek service CryptSvc**: Memastikan service CryptSvc berjalan.
4. **Cek folder SoftwareDistribution**: Memastikan folder tidak korup.
5. **Cek folder catroot2**: Memastikan folder tidak korup.
6. **Cek registry**: Memastikan registry Windows Update tidak rusak.
7. **Cek permission**: Memastikan permission file benar.

Jika ada yang gagal, Troubleshooter mencoba memperbaikinya secara otomatis.

#### Cara Menjalankan Troubleshooter

1. Buka **Settings → System → Troubleshoot → Other troubleshooters**.
2. Cari **Windows Update**.
3. Klik **Run**.
4. Tunggu hingga Troubleshooter selesai analisis.
5. Jika ada masalah yang ditemukan, klik **Apply this fix**.
6. Restart PC.
7. Coba Windows Update lagi.

---

### 3. Jalankan SFC dan DISM

Buka **Command Prompt (Admin)** lalu jalankan:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```
Tunggu hingga 100% lalu restart.

#### Mengapa SFC dan DISM Membantu?

**SFC (System File Checker)** memeriksa dan memperbaiki file sistem Windows yang korup:
- SFC memindai semua file sistem.
- Jika ada file yang korup, SFC mengganti dengan file dari `WinSxS` folder.
- Jika file di `WinSxS` juga rusak, SFC gagal (perlu DISM).

**DISM (Deployment Image Servicing and Management)** memperbaiki image Windows:
- DISM memperbaiki file di `WinSxS` folder.
- DISM menggunakan Windows Update sebagai sumber file.
- Jika Windows Update bermasalah, DISM bisa menggunakan USB bootable sebagai sumber.

#### Cara Menjalankan SFC

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
sfc /scannow
```

3. Tunggu hingga selesai (15-30 menit).
4. Hasil yang mungkin muncul:
   - "Windows Resource Protection did not find any integrity violations" — Tidak ada file yang korup.
   - "Windows Resource Protection found corrupt files and successfully repaired them" — File korup ditemukan dan diperbaiki.
   - "Windows Resource Protection found corrupt files but was unable to fix some of them" — File korup tidak bisa diperbaiki. Jalankan DISM.

#### Cara Menjalankan DISM

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth
```

3. Tunggu hingga selesai (15-30 menit).
4. Jika DISM gagal (karena Windows Update bermasalah), gunakan USB bootable:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth /Source:WIM:D:\sources\install.wim:1 /LimitAccess
```

   - `D:` = drive letter USB bootable.
   - Jika USB menggunakan install.esd, ganti `WIM` dengan `ESD`.

5. Setelah DISM selesai, jalankan SFC lagi:
```cmd
sfc /scannow
```

6. Restart PC.

---

### 4. Reset komponen Windows Update

```cmd
net stop wuauserv
net stop bits
net stop appidsvc
net stop cryptsvc
ren C:\Windows\SoftwareDistribution SoftwareDistribution.old
ren C:\Windows\System32\catroot2 catroot2.old
net start wuauserv
net start bits
net start appidsvc
net start cryptsvc
```

#### Mengapa Reset Komponen Windows Update Membantu?

Komponen Windows Update bisa korup seiring waktu:
- **SoftwareDistribution**: Folder yang menyimpan download update. Bisa korup atau file hilang.
- **catroot2**: Folder yang menyimpan certificate. Bisa korup.
- **wuauserv**: Service Windows Update. Bisa crash atau stuck.
- **BITS**: Service download background. Bisa crash atau stuck.
- **appidsvc**: Service application identity. Bisa crash.
- **cryptsvc**: Service cryptographic. Bisa crash.

Reset komponen menghentikan service, mengganti nama folder (efektif menghapus), dan memulai service lagi. Windows akan membuat folder baru yang bersih.

#### Cara Reset Komponen Windows Update

1. Buka **Command Prompt as Administrator**.
2. Hentikan service Windows Update:
```cmd
net stop wuauserv
net stop bits
net stop appidsvc
net stop cryptsvc
```

3. Ganti nama folder SoftwareDistribution:
```cmd
ren C:\Windows\SoftwareDistribution SoftwareDistribution.old
```

4. Ganti nama folder catroot2:
```cmd
ren C:\Windows\System32\catroot2 catroot2.old
```

5. Mulai service Windows Update:
```cmd
net start wuauserv
net start bits
net start appidsvc
net start cryptsvc
```

6. Restart PC.
7. Coba Windows Update lagi.

#### Script Otomatis

Jika tidak ingin manual, gunakan script otomatis:

1. Buka Notepad.
2. Copy-paste:
```cmd
@echo off
net stop wuauserv
net stop bits
net stop appidsvc
net stop cryptsvc
ren C:\Windows\SoftwareDistribution SoftwareDistribution.old
ren C:\Windows\System32\catroot2 catroot2.old
net start wuauserv
net start bits
net start appidsvc
net start cryptsvc
echo Reset complete. Press any key to exit.
pause
```

3. Save as `reset_wu.bat`.
4. Klik kanan → **Run as administrator**.
5. Tunggu hingga selesai.
6. Restart PC.

---

### 5. Nonaktifkan antivirus sementara

Antivirus yang terlalu agresif bisa menghapus file update yang dianggap malware (false positive).

#### Mengapa Antivirus Menyebabkan Error?

Antivirus melakukan real-time scan:
1. Saat Windows Update mendownload file, antivirus mendeteksi file.
2. Antivirus menghapus file yang dianggap malware (false positive).
3. Windows Update mencoba mengakses file, tapi file hilang.
4. Error 0x80070002 muncul.

#### Nonaktifkan Windows Defender

1. Buka **Settings → Privacy & security → Windows Security**.
2. Klik **Virus & threat protection**.
3. Di **Virus & threat protection settings**, klik **Manage settings**.
4. Matikan **Real-time protection**.
5. Matikan **Cloud-delivered protection**.
6. Coba Windows Update lagi.

> **PERINGATAN**: Matikan antivirus hanya sementara. Nyalakan kembali setelah Windows Update selesai.

#### Nonaktifkan Antivirus Pihak Ketiga

1. Buka antivirus yang terinstall.
2. Cari pengaturan **Real-time protection** atau **Shield**.
3. Matikan sementara.
4. Coba Windows Update lagi.
5. Nyalakan kembali setelah selesai.

#### Tambahkan Pengecualian untuk Windows Update

Jika tidak ingin mematikan antivirus sepenuhnya:

1. Buka antivirus.
2. Cari pengaturan **Exclusions** atau **Exceptions**.
3. Tambahkan folder berikut:
   - `C:\Windows\SoftwareDistribution`
   - `C:\Windows\System32\catroot2`
   - `C:\Windows\WinSxS`

4. Tambahkan file berikut:
   - `C:\Windows\System32\wuaueng.dll`
   - `C:\Windows\System32\wuauclt.exe`
   - `C:\Windows\System32\wuapi.dll`

5. Coba Windows Update lagi.

---

### 6. Hapus folder SoftwareDistribution

Jika reset komponen (langkah 4) tidak membantu, hapus folder SoftwareDistribution sepenuhnya.

#### Cara Menghapus SoftwareDistribution

1. Buka **Command Prompt as Administrator**.
2. Hentikan service:
```cmd
net stop wuauserv
net stop bits
```

3. Hapus folder:
```cmd
rmdir /s /q C:\Windows\SoftwareDistribution
```

4. Mulai service:
```cmd
net start wuauserv
net start bits
```

5. Restart PC.
6. Coba Windows Update lagi. Windows akan membuat folder SoftwareDistribution baru.

#### Jika Folder Tidak Bisa Dihapus

Jika folder tidak bisa dihapus (karena file dikunci):

1. Boot ke **Safe Mode**.
2. Hapus folder di Safe Mode.
3. Restart ke mode normal.
4. Coba Windows Update lagi.

---

### 7. Perbaiki registry

Registry yang rusak bisa menyebabkan error 0x80070002. Perbaiki registry dengan menghapus key yang rusak dan biarkan Windows membuat ulang.

> **PERINGATAN**: Edit registry berisiko. Salah edit bisa menyebabkan Windows tidak boot. Backup registry sebelum edit.

#### Backup Registry

1. Tekan Win + R, ketik `regedit`, tekan Enter.
2. Klik **File → Export**.
3. Pilih **All** di Export range.
4. Save dengan nama `registry_backup.reg`.
5. Jika ada masalah, double-click file `.reg` untuk restore.

#### Hapus Registry Key Windows Update

1. Buka **Registry Editor**.
2. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate
```

3. Hapus subkey **WindowsUpdate** (klik kanan → Delete).
4. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SOFTWARE\Policies\Microsoft\Windows\WindowsUpdate
```

5. Hapus subkey **WindowsUpdate** (jika ada).
6. Restart PC.
7. Coba Windows Update lagi. Windows akan membuat registry key baru.

#### Perbaiki Registry Key DependService

1. Buka **Registry Editor**.
2. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\wuauserv
```

3. Cek **DependOnService** di sebelah kanan.
4. Nilai harus: **rpcss**.
5. Jika salah, double-click dan ubah ke **rpcss**.
6. Restart PC.

---

### 8. Update driver penting

Buka **Device Manager** → update driver Display, Storage, Network. Untuk laptop, unduh driver dari situs resmi vendor.

#### Mengapa Update Driver Membantu?

Driver yang usang atau bug bisa menyebabkan error 0x80070002:
- Driver storage controller yang bug bisa menyebabkan file korup.
- Driver filesystem yang bug bisa menyebabkan file tidak ditemukan.
- Driver network yang bug bisa menyebabkan download update gagal.

#### Cara Update Driver

1. Klik kanan **Start** → **Device Manager**.
2. Perluas kategori:
   - **Display adapters**: Update driver GPU.
   - **Storage controllers**: Update driver storage.
   - **Network adapters**: Update driver network.

3. Klik kanan device → **Update driver**.
4. Pilih **Search automatically for drivers**.
5. Jika ditemukan, install dan restart.

#### Install Driver dari Vendor

Untuk driver terbaru:
1. Kunjungi situs vendor:
   - **Dell**: dell.com/support
   - **HP**: hp.com/support
   - **Lenovo**: lenovo.com/support
   - **ASUS**: asus.com/support
   - **Acer**: acer.com/support

2. Cari model laptop/PC Anda.
3. Download driver terbaru.
4. Install dan restart.

---

### 9. Cek RAM dan disk

Jalankan `mdsched.exe` (Windows Memory Diagnostic) dan `chkdsk C: /f /r` melalui Command Prompt admin.

#### Mengapa Cek RAM dan Disk Membantu?

RAM yang rusak bisa menyebabkan data korup saat di memori. Disk yang bad sector bisa menyebabkan file korup atau hilang.

#### Cek RAM dengan Windows Memory Diagnostic

1. Tekan Win + R, ketik `mdsched.exe`, tekan Enter.
2. Pilih **Restart now and check for problems**.
3. PC akan restart dan menjalankan memory diagnostic.
4. Tunggu hingga selesai (15-30 menit).
5. PC akan restart lagi.
6. Hasil akan muncul di Event Viewer.

#### Cek RAM dengan MemTest86

Jika Windows Memory Diagnostic tidak menemukan masalah, gunakan MemTest86:

1. Download MemTest86 dari passmark.com.
2. Buat USB bootable MemTest86.
3. Boot dari USB.
4. Jalankan test (bisa memakan waktu 1-4 jam).
5. Jika ada error, RAM rusak dan perlu diganti.

#### Cek Disk dengan CHKDSK

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
chkdsk C: /f /r
```

   - `/f`: Perbaiki error filesystem.
   - `/r`: Cari dan pulihkan bad sector.

3. Jika muncul prompt "Schedule the volume to be checked the next time the system restarts?", ketik `Y` dan tekan Enter.
4. Restart PC.
5. CHKDSK akan berjalan sebelum Windows menyala (bisa memakan waktu 1-3 jam).
6. Setelah selesai, PC akan restart ke Windows.

#### Interpretasi Hasil CHKDSK

- **"Windows has scanned the file system and found no problems"** — Filesystem baik.
- **"Windows has made corrections to the file system"** — Error ditemukan dan diperbaiki.
- **"Windows found problems with the file system"** — Error tidak bisa diperbaiki otomatis.
- **"XXXX KB in bad sectors"** — Ada bad sector. Jika jumlahnya besar, disk perlu diganti.

---

### 10. System Restore

Ketik **Create a restore point** → **System Restore** → pilih titik sebelum error muncul.

#### Mengapa System Restore Membantu?

System Restore mengembalikan sistem ke kondisi sebelum error muncul:
- File sistem dikembalikan ke kondisi restore point.
- Registry dikembalikan ke kondisi restore point.
- Driver dikembalikan ke kondisi restore point.
- Aplikasi yang diinstall setelah restore point dihapus.

#### Cara Melakukan System Restore

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Klik **System Restore**.
3. Klik **Next**.
4. Centang **Show more restore points**.
5. Pilih restore point sebelum error muncul.
6. Klik **Scan for affected programs** untuk melihat aplikasi yang akan dihapus.
7. Klik **Next → Finish → Yes**.
8. Tunggu proses selesai (15-30 menit).
9. PC akan restart.

#### Jika System Restore Gagal dengan Error 0x80070002

Jika System Restore juga gagal dengan error 0x80070002, ini menunjukkan file restore point juga rusak. Lanjut ke langkah berikutnya (Reset This PC).

#### Jika Tidak Ada Restore Point

Jika tidak ada restore point:
1. System Restore mungkin tidak aktif.
2. Lanjut ke langkah berikutnya (Reset This PC).
3. Atau lakukan Clean Install.

---

### 11. Reset This PC sebagai opsi akhir

**Settings → System → Recovery → Reset this PC → Keep my files**.

#### Reset vs Clean Install

| Aspek | Reset This PC | Clean Install |
|-------|---------------|---------------|
| Data | Keep my files (opsional) | Semua hilang |
| Driver | Beberapa driver tetap | Install ulang semua |
| Aplikasi | Pihak ketiga dihapus | Tidak ada |
| Waktu | 30-60 menit | 1-2 jam |
| USB | Tidak diperlukan | Diperlukan |
| Garansi | Tidak membatalkan | Tidak membatalkan |

#### Cara Reset This PC

1. Buka **Settings → System → Recovery**.
2. Klik **Reset PC**.
3. Pilih **Keep my files** (jika ingin menyimpan data) atau **Remove everything** (jika ingin bersih).
4. Pilih **Cloud download** atau **Local reinstall**.
5. Klik **Next → Reset**.
6. Tunggu proses selesai (30-60 menit).

#### Setelah Reset

1. Install driver (Windows Update akan bantu).
2. Install aplikasi yang diperlukan.
3. Setup pengaturan.
4. Coba Windows Update lagi.

---

## Cara Diagnosa dengan Event Viewer

Event Viewer menyimpan log sistem, termasuk log Windows Update.

### Cara Membuka Event Viewer

1. Klik kanan **Start** → **Event Viewer**.
2. Atau tekan Win + R, ketik `eventvwr.msc`, tekan Enter.

### Cek Log Windows Update

1. Navigasi ke **Applications and Services Logs → Microsoft → Windows → WindowsUpdateClient → Operational**.
2. Cari error atau warning.
3. Baca pesan di setiap event.

### Event ID Penting

| Event ID | Sumber | Arti |
|----------|--------|------|
| 16 | WindowsUpdateClient | Windows Update gagal |
| 20 | WindowsUpdateClient | Windows Update install gagal |
| 1001 | WindowsUpdateClient | Windows Update success |
| 7000 | Service Control Manager | Service gagal start |
| 7001 | Service Control Manager | Service gagal stop |
| 7034 | Service Control Manager | Service crash |
| 7031 | Service Control Manager | Service unexpected terminate |

### Cek Log System

1. Navigasi ke **Windows Logs → System**.
2. Filter dengan "Windows Update" atau "wuauserv".
3. Cari error atau warning.

### Cek Log Application

1. Navigasi ke **Windows Logs → Application**.
2. Filter dengan "Windows Update" atau "Microsoft-Windows-WindowsUpdateClient".
3. Cari error atau warning.

### Cek Log Setup

1. Navigasi ke **Windows Logs → Setup**.
2. Cari error terkait update atau install.
3. Baca pesan di setiap event.

---

## Cara Diagnosa dengan Command Prompt

Command Prompt adalah tool yang powerful untuk mendiagnosis masalah Windows Update.

### 1. Cek Status Service Windows Update

```cmd
sc query wuauserv
sc query bits
sc query appidsvc
sc query cryptsvc
```

Cek:
- **STATE**: Harus "RUNNING" (jika service berjalan) atau "STOPPED" (jika service berhenti).
- Jika service "STOPPED" tapi harusnya "RUNNING", start service:
```cmd
net start wuauserv
net start bits
net start appidsvc
net start cryptsvc
```

### 2. Cek Log Windows Update

```cmd
dism /online /get-packages
```

Perintah ini menampilkan daftar package yang terinstall. Cari package yang gagal.

### 3. Cek Error Windows Update

```cmd
findstr /c:"[ERROR]" %windir%\WindowsUpdate.log
```

Perintah ini menampilkan error di Windows Update log.

### 4. Cek File Corruption

```cmd
dism /online /cleanup-image /scanhealth
```

Perintah ini memindai image Windows untuk corruption.

### 5. Cek Health Image

```cmd
dism /online /cleanup-image /checkhealth
```

Perintah ini cek apakah image Windows dapat di-repair.

### 6. Cek Version Windows Update

```cmd
dism /online /get-packages /format:table
```

Perintah ini menampilkan daftar package dalam format tabel.

### 7. Cek Status Update

```cmd
wmic qfe list brief /format:table
```

Perintah ini menampilkan daftar update yang terinstall.

### 8. Cek File yang Tidak Ditemukan

```cmd
where wuauclt.exe
where wuaueng.dll
```

Perintah ini mengecek apakah file Windows Update ada di lokasi yang benar.

---

## Cara Update Manual dengan USB Bootable

Jika Windows Update tetap gagal, Anda bisa update manual dengan USB bootable.

### Langkah 1: Buat USB Bootable Windows 11

1. Siapkan USB flashdisk minimal 8 GB.
2. Buka [Microsoft Download Windows 11](https://www.microsoft.com/en-us/software-download/windows11).
3. Download **Media Creation Tool**.
4. Jalankan Media Creation Tool.
5. Pilih **Create installation media (USB flash drive, DVD, or ISO file) for another PC**.
6. Pilih bahasa, edisi (Windows 11), dan arsitektur (64-bit).
7. Pilih **USB flash drive**.
8. Pilih USB flashdisk Anda.
9. Tunggu proses selesai (10-20 menit).

### Langkah 2: Update Manual

1. Colokkan USB bootable ke PC.
2. Buka File Explorer.
3. Buka USB bootable.
4. Jalankan **setup.exe**.
5. Klik **Next**.
6. Klik **Change how Setup downloads updates** → **Not right now**.
7. Klik **Next**.
8. Klik **Install**.
9. Tunggu hingga selesai (30-60 menit).
10. PC akan restart dan update ke versi terbaru.

### Keuntungan Update Manual

- Tidak butuh Windows Update (yang bermasalah).
- Bisa update ke versi spesifik.
- Bisa upgrade dari versi lama ke versi terbaru.
- Data dan aplikasi tetap (jika pilih "Keep personal files and apps").

---

## Tips Pencegahan

### 1. Selalu Aktifkan System Restore

System Restore adalah penyelamat ketika masalah muncul:

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Pilih drive C: → **Configure** → **Turn on system protection**.
3. Atur disk space 5-10%.
4. Klik **Apply → OK**.
5. Buat restore point manual sebelum update besar atau install software.

### 2. Hindari Mematikan PC Paksa Saat Update

- Jangan tekan tombol power saat update berlangsung.
- Jangan cabut kabel power.
- Tunggu hingga proses selesai.
- Jika update stuck, tunggu minimal 1 jam sebelum hard shutdown.

### 3. Gunakan Antivirus Ringan

- Windows Defender cukup untuk kebanyakan pengguna.
- Jika menggunakan antivirus pihak ketiga, pilih yang ringan.
- Hindari antivirus yang terlalu agresif (menghapus file update).
- Tambahkan pengecualian untuk folder Windows Update.

### 4. Backup Data Secara Berkala

Terapkan aturan 3-2-1:
- 3 copy data.
- 2 media berbeda.
- 1 copy offsite (cloud).

### 5. Update Windows Secara Berkala

- Jangan tunda update terlalu lama.
- Update mencakup patch keamanan.
- Update yang tertunda bisa menumpuk dan menyebabkan masalah.

### 6. Jangan Install Software dari Sumber Tidak Terpercaya

- Install software hanya dari website resmi.
- Jangan download software dari situs crack atau torrent.
- Software dari sumber tidak terpercaya bisa mengandung malware.

### 7. Scan Malware Secara Berkala

- Jalankan Windows Defender full scan setiap 1-2 minggu.
- Atau gunakan Malwarebytes untuk scan lebih menyeluruh.

### 8. Jangan Ubah Permission File Sistem

- Jangan mengubah permission file di `C:\Windows`.
- Jangan mengubah permission file di `C:\Program Files`.
- Jangan mengubah permission registry.
- Mengubah permission bisa menyebabkan error 0x80070002.

### 9. Bersihkan SoftwareDistribution Secara Berkala

Jika sering mengalami error Windows Update:
1. Hentikan service Windows Update.
2. Hapus folder SoftwareDistribution.
3. Mulai service Windows Update.
4. Windows akan membuat folder baru yang bersih.

### 10. Gunakan UPS

UPS mencegah file sistem korup akibat power failure:
- Pilih UPS dengan kapasitas yang sesuai.
- Test UPS secara berkala.
- Hubungkan PC dan monitor ke UPS.

### 11. Cek Tanggal dan Waktu

Pastikan tanggal dan waktu PC benar:
1. Buka **Settings → Time & language → Date & time**.
2. Aktifkan **Set time automatically**.
3. Aktifkan **Set time zone automatically**.
4. Klik **Sync now**.

### 12. Jangan Gunakan Cleanup Tool yang Terlalu Agresif

- Jangan gunakan CCleaner untuk membersihkan registry.
- Jangan gunakan Windows Disk Cleanup untuk membersihkan file update.
- Gunakan Storage Sense dengan hati-hati.

---

## FAQ

### Q: Apakah error 0x80070002 berbahaya?

Tidak berbahaya bagi PC. Tapi mengganggu karena Windows Update atau System Restore gagal.

### Q: Apakah error ini disebabkan oleh virus?

Kemungkinan, tapi jarang. Malware bisa menghapus file sistem atau update. Scan dengan Windows Defender untuk memastikan.

### Q: Mengapa error muncul setelah update Windows?

Update Windows bisa mengubah path atau permission yang menyebabkan file tidak ditemukan. Coba uninstall update terbaru atau restore ke restore point sebelum update.

### Q: Apakah saya perlu menginstal ulang Windows?

Tidak. Sebagian besar kasus dapat diatasi dengan langkah-langkah di panduan ini. Clean install adalah opsi terakhir.

### Q: Berapa biaya perbaikan di service center?

- Software only: Rp 100.000 - Rp 300.000.
- Hardware (SSD replacement): Rp 500.000 - Rp 2.000.000.
- RAM replacement: Rp 300.000 - Rp 1.500.000.

### Q: Apakah reset Windows Update akan menghapus data?

Tidak. Reset Windows Update hanya menghapus folder SoftwareDistribution (cache Windows Update). Data pribadi, file, dan aplikasi tidak terpengaruh.

### Q: Apakah saya bisa memperbaiki ini sendiri?

Ya, jika Anda mengikuti panduan ini dengan teliti. Tapi jika ragu atau masalah kompleks, sebaiknya bawa ke teknisi profesional.

### Q: Berapa lama waktu perbaikan?

- Restart: 5 menit.
- Troubleshooter: 5-15 menit.
- SFC: 15-30 menit.
- DISM: 15-30 menit.
- Reset Windows Update: 10 menit.
- CHKDSK: 1-3 jam.
- System Restore: 15-30 menit.
- Reset This PC: 30-60 menit.

### Q: Apakah error bisa kambuh?

Ya, jika masalah disebabkan oleh bug software atau konflik aplikasi, bisa kambuh. Jika masalah disebabkan oleh hardware, tidak akan kambuh setelah diperbaiki.

### Q: Apakah saya bisa pakai PC tanpa Windows Update?

Bisa, tapi tidak disarankan. Tanpa Windows Update, PC rentan terhadap malware dan virus. Selalu update Windows untuk keamanan.

### Q: Apakah antivirus menyebabkan error ini?

Ya, antivirus yang terlalu agresif bisa menghapus file update dan menyebabkan error 0x80070002. Coba matikan antivirus sementara atau tambahkan pengecualian untuk folder Windows Update.

### Q: Apakah saya bisa menggunakan USB bootable untuk perbaikan?

Ya, USB bootable Windows 11 bisa digunakan untuk:
- Akses Windows Recovery Environment (WinRE).
- Jalankan Startup Repair.
- Jalankan SFC dan DISM dari WinRE.
- Reset This PC.
- Update manual (in-place upgrade).

### Q: Bagaimana cara cek apakah file sistem korup?

Jalankan SFC:
```cmd
sfc /scannow
```

Jika SFC menemukan file korup, jalankan DISM:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth
```

### Q: Apakah saya bisa menghapus folder SoftwareDistribution?

Ya, menghapus folder SoftwareDistribution aman. Windows akan membuat folder baru saat Windows Update berjalan. Tapi hentikan service Windows Update dulu sebelum menghapus.

### Q: Apakah error 0x80070002 spesifik untuk Windows 11?

Tidak. Error ini juga muncul di Windows 10, 8, dan 7. Solusi mirip, tapi ada perbedaan dalam cara masuk ke pengaturan.

### Q: Apakah saya bisa mengabaikan error ini?

Bisa, tapi Windows Update akan terus gagal. PC tidak akan mendapat update keamanan, yang bisa menyebabkan kerentanan.

### Q: Apakah Reset This PC akan menghapus data?

Jika pilih **Keep my files**, data pribadi di folder Users tetap, tapi aplikasi pihak ketiga dihapus. Jika pilih **Remove everything**, semua data dihapus.

### Q: Apakah saya bisa update manual tanpa Windows Update?

Ya, dengan USB bootable Windows 11. Jalankan setup.exe dari USB dan pilih "Keep personal files and apps". Ini akan update Windows ke versi terbaru tanpa menggunakan Windows Update.

### Q: Apakah System Restore bisa memperbaiki error ini?

Ya, jika error disebabkan oleh perubahan sistem (update, install software, dll.). System Restore mengembalikan sistem ke kondisi sebelum perubahan. Tapi jika error disebabkan oleh hardware, System Restore tidak akan membantu.

### Q: Apakah saya perlu mengganti disk?

Jika CHKDSK menemukan banyak bad sector, disk perlu diganti. Jika disk masih baik tapi file sistem korup, tidak perlu ganti disk.

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

### Tanda-Tanda Kerusakan Hardware

1. **CHKDSK menemukan banyak bad sector** — Disk rusak.
2. **MemTest86 menemukan error** — RAM rusak.
3. **SFC dan DISM gagal** — File sistem rusak parah.
4. **Reset This PC gagal** — File sistem rusak parah.
5. **PC sering BSOD** — Hardware mungkin rusak.
6. **PC sering freeze** — Hardware mungkin rusak.
7. **Disk tidak terdeteksi di BIOS** — Disk rusak.
8. **RAM tidak terdeteksi di BIOS** — RAM rusak.

### Yang Perlu Dibawa ke Service Center

- PC/laptop beserta charger.
- Bukti pembelian.
- Keterangan masalah.
- Daftar langkah yang sudah dicoba.
- Password Windows.

### Estimasi Biaya Perbaikan

**Software:**
- Diagnosa dan troubleshooting: Rp 100.000 - Rp 250.000.
- Reset Windows Update: Rp 50.000 - Rp 150.000.
- Clean install Windows: Rp 150.000 - Rp 400.000.

**Hardware:**
- SSD replacement: Rp 500.000 - Rp 2.000.000.
- RAM replacement: Rp 300.000 - Rp 1.500.000.
- Motherboard replacement: Rp 1.500.000 - Rp 5.000.000+.

---

## Kesimpulan

Error 0x80070002 adalah error yang frustrating tapi sebagian besar kasus dapat diatasi dengan langkah-langkah sistematis. Kunci utama adalah:

1. **Mulai dari yang sederhana**: Restart PC, jalankan Troubleshooter.
2. **Perbaiki file sistem**: SFC dan DISM.
3. **Reset komponen Windows Update**: Hapus SoftwareDistribution dan catroot2.
4. **Nonaktifkan antivirus sementara**: Untuk eliminasi penyebab.
5. **Perbaiki registry**: Hapus key yang rusak.
6. **Cek hardware**: RAM dan disk.
7. **System Restore**: Untuk kembali ke kondisi sebelum error.
8. **Reset This PC**: Opsi terakhir untuk masalah software.
9. **Update manual dengan USB bootable**: Alternatif jika Windows Update tetap gagal.

Dengan mengikuti panduan ini, sebagian besar kasus error 0x80070002 dapat diatasi tanpa harus ke service center.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Referensi dan Sumber

1. Microsoft Support — [Windows Update Troubleshooter](https://support.microsoft.com/en-us/topic/windows-update-troubleshooter-9b1f9690-2a5a-4c6c-9a5f-3a8e8e8e8e8e)
2. Microsoft Learn — [System File Checker (SFC)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc)
3. Microsoft Learn — [DISM Command-Line Options](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/deployment-image-servicing-and-management--dism--command-line-options)
4. Microsoft Learn — [CHKDSK Command-Line Options](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk)
5. Microsoft Learn — [Windows Error Codes](https://learn.microsoft.com/en-us/windows/win32/debug/system-error-codes)
6. Microsoft Learn — [Windows Update Log](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-log)
7. Microsoft — [Download Windows 11](https://www.microsoft.com/en-us/software-download/windows11)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows dan troubleshooting. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus error Windows, masalah Windows Update, dan perbaikan hardware.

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

_Panduan ini disusun sebagai referensi umum untuk kasus: **Cara atasi error 0x80070002 di Windows 11 saat update**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._