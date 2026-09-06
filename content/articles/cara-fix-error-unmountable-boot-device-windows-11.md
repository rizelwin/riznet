---
title: "Cara Fix Error Unmountable Boot Device Windows 11"
slug: "cara-fix-error-unmountable-boot-device-windows-11"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/cara-fix-error-unmountable-boot-device-windows-11.webp"
author: "Rizelwinhaner"
readingTime: 18
canonicalUrl: "https://riznetofficial.com/cara-fix-error-unmountable-boot-device-windows-11"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "unmountable",
  "boot",
  "device",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Cara fix error UNMOUNTABLE_BOOT_DEVICE Windows 11

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu UNMOUNTABLE_BOOT_DEVICE?](#apa-itu-unmountable_boot_device)
3. [Kemungkinan Penyebab](#kemungkinan-penyebab)
4. [Gejala Umum Error](#gejala-umum-error)
5. [Skenario Umum Munculnya Error](#skenario-umum-munculnya-error)
6. [Persiapan Sebelum Memulai Perbaikan](#persiapan-sebelum-memulai-perbaikan)
7. [Langkah Solusi (Berurutan)](#langkah-solusi-berurutan)
   - 1. Hard restart dan coba boot ulang
   - 2. Cabut periferal non-esensial
   - 3. Masuk ke Windows Recovery Environment (WinRE)
   - 4. Jalankan Startup Repair
   - 5. Jalankan CHKDSK dari WinRE
   - 6. Jalankan SFC dan DISM dari WinRE
   - 7. Rebuild Boot Configuration Data (BCD)
   - 8. Perbaikan Master Boot Record (MBR)
   - 9. Set partisi aktif
   - 10. Cek dan perbaiki driver storage controller
   - 11. Ubah mode SATA/IDE di BIOS
   - 12. System Restore dari WinRE
   - 13. Uninstall update terbaru dari WinRE
   - 14. Safe Mode dan Clean Boot
   - 15. Perbaikan Registry
   - 16. Reset This PC
   - 17. Clean install Windows 11
8. [Cara Membuat USB Bootable Windows 11](#cara-membuat-usb-bootable-windows-11)
9. [Cara Masuk ke BIOS/UEFI](#cara-masuk-ke-biosuefi)
10. [Tips Pencegahan](#tips-pencegahan)
11. [FAQ](#faq)
12. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
13. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

Error UNMOUNTABLE_BOOT_DEVICE adalah salah satu BSOD (Blue Screen of Death) paling serius di Windows 11. Error ini memiliki kode bug check `0x000000ED` dan muncul ketika Windows gagal mengakses partisi sistem (partisi tempat Windows diinstall) saat proses booting.

Ketika error ini muncul, PC Anda menampilkan layar biru dengan pesan "Your PC ran into a problem and needs to restart" dan kode stop `UNMOUNTABLE_BOOT_DEVICE`. PC kemudian mencoba restart, tapi sering kali gagal boot dan masuk ke loop restart tanpa henti.

Error ini berbeda dari BSOD lain karena langsung berkaitan dengan kemampuan Windows untuk mengakses disk sistem. Tanpa akses ke disk sistem, Windows tidak bisa memuat file inti yang diperlukan untuk booting, sehingga PC tidak bisa menyala sama sekali.

Panduan ini dirancang untuk membantu Anda mendiagnosis dan memperbaiki error UNMOUNTABLE_BOOT_DEVICE, mulai dari langkah sederhana hingga perbaikan lanjutan menggunakan Windows Recovery Environment.

> **PERINGATAN**: Error ini bisa menyebabkan kehilangan data jika tidak ditangani dengan benar. Selalu backup data sebelum melakukan perbaikan jika memungkinkan. Jika data sangat penting dan tidak ada backup, pertimbangkan untuk membawa ke jasa recovery profesional sebelum mencoba perbaikan sendiri.

---

## Apa Itu UNMOUNTABLE_BOOT_DEVICE?

UNMOUNTABLE_BOOT_DEVICE (bug check code `0x000000ED`) adalah BSOD yang muncul ketika Windows gagal mengakses volume sistem saat proses booting. Volume sistem adalah partisi tempat folder `C:\Windows` berada — partisi yang berisi file inti Windows yang diperlukan untuk menjalankan sistem operasi.

### Mekanisme Booting Windows 11

Untuk memahami error ini, mari lihat proses booting Windows 11 secara umum:

1. **POST (Power-On Self Test)**: BIOS/UEFI memeriksa hardware dasar (CPU, RAM, disk, dll.).
2. **Bootloader**: BIOS/UEFI memuat bootloader dari disk. Untuk UEFI, ini adalah EFI System Partition (ESP) yang berisi `bootmgfw.efi`. Untuk legacy BIOS, ini adalah Master Boot Record (MBR) yang berisi `bootmgr`.
3. **Windows Boot Manager**: Boot manager memuat Windows Boot Loader (`winload.efi` atau `winload.exe`).
4. **Windows Boot Loader**: Boot loader memuat kernel Windows (`ntoskrnl.exe`) dan Hardware Abstraction Layer (`hal.dll`).
5. **Kernel Initialization**: Kernel Windows mulai berjalan dan memuat driver.
6. **Mount Volume**: Kernel mencoba mengakses (mount) volume sistem (partisi C:). Pada langkah inilah error UNMOUNTABLE_BOOT_DEVICE bisa terjadi.
7. **Session Manager**: `smss.exe` memulai sesi sistem.
8. **Logon**: `winlogon.exe` menampilkan layar login.

Jika langkah 6 gagal — kernel tidak bisa mengakses volume sistem — BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

### Apa Itu "Mount" Volume?

"Mount" volume adalah proses di mana sistem operasi membuat volume (partisi) dapat diakses. Saat Windows memount volume:

1. Membaca **Boot Sector** atau **VBR (Volume Boot Record)** dari partisi.
2. Membaca **filesystem metadata** (MFT untuk NTFS, FAT untuk FAT32).
3. Membuat **mount point** (misalnya `C:`).
4. Membuat filesystem driver (`ntfs.sys` untuk NTFS) menangani operasi I/O ke volume.

Jika ada yang gagal di langkah-langkah ini, volume tidak bisa di-mount, dan Windows tidak bisa mengakses file sistem yang diperlukan untuk booting.

### Penyebab Teknis UNMOUNTABLE_BOOT_DEVICE

Error ini terjadi ketika kernel Windows memanggil fungsi `IoMountVolume` untuk memount volume sistem, dan fungsi ini gagal. Penyebab kegagalan bisa berupa:

1. **Filesystem korup**: NTFS metadata (MFT) rusak sehingga `ntfs.sys` tidak bisa membaca struktur filesystem.
2. **Boot sector/VBR rusak**: Volume Boot Record rusak sehingga Windows tidak bisa menemukan filesystem.
3. **Driver storage controller rusak**: Driver yang menangani komunikasi dengan disk (misalnya `storahci.sys`, `stornvme.sys`) rusak atau tidak kompatibel.
4. **Controller mode berubah**: Mode SATA di BIOS berubah dari AHCI ke IDE atau sebaliknya, sehingga driver yang dimuat tidak sesuai.
5. **Disk fisik rusak**: Bad sector di area disk tempat filesystem metadata berada.
6. **Koneksi disk longgar**: Kabel SATA atau power longgar, menyebabkan disk tidak terdeteksi.
7. **Partisi tidak aktif**: Partisi sistem tidak ditandai sebagai aktif (untuk MBR disk).
8. **BCD (Boot Configuration Data) rusak**: Data konfigurasi boot rusak, sehingga Windows Boot Manager tidak bisa menemukan volume sistem.

### Kode Error Terkait

UNMOUNTABLE_BOOT_DEVICE sering muncul bersamaan dengan error booting lain:

| Kode | Nama | Keterangan |
|------|------|------------|
| `0x000000ED` | UNMOUNTABLE_BOOT_DEVICE | Volume sistem tidak bisa di-mount |
| `0x0000007B` | INACCESSIBLE_BOOT_DEVICE | Boot device tidak bisa diakses (sering tertukar) |
| `0x000000C4` | DRIVER_VERIFIER_DETECTED_VIOLATION | Driver bermasalah (verifier aktif) |
| `0x000000D1` | DRIVER_IRQL_NOT_LESS_OR_EQUAL | Driver mengakses memori tidak valid |
| `0x000000F4 | CRITICAL_OBJECT_TERMINATION | Proses kritis dihentikan |
| `0xC0000218` | STATUS_CANNOT_LOAD_REGISTRY_FILE | File registry tidak bisa dimuat |
| `0xC0000225` | STATUS_NOT_FOUND | Boot entry tidak ditemukan |

> **Catatan**: UNMOUNTABLE_BOOT_DEVICE (`0xED`) dan INACCESSIBLE_BOOT_DEVICE (`0x7B`) sering tertukar. Keduanya mirip tapi berbeda: `0xED` terjadi saat kernel gagal memount volume sistem, sedangkan `0x7B` terjadi saat kernel gagal mengakses device storage sama sekali. Solusi keduanya hampir sama.

---

## Kemungkinan Penyebab

### 1. File Sistem (System File) Korup

File sistem yang korup adalah penyebab umum UNMOUNTABLE_BOOT_DEVICE:

- **MFT (Master File Table) rusak**: MFT adalah database yang menyimpan informasi semua file di NTFS. Jika MFT rusak, NTFS tidak bisa membaca filesystem.
- **NTFS metadata rusak**: Metadata filesystem (Bitmap,LogFile,MFTMirr) rusak.
- **Volume Boot Record (VBR) rusak**: VBR berisi kode boot dan parameter filesystem. Jika rusak, Windows tidak bisa menemukan filesystem.
- **File sistem Windows rusak**: File inti Windows (`ntoskrnl.exe`, `hal.dll`, `winload.efi`) rusak.
- **File driver storage rusak**: Driver yang menangani disk (`storahci.sys`, `stornvme.sys`, `pciide.sys`) rusak.

Penyebab file sistem korup:
- Pemaduan listrik mendadak saat PC sedang menyala.
- Hard shutdown (mematikan PC paksa dengan tombol power).
- Cabut flashdisk/SD card tanpa Safely Remove (jarang menyebabkan ini, tapi bisa).
- Malware yang memodifikasi file sistem.
- Bad sector pada disk.
- Update Windows yang gagal dan meninggalkan file setengah tulis.
- Konflik software yang menimpa file sistem.

### 2. Driver Tidak Kompatibel atau Usang

Driver storage controller yang bermasalah adalah penyebab umum error ini:

- **Driver AHCI rusak**: `storahci.sys` rusak atau tidak kompatibel.
- **Driver NVMe rusak**: `stornvme.sys` rusak atau tidak kompatibel.
- **Driver RAID rusak**: Driver RAID controller (Intel RST, AMD RAID) rusak.
- **Driver usang**: Driver lama yang tidak kompatibel dengan update Windows terbaru.
- **Driver tidak resmi**: Driver dari sumber tidak terpercaya yang menyebabkan ketidakstabilan.
- **Driver konflik**: Driver baru yang konflik dengan driver lama.
- **Driver setelah update**: Update Windows mengubah driver storage yang menyebabkan masalah.

### 3. Mode SATA/IDE Berubah di BIOS

Perubahan mode SATA di BIOS adalah penyebab klasik UNMOUNTABLE_BOOT_DEVICE:

- **AHCI → IDE**: Jika BIOS di-reset dan mode SATA berubah dari AHCI ke IDE, driver AHCI (`storahci.sys`) tidak akan dimuat, dan driver IDE (`pciide.sys`) tidak memiliki dukungan untuk disk yang dikonfigurasi sebagai AHCI.
- **IDE → AHCI**: Sebaliknya, jika mode berubah dari IDE ke AHCI, driver IDE tidak akan dimuat.
- **AHCI → RAID**: Jika mode berubah dari AHCI ke RAID, driver AHCI tidak akan dimuat, dan driver RAID diperlukan.
- **RAID → AHCI**: Jika mode berubah dari RAID ke AHCI, driver RAID tidak akan dimuat.

Perubahan mode bisa terjadi karena:
- Reset BIOS (baterai CMOS habis, reset BIOS, dll.).
- Update BIOS.
- Perubahan setting BIOS yang tidak disengaja.
- Motherboard replacement.

### 4. Boot Configuration Data (BCD) Rusak

BCD adalah database yang menyimpan konfigurasi booting Windows:

- **BCD entry hilang**: Entry untuk Windows 11 hilang dari BCD.
- **BCD korup**: BCD rusak sehingga Windows Boot Manager tidak bisa membacanya.
- **BCD menunjuk ke partisi salah**: BCD menunjuk ke partisi yang bukan partisi sistem.
- **EFI System Partition (ESP) rusak**: ESP yang berisi BCD dan bootloader rusak.
- **Bootmgr rusak**: Windows Boot Manager rusak.

### 5. Master Boot Record (MBR) atau GPT Rusak

Struktur partisi disk yang rusak bisa menyebabkan error ini:

- **MBR rusak**: Master Boot Record (untuk disk MBR) rusak.
- **GPT rusak**: GUID Partition Table (untuk disk GPT) rusak.
- **Partition table korup**: Tabel partisi korup, menyebabkan partisi tidak terdeteksi.
- **Partisi sistem hilang**: Partisi sistem terhapus atau terformat.
- **Partisi tidak aktif**: Partisi sistem tidak ditandai sebagai aktif (untuk MBR disk).

### 6. Hardware (RAM/HDD/SSD) Bermasalah

Masalah hardware bisa menyebabkan atau memperburuk error ini:

- **SSD/HDD rusak**: Disk mengalami bad sector di area filesystem metadata.
- **SSD controller rusak**: Controller SSD gagal, menyebabkan disk tidak terdeteksi.
- **SSD firmware bug**: Firmware SSD bug yang menyebabkan disk tidak responsif.
- **Kabel SATA longgar**: Kabel data atau power SATA longgar.
- **Kabel power SATA rusak**: Kabel power tidak memberikan tegangan yang stabil.
- **Port SATA rusak**: Port SATA di motherboard rusak.
- **RAM rusak**: RAM rusak menyebabkan data korup saat di memori.
- **Motherboard rusak**: Chipset atau controller disk di motherboard rusak.

### 7. Windows Update Bermasalah

Update Windows yang gagal bisa menyebabkan error ini:

- **Update driver storage**: Update mengubah driver storage yang menyebabkan inkompatibilitas.
- **Update filesystem driver**: Update mengubah `ntfs.sys` yang menyebabkan masalah.
- **Update yang setengah selesai**: Update terhenti di tengah, meninggalkan file sistem setengah tulis.
- **Feature update gagal**: Feature update (misalnya dari 23H2 ke 24H2) gagal dan meninggalkan sistem tidak bootable.

### 8. Konflik Aplikasi Pihak Ketiga

Aplikasi pihak ketiga yang mengganggu filesystem atau booting:

- **Antivirus yang terlalu agresif**: Antivirus mengunci file sistem yang diperlukan untuk booting.
- **Software partitioning**: Software yang mengubah partisi (Partition Magic, AOMEI, dll.) yang gagal.
- **Software cloning**: Software cloning disk yang tidak menyalin bootloader dengan benar.
- **Software encryption**: BitLocker atau software enkripsi pihak ketiga yang rusak.
- **Software optimization**: Software yang menghapus file sistem yang dianggap "tidak perlu".

### 9. Overclocking Tidak Stabil

Overclocking yang tidak stabil bisa menyebabkan error ini:

- **CPU overclock tidak stabil**: Overclock CPU yang menyebabkan计算 error.
- **RAM overclock tidak stabil**: XMP profile RAM yang tidak stabil.
- **Storage overclock tidak stabil**: Overclock storage controller yang menyebabkan data korup.

### 10. Perubahan Hardware

Perubahan hardware bisa menyebabkan error ini:

- **Ganti motherboard**: Motherboard baru memiliki controller disk yang berbeda.
- **Ganti CPU**: CPU baru mungkin memerlukan driver chipset yang berbeda.
- **Pindah disk ke PC lain**: Disk dipindahkan ke PC dengan controller disk yang berbeda.
- **Cabut disk saat PC menyala**: Cabut kabel SATA saat PC menyala (hot-plug yang gagal).

---

## Gejala Umum Error

### Gejala Utama

- PC menampilkan layar biru (BSOD) dengan pesan "Your PC ran into a problem and needs to restart".
- Kode stop: `UNMOUNTABLE_BOOT_DEVICE` atau `0x000000ED`.
- PC mencoba restart tapi gagal boot.
- PC masuk ke loop restart tanpa henti (boot loop).
- PC masuk ke Automatic Repair mode.
- PC menampilkan "Preparing Automatic Repair" lalu gagal.

### Gejala Sebelum BSOD

Sebelum error muncul, Anda mungkin mengalami:

- PC lambat saat booting.
- Disk usage 100% tanpa aktivitas yang jelas.
- PC freeze secara acak.
- File corrupt secara acak.
- CHKDSK berjalan otomatis saat booting.
- Event Viewer menampilkan error dari disk atau NTFS.
- Windows Explorer crash.
- Aplikasi tidak responsif.

### Gejala di BIOS

Saat masuk BIOS, cek:

- **Disk terdeteksi**: Apakah disk terdeteksi di BIOS?
- **Mode SATA**: Apakah mode SATA benar (AHCI/IDE/RAID)?
- **Boot order**: Apakah boot order benar (disk sistem di posisi pertama)?
- **UEFI/Legacy**: Apakah mode boot benar (UEFI untuk Windows 11)?
- **Secure Boot**: Apakah Secure Boot aktif?
- **TPM**: Apakah TPM aktif (diperlukan untuk Windows 11)?

### Gejala di Windows Recovery Environment (WinRE)

Jika PC masuk ke WinRE:

- "Automatic Repair couldn't repair your PC".
- "Your PC needs to be repaired".
- "The boot configuration data for your PC is missing or contains errors".
- "A required device isn't connected or can't be accessed".
- "The operating system couldn't be loaded because a required file is missing or contains errors".

---

## Skenario Umum Munculnya Error

### Skenario 1: Setelah Update Windows

PC sedang menginstall update Windows. Tiba-tiba listrik padam atau PC di-force shutdown. Setelah dinyalakan, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Update terhenti di tengah, meninggalkan file sistem setengah tulis. File sistem yang korup menyebabkan filesystem tidak bisa di-mount.

### Skenario 2: Setelah Ganti Motherboard

PC dipasang motherboard baru. Setelah dinyalakan, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Motherboard baru memiliki controller disk yang berbeda. Driver storage controller lama tidak kompatibel dengan controller baru.

### Skenario 3: Setelah Reset BIOS

Baterai CMOS habis, BIOS di-reset ke default. Setelah dinyalakan, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Mode SATA berubah dari AHCI ke IDE (atau sebaliknya). Driver yang dimuat tidak sesuai dengan mode SATA.

### Skenario 4: Setelah Clone Disk

Disk lama di-clone ke SSD baru. SSD baru dipasang sebagai disk utama. Setelah dinyalakan, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Clone tidak menyalin bootloader dengan benar. BCD atau EFI System Partition tidak ada di SSD baru.

### Skenario 5: Setelah Cabut Kabel SATA

Kabel SATA tidak sengaja tercabut saat PC menyala. Setelah dicolok kembali dan direstart, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Cabut kabel SATA saat PC menyala menyebabkan filesystem korup. NTFS metadata rusak karena write operation terhenti di tengah.

### Skenario 6: SSD Tiba-tiba Tidak Terdeteksi

PC berjalan normal. Setelah restart, SSD tidak terdeteksi di BIOS. Setelah beberapa kali restart, SSD terdeteksi tapi BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: SSD firmware bug atau SSD controller rusak. SSD mengalami degradasi yang menyebabkan data korup.

### Skenario 7: Setelah Install Driver Storage

Install driver storage controller dari vendor (Intel RST, AMD RAID). Setelah restart, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Driver baru konflik dengan driver lama. Atau driver baru tidak kompatibel dengan versi Windows 11.

### Skenario 8: Setelah Overclocking

Setting overclock di BIOS (CPU, RAM, atau storage). Setelah restart, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Overclock tidak stabil menyebabkan data korup saat write operation.

### Skenario 9: Setelah Malware Attack

PC terkena malware. Setelah restart, BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Malware memodifikasi file sistem atau filesystem metadata, menyebabkan filesystem korup.

### Skenario 10: Setelah Power Surge

Listrik naik turun atau ada power surge. Setelah listrik stabil, PC dinyalakan dan BSOD UNMOUNTABLE_BOOT_DEVICE muncul.

**Penyebab umum**: Power surge menyebabkan disk rusak atau data korup saat write operation.

---

## Persiapan Sebelum Memulai Perbaikan

### 1. Jangan Panik

Error ini sering terjadi dan sebagian besar kasus dapat diperbaiki tanpa kehilangan data. Tetap tenang dan ikuti langkah berurutan.

### 2. Siapkan USB Bootable Windows 11

Jika PC tidak bisa boot sama sekali, Anda memerlukan USB bootable Windows 11 untuk mengakses Windows Recovery Environment (WinRE).

**Cara membuat USB bootable** (di PC lain yang masih berfungsi):

1. Siapkan USB flashdisk minimal 8 GB.
2. Buka [Microsoft Download Windows 11](https://www.microsoft.com/en-us/software-download/windows11).
3. Download **Media Creation Tool**.
4. Jalankan Media Creation Tool.
5. Pilih **Create installation media (USB flash drive, DVD, or ISO file) for another PC**.
6. Pilih bahasa, edisi (Windows 11), dan arsitektur (64-bit).
7. Pilih **USB flash drive**.
8. Pilih USB flashdisk Anda.
9. Tunggu proses selesai (10-20 menit).

### 3. Backup Data (Jika Memungkinkan)

Jika PC masih bisa boot ke Safe Mode atau WinRE:

1. Masuk ke WinRE (lihat langkah di bawah).
2. Buka Command Prompt dari WinRE.
3. Cek drive letter partisi sistem:
```cmd
diskpart
list volume
exit
```

4. Jika partisi sistem dapat diakses, copy file penting ke USB:
```cmd
xcopy C:\Users\Username\Documents D:\Backup\ /e /h /y
```

5. Jika partisi sistem tidak dapat diakses, gunakan tool recovery seperti PhotoRec atau Recuva dari USB bootable.

### 4. Catat Informasi Error

Catat informasi berikut:

- Kode error lengkap (UNMOUNTABLE_BOOT_DEVICE atau 0x000000ED).
- Apa yang terjadi sebelum error muncul (update, ganti hardware, dll.).
- Apakah disk terdeteksi di BIOS.
- Apakah PC masuk ke WinRE atau boot loop.
- Apakah ada bunyi aneh dari disk.
- Merek dan model disk (HDD/SSD).
- Merek dan model motherboard.

### 5. Siapkan Tools

- USB bootable Windows 11.
- Kabel SATA cadangan (untuk desktop).
- Kabel power SATA cadangan (untuk desktop).
- USB flashdisk kosong untuk backup data.
- PC lain untuk download tools dan mencari solusi.
- Koneksi internet (di PC lain) untuk mencari panduan.

### 6. Cek Garansi

Jika PC atau disk masih dalam garansi:
- Cek tanggal pembelian.
- Hubungi service center resmi.
- Jangan buka casing laptop (bisa membatalkan garansi).
- Bawa bukti pembelian.

---

## Langkah Solusi (Berurutan)

### 1. Hard restart dan coba boot ulang

Kadang error ini muncul sekali dan hilang setelah restart.

#### Cara Hard Restart

1. Tahan tombol power selama 10-15 detik sampai PC mati sepenuhnya.
2. Tunggu 5 detik.
3. Nyalakan PC dengan menekan tombol power.
4. Biarkan PC mencoba boot.

#### Jika PC Masuk ke Automatic Repair

Jika PC masuk ke Automatic Repair mode:

1. Tunggu hingga muncul layar "Automatic Repair".
2. Klik **Advanced options**.
3. Klik **Continue** untuk mencoba boot ke Windows.
4. Jika gagal, klik **Turn off your PC** dan nyalakan kembali.
5. Jika gagal lagi, lanjut ke langkah berikutnya.

#### Jika PC Boot Loop

Jika PC terus restart tanpa henti:

1. Tahan tombol power selama 10-15 detik untuk matikan PC.
2. Nyalakan PC.
3. Segera setelah logo muncul, tahan tombol power lagi untuk matikan.
4. Ulangi 2-3 kali sampai PC masuk ke WinRE.
5. Windows akan menampilkan "Preparing Automatic Repair" lalu masuk ke WinRE.

---

### 2. Cabut periferal non-esensial

Periferal non-esensial bisa mengganggu proses booting.

#### Periferal yang Perlu Dicabut

- USB flashdisk.
- USB hard drive eksternal.
- Printer.
- Scanner.
- Kamera.
- Microphone.
- Headset USB.
- USB hub.
- Card reader.
- Kabel HDMI/VGA (jika tidak diperlukan untuk display).
- Dongle Bluetooth.
- Dongle WiFi (jika WiFi internal).

#### Periferal yang Tidak Perlu Dicabut

- Keyboard.
- Mouse.
- Monitor.
- Power cable.
- Kabel Ethernet (jika menggunakan wired network).

#### Setelah Cabut Periferal

1. Cabut semua periferal non-esensial.
2. Restart PC.
3. Jika PC boot berhasil, pasang periferal satu per satu untuk menemukan penyebab.
4. Jika PC masih BSOD, lanjut ke langkah berikutnya.

---

### 3. Masuk ke Windows Recovery Environment (WinRE)

WinRE adalah lingkungan pemulihan bawaan Windows yang berisi tools untuk mendiagnosis dan memperbaiki masalah booting.

#### Cara Masuk ke WinRE

**Metode 1: Automatic Repair (jika PC boot loop)**

1. Nyalakan PC.
2. Segera setelah logo muncul, tahan tombol power untuk matikan.
3. Ulangi 2-3 kali.
4. Pada percobaan ke-3 atau ke-4, PC akan masuk ke WinRE.

**Metode 2: Dari Windows (jika masih bisa boot)**

1. Buka **Settings → System → Recovery**.
2. Di samping **Advanced startup**, klik **Restart now**.
3. PC akan restart dan masuk ke WinRE.

**Metode 3: Dari USB Bootable**

1. Colokkan USB bootable Windows 11.
2. Masuk ke BIOS dan atur boot order ke USB.
3. Boot dari USB.
4. Pada layar install, klik **Repair your computer**.
5. Pilih **Troubleshoot → Advanced options**.

#### Menu di WinRE

Setelah masuk ke WinRE, Anda akan melihat:

- **Continue**: Boot ke Windows 11.
- **Use a device**: Boot dari device lain (USB, DVD, dll.).
- **Troubleshoot**: Menu pemulihan.
  - **Reset this PC**: Reset Windows 11.
  - **Advanced options**: Menu pemulihan lanjutan.
    - **Startup Repair**: Perbaiki otomatis masalah booting.
    - **Startup Settings**: Atur opsi booting (Safe Mode, dll.).
    - **Command Prompt**: Buka Command Prompt.
    - **Uninstall Updates**: Uninstall update terbaru.
    - **UEFI Firmware Settings**: Masuk ke BIOS.
    - **System Restore**: Restore ke restore point.
    - **System Image Recovery**: Restore dari system image.

---

### 4. Jalankan Startup Repair

Startup Repair adalah tool otomatis di WinRE yang mendeteksi dan memperbaiki masalah booting.

#### Cara Menjalankan Startup Repair

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Advanced options → Startup Repair**.
3. Startup Repair akan mulai menganalisis sistem.
4. Tunggu hingga proses selesai (5-15 menit).
5. Jika berhasil, PC akan restart dan boot ke Windows.
6. Jika gagal, Startup Repair akan menampilkan log. Catat log untuk referensi.

#### Apa yang Dilakukan Startup Repair?

Startup Repair melakukan hal berikut:

1. **Cek disk**: Memastikan disk terdeteksi dan dapat diakses.
2. **Cek bootloader**: Memastikan Windows Boot Manager ada dan berfungsi.
3. **Cek BCD**: Memastikan Boot Configuration Data valid.
4. **Cek partisi**: Memastikan partisi sistem ada dan aktif.
5. **Cek driver**: Memastikan driver storage controller dapat dimuat.
6. **Cek filesystem**: Memastikan filesystem dapat di-mount.
7. **Cek registry**: Memastikan registry tidak rusak.
8. **Cek file sistem**: Memastikan file inti Windows tidak rusak.

Jika ada yang gagal, Startup Repair mencoba memperbaikinya secara otomatis.

#### Jika Startup Repair Gagal

Jika Startup Repair tidak bisa memperbaiki masalah:

1. Catat error code yang ditampilkan.
2. Buka log Startup Repair:
   - Buka **Command Prompt** dari WinRE.
   - Jalankan:
```cmd
notepad
```
   - Buka file `C:\Windows\System32\LogFiles\Srt\SrtTrail.txt`.
   - Baca log untuk mengetahui apa yang gagal.

3. Lanjut ke langkah berikutnya (CHKDSK, SFC, dll.).

---

### 5. Jalankan CHKDSK dari WinRE

CHKDSK adalah tool untuk memeriksa dan memperbaiki error pada disk dan filesystem.

#### Cara Menjalankan CHKDSK dari WinRE

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Advanced options → Command Prompt**.
3. Cek drive letter partisi sistem:
```cmd
diskpart
list volume
exit
```

   Catat drive letter partisi sistem (mungkin bukan C: di WinRE).

4. Jalankan CHKDSK:
```cmd
chkdsk C: /f /r /x
```

   - `C:` = drive letter partisi sistem (ganti jika berbeda).
   - `/f` = perbaiki error filesystem.
   - `/r` = cari dan pulihkan bad sector.
   - `/x` = force volume unmount sebelum scan.

5. Tunggu hingga selesai (bisa memakan waktu 1-3 jam untuk HDD, 30-60 menit untuk SSD).

6. Restart PC.

#### Parameter CHKDSK

| Parameter | Fungsi |
|-----------|--------|
| `/f` | Perbaiki error filesystem |
| `/r` | Cari dan pulihkan bad sector (termasuk `/f`) |
| `/x` | Force volume unmount sebelum scan |
| `/i` | Kurangi cek index (hanya NTFS, lebih cepat) |
| `/c` | Skip cek cycle dalam struktur folder (hanya NTFS) |
| `/b` | Re-evaluate bad cluster (hanya NTFS, paling menyeluruh) |
| `/v` | Tampilkan detail setiap file (FAT/FAT32) |
| `/scan` | Scan tanpa perbaikan (hanya NTFS) |
| `/perf` | Gunakan lebih banyak resource untuk scan lebih cepat |

#### Membaca Hasil CHKDSK

```
The type of the file system is NTFS.

Stage 1: Examining basic file system structure ...
  123456 file records processed.
  789 bad file records processed.

Stage 2: Examining file name linkage ...
  123456 index entries processed.
  456 unindexed files scanned.

Stage 3: Examining security descriptors ...
  123456 security descriptors processed.

Stage 4: Looking for bad clusters ...
  123456 clusters processed.
  789 bad clusters processed.
  789 KB in bad sectors.

Stage 5: Scanning for free space ...
  123456 free clusters processed.

Windows has made corrections to the file system.
```

**Hasil yang mungkin muncul**:
- **"Windows has scanned the file system and found no problems"** — Filesystem baik.
- **"Windows has made corrections to the file system"** — Error ditemukan dan diperbaiki.
- **"Windows found problems with the file system"** — Error tidak bisa diperbaiki otomatis.
- **"789 KB in bad sectors"** — Ada bad sector. Jika jumlahnya besar, disk perlu diganti.

#### Jika CHKDSK Menemukan Banyak Bad Sector

Jika CHKDSK menemukan banyak bad sector (lebih dari 100 MB):

1. Disk kemungkinan rusak secara fisik.
2. Backup data segera (jika belum).
3. Ganti disk secepatnya.
4. Jangan gunakan disk yang sudah rusak untuk data penting.

---

### 6. Jalankan SFC dan DISM dari WinRE

SFC (System File Checker) dan DISM (Deployment Image Servicing and Management) memperbaiki file sistem Windows yang korup.

#### Menjalankan SFC dari WinRE

1. Masuk ke WinRE.
2. Buka **Command Prompt**.
3. Cek drive letter partisi sistem:
```cmd
diskpart
list volume
exit
```

4. Jalankan SFC:
```cmd
sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows
```

   - `C:` = drive letter partisi sistem (ganti jika berbeda).
   - `/offbootdir` = lokasi boot directory.
   - `/offwindir` = lokasi Windows directory.

5. Tunggu hingga selesai (15-30 menit).

#### Menjalankan DISM dari WinRE

DISM dari WinRE memerlukan sumber image yang berbeda:

1. Colokkan USB bootable Windows 11.
2. Cek drive letter USB:
```cmd
diskpart
list volume
exit
```

3. Jalankan DISM:
```cmd
DISM /Image:C:\ /Cleanup-Image /RestoreHealth /Source:WIM:D:\sources\install.wim:1 /LimitAccess
```

   - `C:` = drive letter partisi sistem.
   - `D:` = drive letter USB bootable.
   - Jika USB menggunakan install.esd, ganti `WIM` dengan `ESD`.

4. Tunggu hingga selesai (15-30 menit).
5. Jalankan SFC lagi setelah DISM.
6. Restart PC.

#### Jika SFC dan DISM Tidak Membantu

Jika SFC dan DISM tidak bisa memperbaiki file sistem:

1. File sistem mungkin rusak parah.
2. Coba System Restore (lihat langkah 12).
3. Jika System Restore tidak ada, coba Reset This PC (lihat langkah 16).
4. Jika Reset juga gagal, lakukan Clean Install (lihat langkah 17).

---

### 7. Rebuild Boot Configuration Data (BCD)

BCD yang rusak adalah penyebab umum masalah booting. Rebuild BCD bisa memperbaiki error ini.

#### Cara Rebuild BCD

1. Masuk ke WinRE.
2. Buka **Command Prompt**.
3. Jalankan:
```cmd
bootrec /scanos
```

   Perintah ini mencari instalasi Windows yang ada.

4. Jalankan:
```cmd
bootrec /fixmbr
```

   Perintah ini menulis ulang Master Boot Record (untuk MBR disk).

5. Jalankan:
```cmd
bootrec /fixboot
```

   Perintah ini menulis ulang boot sector partisi sistem.

   > **Catatan**: Jika muncul error "Access denied", jalankan:
   > ```cmd
   > bootsect /nt60 sys /force
   > ```
   > Lalu coba `bootrec /fixboot` lagi.

6. Jalankan:
```cmd
bootrec /rebuildbcd
```

   Perintah ini membangun ulang BCD dari awal.

7. Jika muncul prompt "Add installation to boot list? Yes/No/All", ketik `Y` dan tekan Enter.

8. Restart PC.

#### Jika bootrec /rebuildbcd Gagal

Jika `bootrec /rebuildbcd` gagal atau tidak menemukan instalasi Windows:

1. Jalankan:
```cmd
bcdedit /export C:\BCD_Backup
```

2. Hapus BCD lama:
```cmd
attrib C:\Boot\BCD -s -h -r
ren C:\Boot\BCD BCD.old
```

3. Rebuild BCD:
```cmd
bootrec /rebuildbcd
```

4. Jika masih gagal, gunakan `bcdboot`:
```cmd
bcdboot C:\Windows /s S: /f UEFI
```

   - `C:\Windows` = lokasi instalasi Windows.
   - `S:` = drive letter EFI System Partition (ESP).
   - `/f UEFI` = format untuk UEFI boot.

#### Menemukan EFI System Partition (ESP)

Untuk menemukan ESP:

1. Jalankan:
```cmd
diskpart
list disk
select disk 0
list partition
```

2. Cari partisi dengan tipe "System" (biasanya 100 MB).
3. Beri drive letter:
```cmd
select partition 1
assign letter=S
exit
```

4. Sekarang ESP memiliki drive letter `S:`.

---

### 8. Perbaikan Master Boot Record (MBR)

Untuk disk yang menggunakan MBR (bukan GPT), perbaikan MBR bisa membantu.

#### Cara Perbaikan MBR

1. Masuk ke WinRE.
2. Buka **Command Prompt**.
3. Jalankan:
```cmd
bootrec /fixmbr
```

4. Jalankan:
```cmd
bootrec /fixboot
```

5. Jalankan:
```cmd
bootsect /nt60 sys /force
```

6. Restart PC.

#### Cek Tipe Partisi (MBR atau GPT)

Untuk mengetahui apakah disk menggunakan MBR atau GPT:

1. Jalankan:
```cmd
diskpart
list disk
```

2. Cek kolom **Gpt**:
   - Tanda `*` = disk menggunakan GPT.
   - Kosong = disk menggunakan MBR.

3. Untuk disk GPT, gunakan `bcdboot` (lihat langkah 7).
4. Untuk disk MBR, gunakan `bootrec` (lihat di atas).

---

### 9. Set partisi aktif

Untuk disk MBR, partisi sistem harus ditandai sebagai aktif.

#### Cara Set Partisi Aktif

1. Masuk ke WinRE.
2. Buka **Command Prompt**.
3. Jalankan:
```cmd
diskpart
list disk
select disk 0
list partition
```

4. Cari partisi sistem (partisi tempat Windows diinstall, biasanya partisi terbesar).
5. Pilih partisi:
```cmd
select partition 2
```

   (Ganti `2` dengan nomor partisi sistem)

6. Set partisi sebagai aktif:
```cmd
active
```

7. Keluar dari diskpart:
```cmd
exit
```

8. Rebuild BCD:
```cmd
bootrec /rebuildbcd
```

9. Restart PC.

> **Catatan**: Untuk disk GPT, konsep "active partition" tidak ada. GPT menggunakan EFI System Partition (ESP) yang otomatis ditangani oleh UEFI firmware.

---

### 10. Cek dan perbaiki driver storage controller

Driver storage controller yang rusak bisa menyebabkan UNMOUNTABLE_BOOT_DEVICE.

#### Cek Driver yang Dimuat

1. Masuk ke WinRE.
2. Buka **Command Prompt**.
3. Cek driver storage:
```cmd
dism /image:C:\ /Get-Drivers /Format:Table | findstr /i "stor"
```

4. Catat driver storage yang terinstall:
   - `storahci.sys` — AHCI driver.
   - `stornvme.sys` — NVMe driver.
   - `pciide.sys` — IDE driver.
   - `iaStorAVC.sys` — Intel RST driver.
   - `amd_xata.sys` — AMD RAID driver.

#### Jika Driver Tidak Ada atau Rusak

Jika driver storage tidak ada atau rusak:

1. Colokkan USB bootable Windows 11.
2. Jalankan DISM untuk memperbaiki driver:
```cmd
DISM /Image:C:\ /Add-Driver /Driver:D:\sources\ /Recurse
```

   - `C:` = partisi sistem.
   - `D:` = USB bootable.

3. Atau copy driver dari USB:
```cmd
xcopy D:\sources\install.wim C:\Windows\Temp\
```

4. Restart PC.

#### Jika Driver Konflik

Jika ada konflik driver (misalnya driver AHCI dan IDE sama-sama terinstall):

1. Hapus driver yang tidak diperlukan:
```cmd
dism /image:C:\ /Remove-Driver /Driver:OEM1.inf
```

   (Ganti `OEM1.inf` dengan nama driver yang ingin dihapus)

2. Restart PC.

---

### 11. Ubah mode SATA/IDE di BIOS

Perubahan mode SATA di BIOS adalah penyebab klasik UNMOUNTABLE_BOOT_DEVICE.

#### Cara Cek Mode SATA di BIOS

1. Restart PC.
2. Masuk ke BIOS (lihat panduan di bawah).
3. Cari pengaturan **SATA Mode** atau **Storage Configuration**.
4. Cek mode saat ini:
   - **AHCI**: Mode standar untuk SSD dan HDD modern.
   - **IDE**: Mode lama untuk kompatibilitas.
   - **RAID**: Mode untuk RAID array.

#### Jika Mode Berubah dari AHCI ke IDE

Jika mode SATA berubah dari AHCI ke IDE (misalnya setelah reset BIOS):

1. Ubah mode kembali ke **AHCI** di BIOS.
2. Save dan exit BIOS.
3. PC akan restart.
4. Jika Windows boot berhasil, masalah selesai.

#### Jika Tidak Bisa Kembali ke AHCI

Jika Windows tidak bisa boot setelah kembali ke AHCI:

1. Set mode SATA ke **IDE** di BIOS.
2. Boot ke Windows (jika bisa).
3. Buka **Command Prompt as Administrator**.
4. Aktifkan driver AHCI:
```cmd
regedit
```

5. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\storahci
```

6. Set **Start** ke `0`.

7. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\stornvme
```

8. Set **Start** ke `0`.

9. Navigasi ke:
```
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\pciide
```

10. Set **Start** ke `3`.

11. Restart PC.
12. Masuk ke BIOS dan set mode SATA ke **AHCI**.
13. Save dan exit BIOS.
14. PC akan restart dan boot ke Windows dengan mode AHCI.

#### Jika Mode Tidak Bisa Diubah

Jika mode SATA tidak bisa diubah di BIOS:

1. Update BIOS ke versi terbaru.
2. Jika motherboard lama, mungkin tidak mendukung AHCI.
3. Gunakan mode IDE (tapi performa SSD akan menurun).
4. Atau ganti motherboard yang mendukung AHCI.

---

### 12. System Restore dari WinRE

System Restore mengembalikan sistem ke kondisi sebelum error muncul.

#### Cara Melakukan System Restore dari WinRE

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Advanced options → System Restore**.
3. Klik **Next**.
4. Centang **Show more restore points**.
5. Pilih restore point sebelum error muncul.
6. Klik **Scan for affected programs**.
7. Klik **Next → Finish → Yes**.
8. Tunggu proses selesai (15-30 menit).
9. PC akan restart.

#### Jika Tidak Ada Restore Point

Jika tidak ada restore point:

1. System Restore mungkin tidak aktif.
2. Lanjut ke langkah berikutnya (Uninstall Updates).
3. Atau lakukan Reset This PC.

---

### 13. Uninstall update terbaru dari WinRE

Jika error muncul setelah update Windows, uninstall update tersebut.

#### Cara Uninstall Update dari WinRE

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Advanced options → Uninstall Updates**.
3. Pilih **Uninstall latest quality update** atau **Uninstall latest feature update**.
4. Tunggu proses selesai.
5. Restart PC.

#### Uninstall Update via Command Prompt

Jika metode di atas gagal:

1. Buka **Command Prompt** dari WinRE.
2. Lihat daftar update:
```cmd
dism /image:C:\ /Get-Packages
```

3. Cari update terbaru (urutkan berdasarkan tanggal).
4. Catat nama package (misalnya `Package_for_RollupFix~31bf3856ad364e35~amd64~~22000.1234.1.1`).
5. Uninstall:
```cmd
dism /image:C:\ /Remove-Package /PackageName:Package_for_RollupFix~31bf3856ad364e35~amd64~~22000.1234.1.1
```

6. Restart PC.

---

### 14. Safe Mode dan Clean Boot

Safe Mode memuat Windows dengan driver minimal. Jika Windows bisa boot di Safe Mode, masalah ada di driver atau software pihak ketiga.

#### Cara Masuk ke Safe Mode dari WinRE

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Advanced options → Startup Settings → Restart**.
3. PC akan restart dan menampilkan opsi startup.
4. Tekan **4** atau **F4** untuk **Enable Safe Mode**.
5. Atau tekan **5** atau **F5** untuk **Enable Safe Mode with Networking**.

#### Jika Windows Bisa Boot di Safe Mode

Jika Windows berhasil boot di Safe Mode:

1. **Update driver storage**:
   - Buka **Device Manager**.
   - Perluas **Storage controllers**.
   - Klik kanan controller → **Update driver**.

2. **Uninstall driver yang bermasalah**:
   - Buka **Device Manager**.
   - Cari driver dengan tanda seru kuning.
   - Klik kanan → **Uninstall device**.
   - Restart PC.

3. **Uninstall software terbaru**:
   - Buka **Settings → Apps → Installed apps**.
   - Cari software yang diinstall sebelum error muncul.
   - Klik **Uninstall**.

4. **Nonaktifkan service yang bermasalah**:
   - Tekan Win + R, ketik `msconfig`, tekan Enter.
   - Tab **Services** → centang **Hide all Microsoft services**.
   - Klik **Disable all**.
   - Restart PC.
   - Jika berhasil, aktifkan service satu per satu untuk menemukan penyebab.

5. **Scan malware**:
   - Jalankan Windows Defender full scan.
   - Atau gunakan Malwarebytes.

#### Jika Windows Tidak Bisa Boot di Safe Mode

Jika Windows tidak bisa boot di Safe Mode:

1. Masalah lebih dalam — kemungkinan file sistem inti rusak.
2. Coba CHKDSK dan SFC lagi.
3. Jika masih gagal, lakukan Reset This PC atau Clean Install.

---

### 15. Perbaikan Registry

Registry yang rusak bisa menyebabkan UNMOUNTABLE_BOOT_DEVICE.

#### Backup Registry dari WinRE

1. Masuk ke WinRE.
2. Buka **Command Prompt**.
3. Backup registry:
```cmd
reg save HKLM\SYSTEM C:\RegBackup\SYSTEM
reg save HKLM\SOFTWARE C:\RegBackup\SOFTWARE
reg save HKLM\SECURITY C:\RegBackup\SECURITY
reg save HKLM\SAM C:\RegBackup\SAM
```

#### Restore Registry dari Backup

Jika ada backup registry (dari System Restore atau backup manual):

1. Buka **Command Prompt** dari WinRE.
2. Restore registry:
```cmd
reg restore HKLM\SYSTEM C:\RegBackup\SYSTEM
reg restore HKLM\SOFTWARE C:\RegBackup\SOFTWARE
```

#### Gunakan Registry dari RegBack

Windows menyimpan backup registry di folder `RegBack`:

1. Buka **Command Prompt** dari WinRE.
2. Cek folder RegBack:
```cmd
dir C:\Windows\System32\config\RegBack
```

3. Jika ada backup, copy ke folder config:
```cmd
copy C:\Windows\System32\config\RegBack\SYSTEM C:\Windows\System32\config\SYSTEM
copy C:\Windows\System32\config\RegBack\SOFTWARE C:\Windows\System32\config\SOFTWARE
copy C:\Windows\System32\config\RegBack\SECURITY C:\Windows\System32\config\SECURITY
copy C:\Windows\System32\config\RegBack\SAM C:\Windows\System32\config\SAM
```

4. Restart PC.

> **Catatan**: Mulai dari Windows 10 1803, folder RegBack tidak otomatis diisi. Hanya berguna jika Anda atau software pihak ketiga secara manual membuat backup di folder ini.

#### Perbaikan Registry UpperFilters dan LowerFilters

Jika driver storage memiliki filter yang rusak:

1. Buka **Command Prompt** dari WinRE.
2. Jalankan `regedit`:
```cmd
reg load HKLM\OfflineSYSTEM C:\Windows\System32\config\SYSTEM
```

3. Navigasi ke:
```
HKEY_LOCAL_MACHINE\OfflineSYSTEM\ControlSet001\Control\Class\{4d36e967-e325-11ce-bfc1-08002be10318}
```

4. Cek **UpperFilters** dan **LowerFilters**.
5. Jika ada filter yang tidak dikenal, hapus.
6. Restart PC.

---

### 16. Reset This PC

Jika semua langkah di atas tidak berhasil, Reset This PC adalah opsi berikutnya.

#### Reset dari WinRE

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Reset this PC**.
3. Pilih **Keep my files** (jika ingin menyimpan data) atau **Remove everything** (jika ingin bersih).
4. Pilih **Cloud download** atau **Local reinstall**.
5. Klik **Next → Reset**.
6. Tunggu proses selesai (30-60 menit).

#### Reset vs Clean Install

| Aspek | Reset This PC | Clean Install |
|-------|---------------|---------------|
| Data | Keep my files (opsional) | Semua hilang |
| Driver | Beberapa driver tetap | Install ulang semua |
| Aplikasi | Pihak ketiga dihapus | Tidak ada |
| Waktu | 30-60 menit | 1-2 jam |
| USB | Tidak diperlukan | Diperlukan |
| Garansi | Tidak membatalkan | Tidak membatalkan |

---

### 17. Clean install Windows 11

Jika Reset This PC juga gagal, Clean Install adalah opsi terakhir.

#### Cara Clean Install

1. Colokkan USB bootable Windows 11.
2. Masuk ke BIOS dan atur boot order ke USB.
3. Boot dari USB.
4. Pada layar install, klik **Next**.
5. Klik **Install now**.
6. Masukkan product key (atau klik **I don't have a product key**).
7. Pilih edisi Windows 11 yang sesuai.
8. Klik **Next**.
9. Centang **I accept the license terms**.
10. Klik **Next**.
11. Pilih **Custom: Install Windows only (advanced)**.
12. Hapus semua partisi di disk sistem.
13. Pilih disk kosong dan klik **Next**.
14. Tunggu proses install (20-40 menit).
15. PC akan restart beberapa kali.
16. Setup Windows 11 (bahasa, region, akun, dll.).
17. Install driver dan software.

#### Setelah Clean Install

1. **Install driver**:
   - Windows Update akan menginstall sebagian besar driver.
   - Install driver dari vendor untuk driver yang tidak terinstall.

2. **Install software**:
   - Install software yang diperlukan.
   - Jangan install semua software sekaligus — install satu per satu untuk memastikan tidak ada yang menyebabkan masalah.

3. **Restore data**:
   - Copy data dari backup ke PC.
   - Cek apakah semua file bisa dibuka.

4. **Aktifkan System Restore**:
   - Buka **Create a restore point**.
   - Aktifkan System Protection untuk drive C:.
   - Buat restore point.

5. **Update Windows**:
   - Buka **Windows Update**.
   - Install semua update yang tersedia.

---

## Cara Membuat USB Bootable Windows 11

### Menggunakan Media Creation Tool

1. Siapkan USB flashdisk minimal 8 GB.
2. Buka [Microsoft Download Windows 11](https://www.microsoft.com/en-us/software-download/windows11).
3. Download **Media Creation Tool**.
4. Jalankan Media Creation Tool.
5. Accept license terms.
6. Pilih **Create installation media (USB flash drive, DVD, or ISO file) for another PC**.
7. Pilih bahasa, edisi (Windows 11), dan arsitektur (64-bit).
8. Klik **Next**.
9. Pilih **USB flash drive**.
10. Klik **Next**.
11. Pilih USB flashdisk Anda.
12. Klik **Next**.
13. Tunggu proses selesai (10-20 menit).

### Menggunakan Rufus

1. Download ISO Windows 11 dari Microsoft.
2. Download **Rufus** dari [rufus.ie](https://rufus.ie).
3. Jalankan Rufus.
4. Pilih USB flashdisk di **Device**.
5. Klik **SELECT** dan pilih ISO Windows 11.
6. Pilih **Partition scheme**: GPT (untuk UEFI) atau MBR (untuk legacy BIOS).
7. Pilih **Target system**: UEFI (non CSM) atau BIOS (or UEFI-CSM).
8. Klik **START**.
9. Tunggu proses selesai (10-20 menit).

### Menggunakan Command Prompt (diskpart)

1. Colokkan USB flashdisk.
2. Buka **Command Prompt as Administrator**.
3. Jalankan:
```cmd
diskpart
list disk
select disk X
clean
create partition primary
select partition 1
active
format fs=fat32 quick
assign
exit
```

   (Ganti `X` dengan nomor USB flashdisk)

4. Mount ISO Windows 11 (klik kanan ISO → Mount).
5. Copy semua file dari ISO ke USB flashdisk.

---

## Cara Masuk ke BIOS/UEFI

### Metode 1: Tombol BIOS

Restart PC dan tekan tombol BIOS sesuai merek:

| Merek | Tombol BIOS |
|-------|-------------|
| ASUS | F2 atau Del |
| MSI | Del |
| Gigabyte | Del atau F2 |
| ASRock | F2 atau Del |
| Acer | F2 atau Del |
| Dell | F2 atau F12 |
| HP | F10 atau Esc |
| Lenovo | F1, F2, atau Fn+F2 |
| Toshiba | F2 |
| Samsung | F2 |

### Metode 2: Dari Windows

1. Buka **Settings → System → Recovery**.
2. Klik **Restart now** di samping **Advanced startup**.
3. Pilih **Troubleshoot → Advanced options → UEFI Firmware Settings**.
4. Klik **Restart**.
5. PC akan masuk ke BIOS.

### Metode 3: Dari WinRE

1. Masuk ke WinRE.
2. Pilih **Troubleshoot → Advanced options → UEFI Firmware Settings**.
3. Klik **Restart**.

### Pengaturan BIOS yang Perlu Dicek

1. **Boot order**: Pastikan disk sistem di posisi pertama.
2. **SATA Mode**: Pastikan mode benar (AHCI untuk SSD/HDD modern).
3. **UEFI/Legacy mode**: Windows 11 memerlukan UEFI mode.
4. **Secure Boot**: Aktif (diperlukan untuk Windows 11).
5. **TPM**: Aktif (diperlukan untuk Windows 11).
6. **Fast Boot**: Nonaktif (bisa menyebabkan masalah booting).
7. **CSM (Compatibility Support Module)**: Nonaktif (Windows 11 memerlukan UEFI murni).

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

### 3. Gunakan UPS

UPS mencegah file sistem korup akibat power failure:

- Pilih UPS dengan kapasitas yang sesuai.
- Test UPS secara berkala.
- Hubungkan PC dan monitor ke UPS.

### 4. Backup Data Secara Berkala

Terapkan aturan 3-2-1:
- 3 copy data.
- 2 media berbeda.
- 1 copy offsite (cloud).

### 5. Jaga Kesehatan Disk

- Gunakan CrystalDiskInfo untuk cek S.M.A.R.T status.
- Jangan isi disk lebih dari 80-90%.
- Jalankan CHKDSK secara berkala.
- Ganti disk sebelum terlalu tua (3-5 tahun untuk HDD, 5-10 tahun untuk SSD).

### 6. Update Driver dengan Hati-hati

- Buat restore point sebelum update driver.
- Gunakan driver dari vendor resmi.
- Jangan update driver storage jika tidak diperlukan.
- Jika update driver menyebabkan masalah, rollback driver.

### 7. Jangan Ubah Mode SATA Tanpa Persiapan

- Jika ingin mengubah mode SATA (misalnya dari IDE ke AHCI):
  1. Aktifkan driver AHCI di registry dulu.
  2. Restart PC.
  3. Ubah mode SATA di BIOS.
  4. Boot ke Windows.

- Jangan mengubah mode SATA tanpa persiapan, atau BSOD akan muncul.

### 8. Buat System Image Backup

System image backup memungkinkan restore seluruh sistem:

1. Buka **Control Panel → System and Security → Backup and Restore (Windows 7)**.
2. Klik **Create a system image**.
3. Pilih lokasi backup (drive eksternal atau network).
4. Pilih drive yang ingin di-backup (C: dan EFI System Partition).
5. Klik **Next → Start backup**.

### 9. Buat USB Recovery Drive

USB recovery drive memungkinkan akses ke WinRE tanpa USB bootable:

1. Colokkan USB flashdisk (minimal 1 GB).
2. Klik **Start** → ketik **Recovery Drive** → tekan Enter.
3. Klik **Next**.
4. Pilih USB flashdisk.
5. Klik **Next → Create**.
6. Tunggu proses selesai.

### 10. Monitor Event Viewer

Cek Event Viewer secara berkala untuk mendeteksi masalah disk atau filesystem:

1. Klik kanan **Start** → **Event Viewer**.
2. Navigasi ke **Windows Logs → System**.
3. Cari error dari **disk**, **NTFS**, **storahci**, atau **Ntfs**.

### 11. Hindari Overclocking untuk PC Produktivitas

Jika PC untuk pekerjaan penting:
- Jangan overclock CPU, RAM, atau storage.
- Gunakan pengaturan default di BIOS.
- Jika overclock, test stabilitas dengan Prime95 atau OCCT.

### 12. Jaga Konektor Disk

- Pastikan kabel SATA terpasang dengan kencang.
- Jangan menekuk kabel SATA terlalu tajam.
- Ganti kabel SATA jika sudah aus atau korosi.
- Untuk laptop, pastikan SSD/HDD terpasang dengan benar.

---

## FAQ

### Q: Apakah UNMOUNTABLE_BOOT_DEVICE berbahaya?

Ya, error ini cukup serius karena PC tidak bisa boot. Tapi sebagian besar kasus dapat diperbaiki tanpa kehilangan data jika ditangani dengan benar.

### Q: Apakah data saya akan hilang?

Tidak selalu. Jika filesystem hanya korup ringan, CHKDSK bisa memperbaikinya tanpa kehilangan data. Jika filesystem rusak parah, sebagian file mungkin hilang. Jika disk fisik rusak, data mungkin tidak bisa diselamatkan tanpa jasa recovery profesional.

### Q: Apakah saya perlu USB bootable?

Tidak selalu. Jika PC masih bisa masuk ke WinRE (dengan metode interrupt boot), Anda tidak perlu USB bootable. Tapi jika WinRE tidak bisa diakses atau rusak, USB bootable diperlukan.

### Q: Berapa lama proses perbaikan?

- Startup Repair: 5-15 menit.
- CHKDSK: 30 menit - 3 jam (tergantung ukuran disk dan tingkat kerusakan).
- SFC: 15-30 menit.
- DISM: 15-30 menit.
- Rebuild BCD: 5-10 menit.
- System Restore: 15-30 menit.
- Reset This PC: 30-60 menit.
- Clean Install: 1-2 jam.

### Q: Apakah error ini disebabkan oleh virus?

Kemungkinan, tapi jarang. Malware bisa merusak file sistem atau filesystem yang menyebabkan error ini. Scan dengan Windows Defender setelah perbaikan.

### Q: Bisakah saya mencegah error ini?

Ya, dengan:
- Aktifkan System Restore.
- Gunakan UPS.
- Jangan hard shutdown saat update.
- Backup data secara berkala.
- Jaga kesehatan disk.
- Jangan ubah mode SATA tanpa persiapan.

### Q: Apakah saya perlu mengganti disk?

Jika CHKDSK menemukan banyak bad sector, atau disk tidak terdeteksi di BIOS, atau disk berbunyi aneh, ganti disk secepatnya. Jika disk masih baik tapi filesystem korup, tidak perlu ganti disk.

### Q: Apakah error ini spesifik untuk Windows 11?

Tidak. Error ini juga muncul di Windows 10, 8, dan 7. Solusi mirip, tapi ada perbedaan dalam cara masuk WinRE dan opsi pemulihan.

### Q: Apakah Reset This PC akan menghapus data?

Jika pilih **Keep my files**, data pribadi di folder Users tetap, tapi aplikasi pihak ketiga dihapus. Jika pilih **Remove everything**, semua data dihapus.

### Q: Apakah Clean Install akan menghapus data?

Ya. Clean Install menghapus semua data di disk sistem. Backup data sebelum Clean Install.

### Q: Berapa biaya perbaikan di service center?

- Software only (CHKDSK, SFC, BCD): Rp 100.000 - Rp 300.000.
- Clean install: Rp 150.000 - Rp 400.000.
- Hardware (SSD replacement): Rp 500.000 - Rp 2.000.000.
- Hardware (motherboard): Rp 1.500.000 - Rp 5.000.000+.
- Data recovery: Rp 500.000 - Rp 5.000.000+.

### Q: Apakah saya bisa memperbaiki ini sendiri?

Ya, jika Anda mengikuti panduan ini dengan teliti. Tapi jika data sangat penting dan Anda tidak yakin, sebaiknya bawa ke teknisi profesional.

### Q: Apakah mode SATA AHCI lebih cepat dari IDE?

Ya, AHCI mendukung NCQ (Native Command Queuing) dan hot-plug, yang membuat SSD dan HDD lebih cepat. Selalu gunakan AHCI untuk SSD.

### Q: Apakah saya perlu update BIOS?

Update BIOS bisa memperbaiki bug yang menyebabkan masalah booting. Tapi update BIOS juga berisiko — jika gagal, motherboard bisa brick. Hanya update BIOS jika ada alasan yang jelas.

### Q: Apakah Secure Boot menyebabkan error ini?

Tidak. Secure Boot mencegah booting dari bootloader yang tidak terpercaya, tapi tidak menyebabkan UNMOUNTABLE_BOOT_DEVICE. Jika Secure Boot aktif dan bootloader valid, booting akan berhasil.

### Q: Apakah TPM menyebabkan error ini?

Tidak. TPM (Trusted Platform Module) adalah chip keamanan yang diperlukan untuk Windows 11. TPM tidak menyebabkan UNMOUNTABLE_BOOT_DEVICE.

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

### Tanda-Tanda Kerusakan Hardware

Segera bawa ke teknisi jika:

1. **Disk tidak terdeteksi di BIOS** — Disk rusak secara fisik.
2. **Disk berbunyi klik-klik** — Head HDD rusak (head crash).
3. **SSD tidak terdeteksi setelah beberapa kali restart** — SSD controller rusak.
4. **CHKDSK menemukan banyak bad sector** — Disk rusak.
5. **CrystalDiskInfo menampilkan status "Bad"** — Disk rusak.
6. **PC mati mendadak saat CHKDSK** — Power supply bermasalah.
7. **Bau terbakar dari PC** — Komponen elektronik rusak.
8. **PC tidak bisa masuk WinRE** — Sistem rusak parah.
9. **Reset This PC gagal** — File sistem rusak parah.
10. **Clean Install gagal** — Disk rusak.

### Yang Perlu Dibawa ke Service Center

- PC/laptop beserta charger.
- USB bootable Windows 11 (jika ada).
- Bukti pembelian.
- Keterangan masalah (kapan error muncul, apa yang terjadi sebelumnya).
- Daftar langkah perbaikan yang sudah dicoba.
- Password Windows (jika diminta).
- Daftar software penting yang harus diinstall kembali.
- Drive eksternal untuk backup data (jika data bisa diselamatkan).

### Estimasi Biaya Perbaikan

**Software:**
- Diagnosa dan troubleshooting: Rp 100.000 - Rp 250.000
- CHKDSK dan SFC: Rp 100.000 - Rp 200.000
- Rebuild BCD: Rp 100.000 - Rp 200.000
- Clean install Windows: Rp 150.000 - Rp 400.000
- Driver installation: Rp 50.000 - Rp 150.000

**Hardware:**
- SSD replacement: Rp 500.000 - Rp 2.000.000 (tergantung kapasitas)
- HDD replacement: Rp 400.000 - Rp 1.000.000
- SATA cable replacement: Rp 50.000 - Rp 100.000
- Power supply replacement: Rp 500.000 - Rp 2.000.000
- Motherboard replacement: Rp 1.500.000 - Rp 5.000.000+
- RAM replacement: Rp 300.000 - Rp 1.500.000

**Data Recovery:**
- Logical recovery (filesystem korup): Rp 500.000 - Rp 2.000.000
- Physical recovery (disk rusak): Rp 2.000.000 - Rp 10.000.000+
- Cleanroom recovery: Rp 5.000.000 - Rp 20.000.000+

### Memilih Teknisi yang Tepat

1. **Service Center Resmi**: Pilihan terbaik jika masih dalam garansi.
2. **Toko Komputer Terpercaya**: Untuk PC custom atau lewat garansi.
3. **Teknisi Freelance**: Untuk masalah software sederhana.
4. **Jasa Data Recovery**: Untuk recovery data dari disk yang rusak.

---

## Kesimpulan

Error UNMOUNTABLE_BOOT_DEVICE adalah salah satu BSOD paling serius di Windows 11, tapi sebagian besar kasus dapat diatasi dengan langkah-langkah sistematis. Kunci utama adalah:

1. **Jangan panik**: Error ini sering terjadi dan biasanya bisa diperbaiki.
2. **Mulai dari yang sederhana**: Hard restart, cabut periferal, Startup Repair.
3. **Gunakan WinRE**: WinRE memiliki tools yang diperlukan untuk perbaikan.
4. **Ikuti langkah berurutan**: CHKDSK → SFC/DISM → Rebuild BCD → System Restore → Reset → Clean Install.
5. **Backup data**: Selalu backup data sebelum melakukan perbaikan.
6. **Jangan ragu minta bantuan**: Jika ragu atau data sangat penting, hubungi teknisi profesional.

Dengan mengikuti panduan ini, sebagian besar kasus UNMOUNTABLE_BOOT_DEVICE dapat diatasi. Namun, jika masalah berlanjut setelah semua langkah dilakukan, jangan memaksakan perbaikan sendiri karena bisa memperburuk kerusakan.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Referensi dan Sumber

1. Microsoft Learn — [Bug Check 0xED: UNMOUNTABLE_BOOT_DEVICE](https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0xed--unmountable-boot-device)
2. Microsoft Learn — [Bootrec Command-Line Options](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/bootrec-command-line-options)
3. Microsoft Learn — [BCD Boot Command-Line Options](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/bcd-command-line-options)
4. Microsoft Learn — [CHKDSK Command-Line Options](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk)
5. Microsoft Learn — [System File Checker (SFC)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc)
6. Microsoft Learn — [DISM Command-Line Options](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/deployment-image-servicing-and-management--dism--command-line-options)
7. Microsoft Support — [Windows Recovery Environment (WinRE)](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference)
8. Microsoft Download — [Windows 11 Media Creation Tool](https://www.microsoft.com/en-us/software-download/windows11)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows dan perbaikan hardware. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus BSOD, error booting, dan perbaikan hardware.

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

_Panduan ini disusun sebagai referensi umum untuk kasus: **Cara fix error UNMOUNTABLE_BOOT_DEVICE Windows 11**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._