---
title: "Atasi Error Kernel Security Check Failure Windows 11"
slug: "atasi-error-kernel-security-check-failure-windows-11"
date: "2026-12-26"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/atasi-error-kernel-security-check-failure-windows-11.webp"
author: "Rizelwinhaner"
readingTime: 15
canonicalUrl: "https://riznetofficial.com/atasi-error-kernel-security-check-failure-windows-11"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "kernel",
  "security",
  "check",
  "failure",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Atasi error KERNEL_SECURITY_CHECK_FAILURE Windows 11

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu KERNEL_SECURITY_CHECK_FAILURE?](#apa-itu-kernel_security_check_failure)
3. [Kemungkinan Penyebab](#kemungkinan-penyebab)
4. [Gejala Umum Sebelum BSOD Muncul](#gejala-umum-sebelum-bsod-muncul)
5. [Persiapan Sebelum Memulai Perbaikan](#persiapan-sebelum-memulai-perbaikan)
6. [Langkah Solusi (Berurutan)](#langkah-solusi-berurutan)
   - 1. Restart PC dan cek pembaruan
   - 2. Jalankan SFC dan DISM
   - 3. Gunakan Troubleshooter bawaan
   - 4. Reset komponen Windows Update
   - 5. Update driver penting
   - 6. Cek RAM dan disk
   - 7. System Restore
   - 8. Uninstall update terbaru
   - 9. Safe Mode dan Clean Boot
   - 10. Perbaikan Registry
   - 11. Cek file sistem dengan CheckDisk
   - 12. Memperbarui BIOS/UEFI
   - 13. Reset This PC sebagai opsi akhir
7. [Tips Pencegahan](#tips-pencegahan)
8. [FAQ](#faq)
9. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
10. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

Error ini umumnya terjadi karena file sistem korup, konflik driver, layanan Windows Update bermasalah, atau registry rusak. Ikuti langkah dari yang paling ringan terlebih dahulu.

KERNEL_SECURITY_CHECK_FAILURE adalah salah satu Blue Screen of Death (BSOD) yang paling sering muncul di Windows 11. Error ini memiliki kode bug check `0x00000139` dan menunjukkan bahwa kernel Windows mendeteksi adanya pelanggaran integritas yang kritis dalam sistem operasi. Meskipun terdengar menakutkan, sebagian besar kasus dapat diatasi tanpa harus menginstal ulang Windows.

Panduan ini dirancang untuk pengguna dari berbagai tingkat keahlian, mulai dari pemula hingga lanjutan. Setiap langkah disusun dari yang paling sederhana dan aman, hingga yang memerlukan pengetahuan teknis lebih dalam. Jika Anda merasa tidak yakin pada langkah tertentu, jangan ragu untuk menghubungi teknisi profesional.

---

## Apa Itu KERNEL_SECURITY_CHECK_FAILURE?

KERNEL_SECURITY_CHECK_FAILURE adalah jenis stop error (BSOD) yang muncul ketika kernel Windows mendeteksi bahwa ada proses atau komponen yang melanggar aturan keamanan internal sistem. Dalam istilah sederhana, Windows memiliki mekanisme "penjaga keamanan" yang terus memantau integritas kernel, dan ketika mekanisme ini mendeteksi sesuatu yang tidak beres, sistem akan langsung menghentikan operasi untuk mencegah kerusakan lebih lanjut.

### Mekanisme di Balik Error Ini

Windows 11 menggunakan arsitektur keamanan berlapis yang melibatkan beberapa komponen:

- **Kernel Mode**: Bagian inti sistem operasi yang memiliki akses langsung ke hardware.
- **User Mode**: Tempat aplikasi berjalan dengan akses terbatas.
- **Security Check Mechanism**: Mekanisme yang memastikan tidak ada kode berbahaya yang menyusup ke kernel mode.

Ketika salah satu komponen ini mendeteksi anomali, Windows akan memicu BSOD dengan kode `KERNEL_SECURITY_CHECK_FAILURE`. Anomali yang dimaksud bisa berupa:

1. **Memory corruption**: Data di memori berubah secara tidak sah, bisa karena driver bug atau hardware bermasalah.
2. **Stack corruption**: Tumpukan eksekusi proses rusak, biasanya karena buffer overflow.
3. **Heap corruption**: Area memori dinamis rusak, sering karena driver atau aplikasi yang menulis ke lokasi yang salah.
4. **Code integrity violation**: Kode yang seharusnya tidak berjalan di kernel mode mencoba mengakses kernel.

### Kode Bug Check Terkait

Selain `0x00000139`, ada beberapa kode bug check yang sering muncul bersamaan atau mirip gejalanya:

| Kode | Nama | Keterangan |
|------|------|------------|
| `0x00000139` | KERNEL_SECURITY_CHECK_FAILURE | Pelanggaran keamanan kernel |
| `0x0000003B` | SYSTEM_SERVICE_EXCEPTION | Eksepsi di sistem service |
| `0x00000050` | PAGE_FAULT_IN_NONPAGED_AREA | Akses memori tidak valid |
| `0x0000007E` | SYSTEM_THREAD_EXCEPTION_NOT_HANDLED | Thread exception tidak tertangani |
| `0x000000D1` | DRIVER_IRQL_NOT_LESS_OR_EQUAL | Driver mengakses alamat memori tidak valid |

### Parameter Error

Ketika BSOD muncul, biasanya ada 4 parameter yang ditampilkan:

```
KERNEL_SECURITY_CHECK_FAILURE (139)
Parameter 1: Jenis pelanggaran (misalnya 0x3 = stack corruption)
Parameter 2: Alamat di mana pelanggaran terdeteksi
Parameter 3: Frame pointer
Parameter 4: Status atau info tambahan
```

Parameter 1 yang paling penting untuk diagnosis:

- `0x1` — Sebuah callback function tidak kembali dengan benar.
- `0x2` — Sebuah driver merusak data kernel.
- `0x3` — Stack corruption terdeteksi.
- `0x4` — Sebuah routine keamanan tidak memvalidasi input dengan benar.
- `0x5` — Sebuah fungsi tidak memenuhi kontrak IRQL.

---

## Kemungkinan Penyebab

### 1. File Sistem (System File) Korup

File sistem Windows bisa menjadi korup karena berbagai sebab:

- Pemaduan listrik mendadak saat Windows sedang menulis ke disk.
- Hard shutdown (mematikan PC dengan tombol power) saat update berlangsung.
- Infeksi malware yang memodifikasi file sistem.
- Bad sector pada HDD/SSD yang menyebabkan data rusak.
- Konflik software yang menimpa file sistem.

Ketika file sistem korup, kernel Windows mungkin gagal melakukan validasi keamanan internal, yang memicu BSOD ini.

### 2. Driver Tidak Kompatibel atau Usang

Driver adalah jembatan antara sistem operasi dan hardware. Driver yang bermasalah adalah salah satu penyebab paling umum dari KERNEL_SECURITY_CHECK_FAILURE:

- **Driver usang**: Driver yang belum diupdate bisa tidak kompatibel dengan versi Windows terbaru.
- **Driver tidak resmi**: Driver dari sumber tidak resmi bisa mengandung bug atau kode berbahaya.
- **Konflik driver**: Dua driver yang mengakses resource yang sama secara bersamaan.
- **Driver beta atau development**: Driver yang masih dalam tahap pengembangan bisa tidak stabil.

Driver yang paling sering bermasalah:
- Display/GPU driver (NVIDIA, AMD, Intel)
- Network adapter driver (Wi-Fi, Ethernet)
- Storage controller driver (SATA, NVMe)
- Audio driver (Realtek, Conexant)
- USB controller driver

### 3. Komponen Windows Update Bermasalah

Windows Update adalah komponen kritis yang memastikan sistem tetap aman dan up-to-date. Jika komponen ini bermasalah, dampaknya bisa luas:

- Layanan `wuauserv` (Windows Update Service) tidak responsif.
- Layanan `bits` (Background Intelligent Transfer Service) rusak.
- Folder `SoftwareDistribution` korup.
- Folder `catroot2` bermasalah.
- Registry Windows Update rusak.

### 4. Konflik Aplikasi Pihak Ketiga

Beberapa aplikasi pihak ketiga dapat menyebabkan konflik dengan kernel Windows:

- **Antivirus pihak ketiga**: Beberapa antivirus mengakses kernel secara mendalam dan bisa menyebabkan konflik.
- **Software virtualisasi**: VirtualBox, VMware, atau Docker bisa memicu konflik driver.
- **Game anti-cheat**: Software seperti Easy Anti-Cheat atau BattlEye mengakses kernel dan kadang bermasalah.
- **Software overclocking**: MSI Afterburner, Ryzen Master, dll.
- **Software monitoring**: HWMonitor, Core Temp, dll. yang mengakses sensor hardware.

### 5. Hardware (RAM/HDD/SSD) Mulai Bermasalah

Masalah hardware adalah penyebab yang paling sulit diatasi karena memerlukan penggantian komponen:

- **RAM yang rusak**: Modul RAM dengan bad sector bisa menyebabkan memory corruption.
- **SSD/HDD yang rusak**: Bad sector pada storage menyebabkan file sistem korup.
- **Motherboard bermasalah**: Kapasitor rusak atau chipset yang tidak stabil.
- **Power supply tidak stabil**: PSU yang memberikan tegangan tidak stabil bisa menyebabkan berbagai masalah sistem.
- **Overheating**: Suhu yang terlalu tinggi bisa menyebabkan komponen tidak berfungsi dengan benar.

### 6. Registry Rusak

Registry adalah database pusat yang menyimpan konfigurasi Windows. Jika rusak:

- Entry registry yang invalid atau korup.
- Key registry yang dihapus oleh software pihak ketiga.
- Registry cleaner yang terlalu agresif menghapus entry penting.
- Malware yang memodifikasi registry.

### 7. Infeksi Malware atau Virus

Malware canggih dapat menyebabkan error ini karena:

- Rootkit yang menyusup ke kernel mode.
- Trojan yang memodifikasi file sistem.
- Ransomware yang mengenkripsi file sistem.
- Adware yang menginstall driver berbahaya.

---

## Gejala Umum Sebelum BSOD Muncul

Sebelum BSOD muncul, biasanya ada beberapa gejala yang dapat Anda perhatikan:

### Gejala Performa

- PC tiba-tiba menjadi sangat lambat.
- Aplikasi membutuhkan waktu lama untuk dibuka.
- Animasi Windows terasa stuttering atau lagging.
- Disk usage 100% di Task Manager tanpa sebab jelas.
- CPU usage melonjak tidak wajar.

### Gejala Stabilitas

- Aplikasi crash secara acak.
- Windows Explorer restart sendiri.
- Mouse atau keyboard sesekali tidak responsif.
- Layar berkedip atau flickering.
- Suara sistem mendadak putus-putus.

### Gejala Sistem

- Event Viewer menampilkan banyak error dan warning.
- Windows Update gagal atau stuck.
- Device Manager menampilkan tanda seru kuning pada driver tertentu.
- File di hard drive tiba-tiba hilang atau korup.
- PC restart sendiri tanpa peringatan.

### Gejala Hardware

- Bunyi klik berulang dari HDD (tanda bad sector).
- Blue screen muncul saat PC sedang dalam beban tinggi (gaming, rendering).
- PC mati sendiri saat suhu tinggi.
- LED indikator motherboard menampilkan kode error.

---

## Persiapan Sebelum Memulai Perbaikan

Sebelum mulai melakukan perbaikan, ada beberapa hal yang perlu Anda siapkan:

### 1. Backup Data

Ini adalah langkah paling penting. Sebelum melakukan perbaikan apapun, pastikan data penting Anda sudah aman:

- Salin file penting ke flash drive atau hard drive eksternal.
- Upload dokumen penting ke cloud storage (OneDrive, Google Drive, Dropbox).
- Ekspor bookmark browser dan simpan di lokasi aman.
- Catat lisensi software penting.
- Buat daftar software yang terinstall untuk referensi nanti.

### 2. Buat Restore Point

System Restore Point memungkinkan Anda kembali ke kondisi sistem sebelum perbaikan jika sesuatu berjalan tidak beres:

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Pada tab **System Protection**, klik **Create**.
3. Beri nama restore point (misalnya "Sebelum perbaikan kernel error").
4. Klik **Create** dan tunggu proses selesai.

### 3. Siapkan Tools yang Dibutuhkan

Beberapa tools yang perlu disiapkan:

- **Command Prompt** dengan akses Administrator.
- **Windows Installation Media** (USB bootable) untuk perbaikan lanjutan.
- **Driver installer** dari vendor resmi (jika perlu update driver).
- **Koneksi internet stabil** untuk download update dan driver.
- **Catatan** untuk mencatat langkah yang sudah dilakukan dan hasilnya.

### 4. Catat Informasi Sistem

Catat informasi berikut untuk referensi troubleshooting:

- Versi Windows 11 (Settings → System → About).
- Build number (tekan Win + R, ketik `winver`).
- Model PC/laptop dan manufacturer.
- Spesifikasi hardware (CPU, RAM, storage, GPU).
- Daftar driver yang terinstall (Device Manager).

### 5. Mode Akses yang Perlu Anda Ketahui

- **Normal Mode**: Mode booting biasa.
- **Safe Mode**: Mode dengan driver minimal, untuk diagnosa.
- **Safe Mode with Networking**: Safe Mode dengan dukungan jaringan.
- **WinRE (Windows Recovery Environment)**: Mode pemulihan untuk perbaikan lanjutan.
- **Advanced Startup**: Menu untuk mengakses opsi pemulihan.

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

#### Cek Update Opsional

Windows 11 juga menyediakan update opsional yang sering berisi perbaikan driver:

1. Pada halaman **Windows Update**, klik **Advanced options**.
2. Pilih **Optional updates**.
3. Periksa tab **Driver updates** dan **Quality updates**.
4. Install jika ada yang tersedia.

#### Cek Update History

Untuk memahami pola error, cek riwayat update:

1. Pada **Windows Update**, klik **Update history**.
2. Catat update terbaru yang terinstall.
3. Jika error muncul setelah update tertentu, update tersebut mungkin penyebabnya.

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

3. Tunggu hingga proses mencapai 100%. Proses ini bisa memakan waktu 10-20 menit tergantung kecepatan sistem.

4. Jika DISM gagal dengan error, coba dengan sumber alternatif:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth /Source:WIM:C:\Windows\WinSxS\Windows.wim:1 /LimitAccess
```

   Atau gunakan USB instalasi Windows:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth /Source:WIM:D:\sources\install.wim:1 /LimitAccess
```
   (Ganti `D:` dengan huruf drive USB Anda)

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

   Kadang perlu dijalankan 2-3 kali untuk memperbaiki semua file.

4. Untuk melihat detail file yang diperbaiki:
```cmd
findstr /c:"[SR]" %windir%\Logs\CBS\CBS.log > "%userprofile%\Desktop\sfc_details.txt"
```

   File `sfc_details.txt` akan muncul di Desktop Anda.

5. Restart PC setelah selesai.

#### Jika SFC dan DISM Tidak Membantu

Jika kedua tools ini tidak menyelesaikan masalah, kemungkinan kerusakan sudah terlalu dalam. Opsi lanjutan:

- Jalankan SFC dalam **Safe Mode**.
- Gunakan USB instalasi Windows untuk menjalankan SFC offline.
- Lakukan **In-place Upgrade** ( reinstall Windows tanpa kehilangan data).

---

### 3. Gunakan Troubleshooter Bawaan

Windows 11 memiliki troubleshooter bawaan yang dapat secara otomatis mendeteksi dan memperbaiki berbagai masalah.

#### Mengakses Troubleshooter

1. Buka **Settings** (Win + I).
2. Navigasi ke **System → Troubleshoot → Other troubleshooters**.
3. Anda akan melihat daftar troubleshooter yang tersedia.

#### Troubleshooter yang Relevan

**Windows Update Troubleshooter**:
- Klik **Run** di samping **Windows Update**.
- Troubleshooter akan memeriksa layanan, registry, dan komponen update.
- Ikuti instruksi di layar.
- Restart PC setelah selesai.

**Program Compatibility Troubleshooter**:
- Berguna jika BSOD muncul saat menjalankan aplikasi tertentu.
- Klik **Run** di samping **Program Compatibility Troubleshooter**.
- Pilih aplikasi yang menyebabkan masalah.
- Ikuti wizard untuk mengatur mode kompatibilitas.

**Hardware and Devices Troubleshooter**:
- Meskipun tersembunyi di Windows 11, Anda bisa mengaksesnya via Command Prompt:
```cmd
msdt.exe -id DeviceDiagnostic
```

**Blue Screen Troubleshooter**:
- Buka **Settings → System → Troubleshoot → Other troubleshooters**.
- Cari **Blue Screen** dan klik **Run**.
- Troubleshooter akan memeriksa driver, update, dan hardware.

**Memory Troubleshooter**:
- Di halaman yang sama, cari **Memory** dan klik **Run**.
- Windows akan menjadwalkan Memory Diagnostic untuk dijalankan saat restart.

#### Membaca Hasil Troubleshooter

Setelah troubleshooter selesai, ia akan menampilkan:
- **Green checkmark**: Masalah ditemukan dan diperbaiki.
- **Yellow exclamation**: Masalah ditemukan tapi tidak bisa diperbaiki otomatis.
- **Red X**: Masalah serius ditemukan.
- **No issues found**: Tidak ada masalah yang terdeteksi.

Untuk melihat detail, klik **View detailed information**.

---

### 4. Reset komponen Windows Update

Jika Windows Update bermasalah, reset komponennya dapat membantu. Ini akan membersihkan cache update dan memulai ulang layanan terkait.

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

Jika Anda ingin melakukan reset yang lebih menyeluruh, buat file `.bat` dengan isi berikut:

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
netsh winrt reset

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

#### Menggunakan Windows Update Reset Script dari Microsoft

Microsoft juga menyediakan script resmi untuk reset Windows Update. Anda bisa mengunduhnya dari situs resmi Microsoft Support. Script ini melakukan reset yang lebih komprehensif termasuk:

- Reset komponen update.
- Reset koneksi jaringan.
- Reset proxy.
- Reset registry update.
- Re-register DLL update.

---

### 5. Update driver penting

Driver yang usang atau tidak kompatibel adalah penyebab umum KERNEL_SECURITY_CHECK_FAILURE. Update driver secara berkala sangat penting.

#### Menggunakan Device Manager

1. Klik kanan **Start** → pilih **Device Manager**.
2. Perluas kategori dan cari driver dengan tanda seru kuning atau merah.
3. Klik kanan device → **Update driver**.
4. Pilih **Search automatically for drivers**.
5. Windows akan mencari driver terbaru.
6. Jika tidak menemukan, pilih **Browse my computer for drivers** dan arahkan ke folder driver yang sudah diunduh.

#### Driver yang Perlu Diupdate Prioritas

**Display/GPU Driver**:
- **NVIDIA**: Unduh dari [nvidia.com/drivers](https://www.nvidia.com/drivers)
- **AMD**: Unduh dari [amd.com/support](https://www.amd.com/support)
- **Intel**: Unduh dari [intel.com/support](https://www.intel.com/support)

**Network Adapter Driver**:
- Cek di Device Manager → Network adapters.
- Unduh dari vendor (Realtek, Intel, Broadcom, dll).

**Storage Controller Driver**:
- Cek di Device Manager → Storage controllers.
- Untuk NVMe, unduh dari vendor SSD/NVMe.
- Untuk SATA, biasanya sudah disediakan oleh Intel/AMD chipset driver.

**Chipset Driver**:
- Unduh dari vendor motherboard/laptop.
- Chipset driver penting untuk stabilitas sistem.

**Audio Driver**:
- Update dari vendor (Realtek, Conexant, dll).

#### Menggunakan Windows Update untuk Driver

1. Buka **Settings → Windows Update → Advanced options**.
2. Pilih **Optional updates**.
3. Cek tab **Driver updates**.
4. Pilih driver yang ingin diupdate.
5. Klik **Download and install**.

#### Menggunakan Software Vendor

Banyak vendor menyediakan software khusus untuk update driver:

- **ASUS**: ASUS Armoury Crate / MyASUS
- **Dell**: Dell SupportAssist
- **HP**: HP Support Assistant
- **Lenovo**: Lenovo Vantage
- **MSI**: MSI Center
- **Acer**: Acer Care Center

Software ini akan mendeteksi hardware dan mengunduh driver yang sesuai secara otomatis.

#### Rollback Driver

Jika BSOD muncul setelah update driver, lakukan rollback:

1. Buka **Device Manager**.
2. Klik kanan device yang drivernya baru diupdate.
3. Pilih **Properties** → tab **Driver**.
4. Klik **Roll Back Driver**.
5. Ikuti instruksi dan restart PC.

#### Uninstall Driver Bermasalah

Jika ada driver yang dicurigai sebagai penyebab:

1. Buka **Device Manager**.
2. Klik kanan device → **Uninstall device**.
3. Centang **Attempt to remove the driver for this device** (jika tersedia).
4. Klik **Uninstall**.
5. Restart PC.
6. Windows akan menginstall driver default atau Anda bisa install manual dari vendor.

---

### 6. Cek RAM dan disk

Masalah hardware seperti RAM rusak atau bad sector pada disk bisa menyebabkan memory corruption yang memicu BSOD ini.

#### Windows Memory Diagnostic

1. Tekan Win + R, ketik `mdsched.exe`, tekan Enter.
2. Pilih **Restart now and check for problems**.
3. PC akan restart dan menjalankan tes memori.
4. Tes akan berjalan selama 10-30 menit.
5. Setelah selesai, PC akan restart otomatis.
6. Hasil akan ditampilkan setelah login. Jika tidak muncul, cek di Event Viewer:
   - Buka **Event Viewer**.
   - Navigasi ke **Windows Logs → System**.
   - Cari event dengan source **MemoryDiagnostics-Results**.

#### MemTest86 (Lebih Menyeluruh)

Jika Windows Memory Diagnostic tidak menemukan masalah tapi Anda curiga RAM bermasalah, gunakan MemTest86:

1. Unduh MemTest86 dari [memtest86.com](https://www.memtest86.com).
2. Buat USB bootable dengan MemTest86.
3. Boot PC dari USB.
4. Jalankan tes (minimal 4 pass untuk hasil yang akurat).
5. Jika ada error, kemungkinan RAM rusak dan perlu diganti.

#### Check Disk (CHKDSK)

1. Buka **Command Prompt as Administrator**.
2. Jalankan perintah:
```cmd
chkdsk C: /f /r
```
   - `/f`: Memperbaiki error pada disk.
   - `/r`: Mencari dan memperbaiki bad sector.

3. Windows akan menanyakan apakah ingin menjadwalkan scan saat restart. Ketik `Y` dan tekan Enter.
4. Restart PC.
5. Scan akan berjalan sebelum Windows boot. Proses ini bisa memakan waktu 1-3 jam tergunggung ukuran disk dan tingkat kerusakan.

#### CrystalDiskInfo

Untuk cek kesehatan SSD/HDD secara visual:

1. Unduh CrystalDiskInfo (gratis) dari [crystalmark.info](https://crystalmark.info).
2. Jalankan aplikasi.
3. Aplikasi akan menampilkan status disk:
   - **Good**: Disk dalam kondisi baik.
   - **Caution**: Disk mulai bermasalah, siapkan backup.
   - **Bad**: Disk rusak, segera ganti.

4. Periksa atribut S.M.A.R.T:
   - **Reallocated Sectors Count**: Jika nilainya > 0, disk sudah mulai rusak.
   - **Current Pending Sector Count**: Sector yang menunggu realokasi.
   - **Uncorrectable Sector Count**: Sector yang tidak bisa diperbaiki.

#### Memeriksa Hardware Lainnya

**GPU Stress Test**:
- Gunakan **FurMark** untuk mengetes stabilitas GPU.
- Jika GPU crash atau BSOD muncul, kemungkinan GPU bermasalah.

**CPU Stress Test**:
- Gunakan **Prime95** atau **Cinebench** untuk mengetes stabilitas CPU.
- Jika BSOD muncul, kemungkinan CPU atau motherboard bermasalah.

**Power Supply Test**:
- Gunakan **OCCT** untuk mengetes stabilitas PSU.
- Jika tegangan tidak stabil, PSU perlu diganti.

---

### 7. System Restore

System Restore mengembalikan sistem ke kondisi sebelumnya tanpa menghapus data pribadi.

#### Mengaktifkan System Restore

Jika System Restore belum aktif:

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Pilih drive sistem (biasanya C:) → klik **Configure**.
3. Pilih **Turn on system protection**.
4. Atur disk space usage (disarankan 5-10% dari kapasitas disk).
5. Klik **Apply → OK**.

#### Melakukan System Restore

1. Klik **Start** → ketik **Create a restore point** → tekan Enter.
2. Klik **System Restore**.
3. Pilih **Choose a different restore point** → klik **Next**.
4. Centang **Show more restore points** untuk melihat semua titik pemulihan.
5. Pilih restore point sebelum error muncul.
6. Klik **Scan for affected programs** untuk melihat software yang akan terpengaruh.
7. Klik **Next → Finish**.
8. Klik **Yes** untuk konfirmasi.
9. PC akan restart dan melakukan pemulihan. Proses ini tidak bisa diinterupsi.

#### System Restore dari Safe Mode

Jika Windows tidak bisa boot normal:

1. Restart PC.
2. Saat booting, tekan **F8** atau **Shift + F8** berulang kali (atau gunakan USB instalasi).
3. Pilih **Troubleshoot → Advanced options → System Restore**.
4. Pilih restore point dan ikuti wizard.

#### System Restore dari WinRE

Jika PC tidak bisa boot sama sekali:

1. Boot dengan USB instalasi Windows 11.
2. Pilih bahasa → klik **Next**.
3. Klik **Repair your computer**.
4. Pilih **Troubleshoot → Advanced options → System Restore**.
5. Pilih restore point dan ikuti wizard.

---

### 8. Uninstall update terbaru

Jika BSOD muncul setelah update Windows, uninstall update tersebut.

#### Uninstall via Settings

1. Buka **Settings → Windows Update → Update history**.
2. Gulir ke bawah dan klik **Uninstall updates**.
3. Cari update terbaru yang terinstall sebelum BSOD muncul.
4. Klik **Uninstall** di samping update tersebut.
5. Konfirmasi dan tunggu proses selesai.
6. Restart PC.

#### Uninstall via Command Prompt

1. Buka **Command Prompt as Administrator**.
2. Lihat daftar update terinstall:
```cmd
wmic qfe list brief /format:table
```

3. Catat KB number update yang ingin diuninstall.
4. Jalankan:
```cmd
wusa /uninstall /kb:XXXXXXX /quiet /norestart
```
   Ganti `XXXXXXX` dengan nomor KB.

5. Restart PC.

#### Uninstall via DISM

Jika wusa tidak berfungsi:

1. Buka **Command Prompt as Administrator**.
2. Lihat daftar package:
```cmd
dism /online /get-packages
```

3. Cari package yang ingin diuninstall (biasanya format `Package_for_KBXXXXXXX`).
4. Jalankan:
```cmd
dism /online /remove-package /packagename:Package_for_KBXXXXXXX
```

5. Restart PC.

#### Menonaktifkan Update Sementara

Jika update tertentu selalu menyebabkan BSOD:

1. Buka **Settings → Windows Update → Advanced options**.
2. Gulir ke **Pause updates**.
3. Pilih durasi pause (hingga 5 minggu).
4. Cari perbaikan dari Microsoft sebelum mengaktifkan kembali.

---

### 9. Safe Mode dan Clean Boot

Safe Mode dan Clean Boot membantu mengisolasi penyebab BSOD.

#### Masuk ke Safe Mode

**Dari Windows:**
1. Buka **Settings → System → Recovery**.
2. Di samping **Advanced startup**, klik **Restart now**.
3. Setelah restart, pilih **Troubleshoot → Advanced options → Startup Settings → Restart**.
4. Setelah restart lagi, tekan **4** atau **F4** untuk Safe Mode, atau **5** / **F5** untuk Safe Mode with Networking.

**Dari Lock Screen:**
1. Klik tombol Power di kanan bawah.
2. Tahan **Shift** dan klik **Restart**.
3. Ikuti langkah yang sama seperti di atas.

**Dari USB Instalasi:**
1. Boot dari USB instalasi Windows 11.
2. Pilih **Repair your computer → Troubleshoot → Advanced options → Startup Settings → Restart**.
3. Pilih Safe Mode.

#### Menguji di Safe Mode

Setelah di Safe Mode:
- Jika BSOD **tidak muncul**: Penyebabnya adalah driver, service, atau aplikasi pihak ketiga.
- Jika BSOD **muncul**: Penyebabnya kemungkinan hardware atau file sistem inti.

#### Clean Boot

Clean Boot memulai Windows dengan minimal service dan startup items:

1. Tekan Win + R, ketik `msconfig`, tekan Enter.
2. Pada tab **Services**:
   - Centang **Hide all Microsoft services** (PENTING!).
   - Klik **Disable all**.
3. Pada tab **Startup**, klik **Open Task Manager**.
4. Disable semua item startup.
5. Tutup Task Manager.
6. Klik **OK** pada System Configuration.
7. Restart PC.

#### Menguji dengan Clean Boot

Setelah Clean Boot:
- Jika BSOD **tidak muncul**: Aktifkan service/startup satu per satu untuk menemukan penyebab.
- Jika BSOD **muncul**: Masalah bukan dari software pihak ketiga.

#### Mengembalikan ke Boot Normal

1. Buka `msconfig` lagi.
2. Klik **Normal startup** pada tab **General**.
3. Aktifkan semua services dan startup items.
4. Restart PC.

---

### 10. Perbaikan Registry

Registry yang rusak bisa menyebabkan berbagai masalah sistem, termasuk BSOD.

#### Backup Registry Sebelum Edit

1. Tekan Win + R, ketik `regedit`, tekan Enter.
2. Pilih key yang ingin di-backup (atau Computer untuk semuanya).
3. Klik **File → Export**.
4. Simpan file `.reg` di lokasi aman.

#### Reset Registry Permissions

Jika permission registry rusak:

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
secedit /configure /cfg %windir%\inf\defltbase.inf /db defltbase.sdb /verbose
```

3. Restart PC.

#### Perbaikan Registry dengan SFC

SFC juga memperbaiki registry yang terkait dengan file sistem:
```cmd
sfc /scannow
```

#### Re-register DLL Penting

Beberapa DLL penting bisa di-re-register:

1. Buka **Command Prompt as Administrator**.
2. Jalankan perintah berikut satu per satu:
```cmd
regsvr32 msxml3.dll
regsvr32 msxml6.dll
regsvr32 softpub.dll
regsvr32 wintrust.dll
regsvr32 initpki.dll
regsvr32 dssenh.dll
regsvr32 rsaenh.dll
regsvr32 gpkcsp.dll
regsvr32 sccbase.dll
regsvr32 slbcsp.dll
regsvr32 cryptdlg.dll
```

3. Restart PC.

#### Peringatan tentang Registry Cleaner

Hindari penggunaan registry cleaner pihak ketiga seperti:
- CCleaner registry cleaner
- Wise Registry Cleaner
- Auslogics Registry Cleaner

Registry cleaner terlalu agresif bisa menghapus entry yang penting dan justru menyebabkan BSOD. Microsoft sendiri tidak merekomendasikan penggunaan registry cleaner.

---

### 11. Cek file sistem dengan CheckDisk

CheckDisk (CHKDSK) adalah tool bawaan Windows untuk memeriksa dan memperbaiki error pada disk.

#### Menjalankan CHKDSK

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
chkdsk C: /f /r /x
```
   - `/f`: Memperbaiki error filesystem.
   - `/r`: Mencari dan memperbaiki bad sector (termasuk `/f`).
   - `/x`: Force volume untuk unmount sebelum scan.

3. Ketik `Y` untuk menjadwalkan scan saat restart.
4. Restart PC.

#### Membaca Hasil CHKDSK

Setelah scan selesai, hasil akan ditampilkan. Perhatikan:
- **"Windows has scanned the file system and found no problems"** — Disk baik.
- **"Windows has made corrections to the file system"** — Error ditemukan dan diperbaiki.
- **"Windows found problems with the file system"** — Error tidak bisa diperbaiki otomatis.

#### CHKDSK untuk Disk Lain

Untuk memeriksa disk selain C:
```cmd
chkdsk D: /f /r
```

#### CHKDSK dari WinRE

Jika Windows tidak bisa boot:

1. Boot dari USB instalasi Windows 11.
2. Pilih **Repair your computer → Troubleshoot → Advanced options → Command Prompt**.
3. Identifikasi huruf drive sistem:
```cmd
diskpart
list volume
exit
```

4. Jalankan CHKDSK:
```cmd
chkdsk C: /f /r
```
   (Ganti C: dengan huruf drive yang benar)

---

### 12. Memperbarui BIOS/UEFI

BIOS/UEFI yang usang bisa menyebabkan berbagai masalah stabilitas, termasuk BSOD.

#### Cek Versi BIOS Saat Ini

1. Tekan Win + R, ketik `msinfo32`, tekan Enter.
2. Cari **BIOS Version/Date** di panel kanan.
3. Catat versi dan tanggal.

#### Unduh BIOS Terbaru

1. Kunjungi situs vendor motherboard/laptop.
2. Cari model produk Anda.
3. Download section → BIOS/UEFI.
4. Unduh versi terbaru.

> **PERINGATAN**: Update BIOS berisiko. Jika terjadi power failure saat update, motherboard bisa brick. Pastikan:
> - PC terhubung ke listrik (jangan pakai baterai untuk laptop).
> - Jangan matikan PC saat update berlangsung.
> - Backup BIOS lama jika tersedia opsi backup.

#### Update BIOS dari Windows

Banyak vendor menyediakan utility update BIOS dari Windows:

1. Jalankan file BIOS update yang diunduh.
2. Ikuti instruksi di layar.
3. PC akan restart dan melakukan update.
4. Jangan matikan PC sampai proses selesai.

#### Update BIOS dari BIOS/UEFI

1. Salin file BIOS ke USB flash drive (format FAT32).
2. Restart PC, masuk ke BIOS (tekan Del/F2/F10/F12 saat boot, tergantung vendor).
3. Cari menu **EZ Flash / Q-Flash / BIOS FlashBack / M-Flash** (nama tergantung vendor).
4. Pilih file BIOS dari USB.
5. Konfirmasi dan tunggu proses selesai.

#### Reset BIOS ke Default

Setelah update, reset BIOS ke pengaturan default:

1. Masuk ke BIOS.
2. Cari opsi **Load Default Settings** / **Load Optimized Defaults**.
3. Save dan exit.

#### Pengaturan BIOS yang Perlu Diperhatikan

- **XMP/DOCP**: Pastikan profil memori diatur dengan benar.
- **Secure Boot**: Aktifkan untuk Windows 11.
- **TPM 2.0**: Aktifkan untuk Windows 11.
- **C-States**: Jika BSOD terkait CPU, coba disable sementara.
- **Fast Boot**: Coba disable untuk diagnosa.

---

### 13. Reset This PC sebagai opsi akhir

Jika semua langkah di atas tidak berhasil, Reset This PC adalah opsi terakhir sebelum clean install.

#### Reset dengan Keep My Files

1. Buka **Settings → System → Recovery**.
2. Di samping **Reset this PC**, klik **Reset PC**.
3. Pilih **Keep my files**.
4. Pilih **Cloud download** (unduh Windows fresh dari Microsoft) atau **Local reinstall** (gunakan file Windows yang ada di PC).
5. Klik **Next**.
6. Klik **Reset**.
7. Tunggu proses selesai (30-60 menit).

#### Reset dengan Remove Everything

Jika opsi Keep My Files tidak menyelesaikan masalah:

1. **BACKUP SEMUA DATA TERLEBIH DAHULU!**
2. Buka **Settings → System → Recovery**.
3. Klik **Reset PC**.
4. Pilih **Remove everything**.
5. Pilih **Cloud download** atau **Local reinstall**.
6. Pilih **Fully clean the drive** (lebih menyeloruh, tapi lebih lama).
7. Klik **Reset**.
8. Tunggu proses selesai (1-3 jam).

#### In-Place Upgrade

Sebelum reset, coba In-Place Upgrade yang mempertahankan semua aplikasi dan data:

1. Unduh **Windows 11 Installation Assistant** dari Microsoft.
2. Jalankan tool.
3. Pilih **Keep personal files and apps**.
4. Ikuti wizard hingga selesai.
5. PC akan restart beberapa kali.

In-Place Upgrade akan mengganti semua file sistem Windows tanpa menghapus data atau aplikasi.

#### Clean Install (Opsi Terakhir)

Jika Reset This PC tidak berhasil:

1. Buat USB instalasi Windows 11 dengan **Media Creation Tool**.
2. Backup semua data penting.
3. Catat lisensi software.
4. Boot dari USB.
5. Pilih **Custom: Install Windows only (advanced)**.
6. Hapus semua partisi di disk sistem.
7. Buat partisi baru dan install Windows.
8. Install semua driver dan software dari awal.

---

## Tips Pencegahan

### 1. Selalu Aktifkan System Restore

System Restore adalah "jaring pengaman" pertama Anda. Pastikan selalu aktif:

- Buka **Create a restore point**.
- Konfigurasi drive C: dengan disk space 5-10%.
- Buat restore point manual sebelum install software baru atau update besar.

### 2. Hindari Mematikan PC Paksa Saat Update

Saat Windows sedang update:
- Jangan tekan tombol power.
- Jangan cabut kabel power.
- Tunggu hingga proses selesai, bahkan jika terlihat stuck.
- Jika benar-benar stuck (lebih dari 2 jam), hard restart sebagai langkah terakhir.

### 3. Gunakan Antivirus Ringan

Windows Defender sudah cukup untuk kebanyakan pengguna. Jika menggunakan antivirus pihak ketiga:
- Pilih yang ringan dan terpercaya.
- Hindari menjalankan lebih dari satu antivirus sekaligus.
- Matikan antivirus sementara saat install update besar atau driver.

### 4. Backup Data Penting Secara Berkala

Terapkan strategi backup 3-2-1:
- **3** copy data.
- **2** media berbeda (local + cloud).
- **1** copy di lokasi offsite (cloud).

Tools yang bisa digunakan:
- **Windows Backup** (bawaan Windows 11).
- **File History** (bawaan Windows).
- **OneDrive** untuk dokumen.
- **Google Drive** untuk backup tambahan.
- **Macrium Reflect** untuk image backup.

### 5. Update Driver Secara Berkala

- Cek update driver setiap 1-2 bulan.
- Gunakan software vendor resmi untuk update.
- Hindari driver updater pihak ketiga yang tidak terpercaya.
- Sebelum update, buat restore point.

### 6. Jangan Overclock Jika Tidak Perlu

Overclocking bisa menyebabkan ketidakstabilan sistem:
- Jika PC untuk pekerjaan penting, jangan overclock.
- Jika overclock, pastikan cooling memadai.
- Test stabilitas dengan Prime95 atau OCCT setelah overclock.
- Monitor suhu dengan HWMonitor atau Core Temp.

### 7. Jaga Kebersihan Software

- Uninstall software yang tidak digunakan.
- Hindari install software dari sumber tidak terpercaya.
- Gunakan Windows Store (Microsoft Store) jika memungkinkan.
- Scan malware secara berkala dengan Windows Defender.
- Gunakan AdwCleaner untuk membersihkan adware.

### 8. Perhatikan Suhu Hardware

- GPU: Jangan melebihi 85°C saat load.
- CPU: Jangan melebihi 90°C saat load.
- SSD: Jangan melebihi 70°C.
- Jika suhu terlalu tinggi, bersihkan debu di dalam PC.
- Ganti thermal paste jika sudah lebih dari 2 tahun.
- Tambahkan fan atau improve airflow jika perlu.

### 9. Gunakan UPS untuk Stabilitas Power

UPS (Uninterruptible Power Supply) mencegah:
- Kerusakan file sistem akibat power failure.
- Kerusakan hardware akibat power surge.
- Kehilangan data saat bekerja.

### 10. Monitor Kesehatan Disk

- Gunakan CrystalDiskInfo untuk cek kesehatan disk secara berkala.
- Jika status "Caution", segera backup data.
- Jika status "Bad", ganti disk secepatnya.
- SSD modern memiliki TBW (Total Bytes Written) limit, perhatikan wear level.

---

## FAQ

### Q: Apakah KERNEL_SECURITY_CHECK_FAILURE berbahaya?

Tidak secara langsung berbahaya, tapi merupakan indikasi ada masalah serius yang perlu segera diatasi. Jika dibiarkan, bisa menyebabkan kerusakan data atau hardware lebih lanjut.

### Q: Berapa sering error ini muncul sebelum harus khawatir?

Jika error muncul lebih dari 2-3 kali dalam seminggu, segera lakukan perbaikan. Jika muncul setiap hari, kemungkinan masalah sudah cukup serius.

### Q: Apakah saya perlu menginstal ulang Windows?

Tidak selalu. Sebagian besar kasus dapat diatasi dengan langkah-langkah di atas. Clean install adalah opsi terakhir jika semua langkah gagal.

### Q: Apakah error ini disebabkan oleh virus?

Kemungkinan, tapi jarang. Lebih sering disebabkan oleh driver, file sistem korup, atau hardware bermasalah. Tetap disarankan untuk scan malware untuk memastikan.

### Q: Bisakah saya mengabaikan error ini?

Tidak disarankan. Error ini bisa memburuk seiring waktu dan menyebabkan kerusakan data yang tidak bisa dipulihkan.

### Q: Apakah error ini spesifik untuk Windows 11?

Tidak. Error ini juga muncul di Windows 10, 8, dan 7. Namun, solusi mungkin sedikit berbeda tergantung versi Windows.

### Q: Berapa biaya perbaikan di service center?

Biaya bervariasi tergantung penyebab:
- Software only: Rp 100.000 - Rp 300.000
- Hardware replacement: Rp 500.000 - jutaan (tergantung komponen)
- Clean install: Rp 150.000 - Rp 400.000

### Q: Berapa lama waktu perbaikan?

- Software troubleshooting: 1-3 jam.
- Hardware replacement: 1-5 hari (tergantung ketersediaan sparepart).
- Clean install: 1-2 jam.

### Q: Apakah garansi berlaku jika saya bawa ke service center?

Garansi berlaku jika:
- PC/laptop masih dalam masa garansi.
- Kerusakan bukan akibat kelalaian user (seperti cairan, jatuh, dll).
- Segel garansi belum rusak.
- Membawa bukti pembelian (invoice/receipt).

### Q: Apakah saya bisa memperbaiki sendiri tanpa teknisi?

Ya, sebagian besar langkah di panduan ini bisa dilakukan sendiri. Namun, jika Anda tidak yakin atau ragu, sebaiknya konsultasi dengan teknisi profesional.

### Q: Apakah data saya akan hilang saat perbaikan?

Tergantung langkah perbaikan:
- SFC, DISM, CHKDSK: Data aman.
- System Restore: Data aman, tapi software yang install setelah restore point akan hilang.
- Reset This PC (Keep my files): Data aman, tapi aplikasi akan dihapus.
- Reset This PC (Remove everything): Semua data hilang.
- Clean install: Semua data hilang.

### Q: Bagaimana cara mencegah error ini muncul lagi?

- Update Windows dan driver secara berkala.
- Jangan hard shutdown saat update.
- Gunakan antivirus dan scan secara teratur.
- Backup data secara berkala.
- Monitor kesehatan hardware.
- Hindari overclocking jika tidak perlu.

### Q: Apakah RAM baru bisa menyebabkan error ini?

Ya, RAM yang tidak kompatibel atau rusak bisa menyebabkan KERNEL_SECURITY_CHECK_FAILURE. Pastikan RAM yang baru:
- Sesuai dengan spesifikasi motherboard.
- Memiliki kecepatan yang didukung.
- Terpasang dengan benar.
- Di-test dengan MemTest86 sebelum digunakan.

### Q: Apakah software tertentu bisa memicu error ini?

Ya, beberapa software yang sering memicu error:
- Antivirus pihak ketiga.
- Game anti-cheat (Easy Anti-Cheat, BattlEye).
- Software virtualisasi (VirtualBox, VMware).
- Software overclocking (MSI Afterburner).
- Software monitoring (HWMonitor).

### Q: Bagaimana cara membaca minidump file?

Minidump file berisi info teknis tentang BSOD:

1. Buka `C:\Windows\Minidump\`.
2. Gunakan tool seperti **BlueScreenView** atau **WinDbg**.
3. Buka file `.dmp` terbaru.
4. Tool akan menampilkan:
   - Driver yang menyebabkan crash.
   - Stack trace.
   - Parameter error.

5. Cari driver yang ditandai sebagai penyebab dan update/uninstall.

### Q: Apakah saya perlu mengaktifkan Driver Verifier?

Driver Verifier bisa membantu menemukan driver bermasalah, tapi:
- Bisa membuat PC sangat lambat.
- Bisa menyebabkan BSOD lebih sering.
- Hanya untuk diagnosa lanjutan.

Cara mengaktifkan:
```cmd
verifier /standard /driver *.* /log
```

Cara menonaktifkan:
```cmd
verifier /reset
```

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

### Tanda-Tanda Kerusakan Hardware

Segera bawa ke teknisi jika:

1. **BSOD muncul bahkan di Safe Mode** — Menunjukkan masalah hardware atau file sistem inti yang rusak parah.
2. **PC tidak bisa boot sama sekali** — Sistem tidak bisa masuk Windows atau WinRE.
3. **Bunyi beep dari motherboard** — POST error code yang menunjukkan hardware bermasalah.
4. **PC mati mendadak tanpa BSOD** — Power supply atau motherboard bermasalah.
5. **PC tidak menyala sama sekali** — Power supply, motherboard, atau CPU rusak.
6. **Layar artifacting (garis/kotak aneh)** — GPU bermasalah.
7. **Bau terbakar dari PC** — Komponen terbakar, segera matikan dan bawa ke teknisi.
8. **Disk tidak terdeteksi di BIOS** — Disk rusak atau kabel SATA longgar/putus.
9. **RAM tidak terdeteksi semua** — Slot RAM rusak atau RAM rusak.
10. **Suhu CPU/GPU sangat tinggi saat idle** — Cooling system bermasalah.

### Memilih Teknisi yang Tepat

Saat memilih teknisi atau service center:

1. **Service Center Resmi**: Pilihan terbaik jika masih dalam garansi. Teknisi terlatih dan sparepart original.
2. **Toko Komputer Terpercaya**: Pilihan untuk PC custom atau sudah lewat garansi. Cari toko dengan review baik.
3. **Teknisi Freelance**: Untuk masalah software atau hardware sederhana. Pastikan memiliki referensi yang jelas.

### Yang Perlu Dibawa ke Service Center

- PC/laptop beserta charger/adaptor.
- Bukti pembelian (invoice/receipt) untuk klaim garansi.
- Keterangan masalah (kapan BSOD muncul, apa yang sedang dilakukan saat itu).
- Daftar langkah perbaikan yang sudah dicoba.
- Password Windows (jika diminta).
- Driver installer (jika ada hardware khusus).
- Kabel power tambahan jika diperlukan.

### Estimasi Biaya Perbaikan

Biaya perbaikan bervariasi tergantung tingkat kerusakan dan jenis perangkat:

**Perbaikan Software:**
- Diagnosa dan troubleshooting: Rp 100.000 - Rp 250.000
- Clean install Windows: Rp 150.000 - Rp 400.000
- Driver installation dan konfigurasi: Rp 50.000 - Rp 150.000
- Data recovery (software level): Rp 200.000 - Rp 500.000

**Perbaikan Hardware:**
- Penggantian RAM: Rp 300.000 - Rp 1.500.000 (tergantung kapasitas dan tipe)
- Penggantian SSD: Rp 500.000 - Rp 2.000.000 (tergantung kapasitas)
- Penggantian HDD: Rp 400.000 - Rp 1.000.000
- Penggantian Power Supply: Rp 500.000 - Rp 2.000.000
- Penggantian Motherboard: Rp 1.500.000 - Rp 5.000.000+
- Penggantian GPU: Rp 1.000.000 - Rp 10.000.000+
- Penggantian CPU: Rp 1.500.000 - Rp 8.000.000+

**Catatan**: Harga di atas adalah estimasi dan bisa berbeda tergantung vendor, lokasi, dan ketersediaan sparepart. Selalu minta quotation resmi sebelum menyetujui perbaikan.

### Tips Komunikasi dengan Teknisi

Untuk mendapatkan hasil perbaikan yang optimal:

1. **Jelaskan masalah dengan detail**: Kapan BSOD muncul, apa yang sedang dilakukan, seberapa sering.
2. **Sebutkan langkah yang sudah dicoba**: Ini membantu teknisi tidak mengulang langkah yang sudah dilakukan.
3. **Tanyakan diagnosis**: Minta penjelasan teknisi tentang penyebab masalah.
4. **Minta garansi perbaikan**: Service center resmi biasanya memberikan garansi 1-3 bulan.
5. **Backup data sebelum diserahkan**: Teknisi tidak selalu bertanggung jawab atas kehilangan data.
6. **Foto kondisi PC sebelum diserahkan**: Sebagai bukti jika ada kerusakan tambahan.
7. **Minta struk/invoice resmi**: Untuk klaim garansi dan dokumentasi.

---

## Kesimpulan

KERNEL_SECURITY_CHECK_FAILURE adalah BSOD yang terdengar menakutkan, tetapi sebagian besar kasus dapat diatasi dengan langkah-langkah sistematis. Kunci utama adalah:

1. **Jangan panik**: Error ini jarang menyebabkan kerusakan permanen jika segera ditangani.
2. **Ikuti langkah berurutan**: Mulai dari yang paling sederhana (restart) hingga yang paling kompleks (clean install).
3. **Backup data selalu**: Sebelum melakukan perbaikan apapun, pastikan data aman.
4. **Catat setiap langkah**: Untuk referensi jika perlu menghubungi teknisi.
5. **Jangan ragu minta bantuan**: Jika ragu, hubungi teknisi profesional.

Dengan mengikuti panduan ini, sebagian besar kasus KERNEL_SECURITY_CHECK_FAILURE dapat diatasi tanpa harus ke service center. Namun, jika masalah berlanjut setelah semua langkah dilakukan, jangan memaksakan perbaikan sendiri karena bisa memperburuk kerusakan.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Referensi dan Sumber

1. Microsoft Documentation — [Bug Check 0x139: KERNEL_SECURITY_CHECK_FAILURE](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x139--kernel-security-check-failure)
2. Microsoft Support — [Windows Update Troubleshooter](https://support.microsoft.com/en-us/windows/windows-update-troubleshooter)
3. Microsoft Learn — [System File Checker (SFC)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc)
4. Microsoft Learn — [DISM](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/deployment-image-servicing-and-management--dism--command-line-options)
5. NirSoft — [BlueScreenView](https://www.nirsoft.net/utils/blue_screen_view.html)
6. PassMark — [MemTest86](https://www.memtest86.com/)
7. Crystal Dew World — [CrystalDiskInfo](https://crystalmark.info/en/software/recommendation/)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus BSOD, error sistem, dan perbaikan hardware.

### Layanan Riz.Net

Riz.Net menyediakan berbagai layanan komputer profesional:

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

_Panduan ini disusun sebagai referensi umum untuk kasus: **Atasi error KERNEL_SECURITY_CHECK_FAILURE Windows 11**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._