---
title: "Atasi File Corrupt Tidak Bisa Dibuka Di Windows"
slug: "atasi-file-corrupt-tidak-bisa-dibuka-di-windows"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/atasi-file-corrupt-tidak-bisa-dibuka-di-windows.webp"
author: "Rizelwinhaner"
readingTime: 15
canonicalUrl: "https://riznetofficial.com/atasi-file-corrupt-tidak-bisa-dibuka-di-windows"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "file",
  "corrupt",
  "dibuka",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Atasi file corrupt tidak bisa dibuka di Windows

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu File Corrupt?](#apa-itu-file-corrupt)
3. [Kemungkinan Penyebab](#kemungkinan-penyebab)
4. [Gejala Umum File Corrupt](#gejala-umum-file-corrupt)
5. [Jenis-Jenis File Corruption](#jenis-jenis-file-corruption)
6. [Persiapan Sebelum Memulai Recovery](#persiapan-sebelum-memulai-recovery)
7. [Langkah Solusi (Berurutan)](#langkah-solusi-berurutan)
   - 1. Stop pemakaian media
   - 2. Cek di perangkat lain
   - 3. Gunakan tools recovery terpercaya
   - 4. Backup file hasil recovery ke drive lain
   - 5. Cek error pada drive
   - 6. Perbaikan dengan Command Prompt bawaan Windows
   - 7. Gunakan Windows File Recovery
   - 8. Atur backup otomatis ke depannya
   - 9. Bawa ke jasa data recovery profesional
8. [Tools Recovery yang Direkomendasikan](#tools-recovery-yang-direkomendasikan)
9. [Tips Pencegahan](#tips-pencegahan)
10. [FAQ](#faq)
11. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
12. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

Recovery dan backup data butuh kehati-hatian. **Jangan tulis data baru** ke media yang ingin direcovery sampai proses selesai, karena akan menimpa file yang masih bisa diselamatkan.

File corrupt adalah masalah yang hampir setiap pengguna komputer pernah alami. Entah itu foto kenangan yang tiba-tiba tidak bisa dibuka, dokumen penting yang error saat dibuka, atau video yang hanya menampilkan separuh bagian. Masalah ini bisa sangat frustrasi, terutama jika file tersebut adalah data penting yang tidak punya backup.

Panduan ini dirancang untuk membantu Anda memahami penyebab file corrupt, cara mencegahnya, dan yang terpenting — cara memulihkan data Anda. Setiap langkah disusun dari yang paling sederhana dan aman, hingga yang memerlukan tools khusus dan bantuan profesional.

> **Aturan Emas**: Segera hentikan penggunaan media storage yang bermasalah. Setiap penulisan data baru — bahkan satu byte — bisa menghapus seluruh file yang masih bisa diselamatkan.

---

## Apa Itu File Corrupt?

File corrupt adalah file yang strukturnya rusak sehingga tidak bisa dibaca atau dibuka dengan aplikasi yang seharusnya. Setiap file digital memiliki struktur internal tertentu (header, metadata, data, footer). Jika salah satu bagian dari struktur ini rusak, hilang, atau berubah, file tersebut menjadi corrupt.

### Anatomi File Digital

Untuk memahami file corruption, mari lihat struktur file digital secara umum:

1. **Header**: Bagian awal file yang berisi informasi tentang jenis file (magic number). Contoh:
   - File JPEG dimulai dengan `FF D8 FF`
   - File PDF dimulai dengan `25 50 44 46` (`%PDF`)
   - File PNG dimulai dengan `89 50 4E 47` (`.PNG`)

2. **Metadata**: Informasi tentang file seperti tanggal dibuat, ukuran, resolusi (untuk gambar), bitrate (untuk video), dll.

3. **Data**: Konten utama file — piksel gambar, teks dokumen, frame video, dll.

4. **Footer**: Bagian akhir file yang menandai akhir data.

Jika header rusak, sistem operasi tidak akan mengenali jenis file. Jika metadata rusak, file mungkin terbuka tapi dengan informasi yang salah. Jika data rusak, konten file akan terlihat aneh atau tidak lengkap. Jika footer rusak, file mungkin terbuka sebagian atau error di akhir.

### Bagaimana Windows Membaca File

Ketika Anda membuka file di Windows, prosesnya adalah:

1. **Windows Explorer** mengirim permintaan ke filesystem (NTFS, FAT32, exFAT).
2. Filesystem mencari file di Master File Table (MFT) atau File Allocation Table (FAT).
3. Jika ditemukan, filesystem membaca cluster tempat data file disimpan.
4. Data dibaca dan dikirim ke aplikasi yang terkait.
5. Aplikasi membaca header untuk memastikan format file sesuai.
6. Aplikasi memproses data dan menampilkannya ke layar.

Jika ada yang gagal di salah satu langkah ini, file dianggap corrupt.

### Perbedaan File Corrupt dan File Hilang

- **File Corrupt**: File masih ada di storage, tapi isinya rusak. Ukuran file mungkin masih terlihat normal, tapi isinya tidak bisa dibaca.
- **File Hilang**: File tidak ada lagi di storage. Bisa karena terhapus, diformat, atau filesystem rusak.

Keduanya memerlukan pendekatan recovery yang berbeda, meskipun beberapa tools bisa menangani keduanya.

---

## Kemungkinan Penyebab

### 1. File System Korup

File system adalah struktur yang mengatur bagaimana data disimpan di disk. Jika file system korup:

- **MFT (Master File Table) rusak**: Windows tidak bisa menemukan file di NTFS.
- **FAT (File Allocation Table) rusak**: Windows tidak bisa menemukan file di FAT32/exFAT.
- **Boot sector rusak**: Disk tidak bisa diakses sama sekali.
- **Partition table rusak**: Partisi tidak terdeteksi atau terdeteksi sebagai RAW.

Penyebab file system korup:
- Pemaduan listrik mendadak.
- Hard shutdown (mematikan PC paksa).
- Cabut flashdisk/SD card tanpa Safely Remove.
- Bug di sistem operasi.
- Konflik software.

### 2. Bad Sector pada Media

Bad sector adalah area di disk yang tidak bisa dibaca atau ditulis. Ada dua jenis:

**Soft Bad Sector** (Logical):
- Disebabkan oleh error software atau filesystem.
- Masih bisa diperbaiki dengan tools seperti CHKDSK.
- Data di sector ini mungkin masih bisa diselamatkan.

**Hard Bad Sector** (Physical):
- Disebabkan oleh kerusakan fisik disk.
- Tidak bisa diperbaiki, hanya bisa di-skip.
- Data di sector ini kemungkinan besar hilang permanen.

Tanda-tanda bad sector:
- Disk sangat lambat saat membaca file tertentu.
- Bunyi klik berulang dari HDD.
- File corrupt secara acak di berbagai lokasi.
- Disk usage 100% tanpa aktivitas yang jelas.
- PC freeze saat mengakses file tertentu.

### 3. Cabut Paksa Saat Proses Tulis

Ini adalah salah satu penyebab paling umum file corrupt:

- **Cabut flashdisk saat transfer file**: File belum selesai ditulis, sehingga struktur file tidak lengkap.
- **Matikan PC saat sedang save**: Aplikasi belum selesai menulis file ke disk.
- **Kamera mati saat rekam**: File video tidak di-finalize dengan benar.
- **HP mati saat foto**: File foto tidak lengkap atau header rusak.
- **Listrik padam saat transfer**: File di-copy sebagian dan rusak.

Ketika proses tulis terganggu, file bisa:
- Tidak memiliki header (tidak dikenali sistem).
- Tidak memiliki footer (file terbuka sebagian).
- Data tidak lengkap (file terbuka tapi konten rusak).
- Filesystem tidak update dengan benar (file terlihat ada tapi isinya kosong).

### 4. Serangan Virus / Malware

Virus dan malware bisa menyebabkan file corrupt dengan berbagai cara:

- **Ransomware**: Mengenkripsi file sehingga tidak bisa dibuka tanpa kunci dekripsi.
- **File infector**: Menyisipkan kode berbahaya ke file executable, membuat file rusak.
- **Macro virus**: Merusak dokumen Office yang memiliki macro.
- **Boot sector virus**: Merusak boot sector disk.
- **Trojan**: Menghapus atau memodifikasi file sistem.
- **Worm**: Menyebar dan merusak file di seluruh jaringan.

Tanda-tanda file corrupt akibat virus:
- File berubah ekstensi secara tiba-tiba (misalnya `.docx` jadi `.encrypted`).
- Muncul file `README.txt` atau `HOW_TO_DECRYPT.txt` di folder yang sama.
- Semua file di folder tertentu tiba-tiba tidak bisa dibuka.
- Antivirus memberikan peringatan virus.
- File berukuran berubah secara tidak wajar.

### 5. Komponen Fisik (Head HDD, Controller SSD) Rusak

Kerusakan hardware adalah penyebab paling serius dan paling sulit diatasi:

**HDD (Hard Disk Drive)**:
- **Head crash**: Head baca/tulis menyentuh piringan disk, menyebabkan kerusakan fisik permanen.
- **Motor rusak**: Piringan tidak bisa berputar.
- **PCB (Printed Circuit Board) rusak**: Elektronik di bawah disk rusak.
- **Bearing rusak**: Piringan berputar tidak stabil.
- **Firmware rusak**: Firmware disk corrupt.

**SSD (Solid State Drive)**:
- **Controller rusak**: Chip yang mengatur operasi SSD gagal.
- **NAND flash degradation**: Sel memori SSD sudah mencapai batas tulis (TBW).
- **Firmware corrupt**: Firmware SSD rusak, menyebabkan SSD tidak terdeteksi.
- **Power surge**: Tegangan berlebih merusak komponen SSD.
- **Wear leveling failure**: Mekanisme distribusi tulis SSD rusak.

**Flashdisk & SD Card**:
- **Controller rusak**: Chip pengontrol rusak.
- **NAND chip degradation**: Sel memori rusak karena terlalu banyak siklus tulis.
- **Connector rusak**: Pin USB/SD card patah atau aus.
- **Overheating**: Flashdisk/SD card terlalu panas saat digunakan intensif.

### 6. Konflik Software

Beberapa software bisa menyebabkan file corrupt:

- **Antivirus yang terlalu agresif**: Mengunci file saat scan, menyebabkan proses tulis gagal.
- **Software editing yang crash**: Aplikasi crash saat save, file tidak lengkap.
- **Software sync (Dropbox, Google Drive)**: Sinkronisasi gagal, file versi lama menimpa versi baru.
- **Software compression**: Error saat kompres/dekompres file.
- **Software partitioning**: Gagal saat resize partisi, filesystem rusak.

### 7. Umur Hardware yang Sudah Tua

Semua media storage memiliki umur pakai:

- **HDD**: 3-5 tahun dengan penggunaan normal.
- **SSD**: 5-10 tahun (tergantung TBW — Total Bytes Written).
- **Flashdisk**: 10-100 ribu siklus tulis per sel.
- **SD Card**: 10-100 ribu siklus tulis per sel.
- **CD/DVD**: 5-15 tahun (tergantui kualitas dan penyimpanan).

Setelah melewati umur pakai, media storage akan mulai mengalami degradasi dan file corruption menjadi semakin sering.

---

## Gejala Umum File Corrupt

### Gejala pada File Gambar

- Foto tidak bisa dibuka dengan aplikasi foto bawaan.
- Thumbnail preview tidak muncul di Windows Explorer.
- Foto terbuka tapi sebagian hitam atau aneh.
- Foto terbuka tapi resolusi sangat rendah.
- File foto berukuran 0 KB atau sangat kecil.
- Aplikasi foto memberikan error "Format tidak didukung" atau "File rusak".
- Foto bisa dibuka di satu aplikasi tapi tidak di aplikasi lain.

### Gejala pada File Dokumen

- Dokumen Word/Excel tidak bisa dibuka.
- Dokumen terbuka tapi isinya acak atau aneh.
- Dokumen terbuka tapi formatting rusak.
- Dokumen meminta repair saat dibuka.
- Dokumen terbuka tapi beberapa halaman hilang.
- File dokumen berubah ekstensi secara tidak wajar.
- Error "The file is corrupt and cannot be opened".

### Gejala pada File Video

- Video tidak bisa diputar di media player.
- Video diputar tapi hanya audio, tidak ada gambar.
- Video diputar tapi frame stuttering atau aneh.
- Video hanya diputar sebagian, sisanya hitam.
- Durasi video tidak sesuai dengan aslinya.
- File video tidak bisa di-edit di software editing.
- Error "Cannot render the file" di media player.

### Gejala pada File Audio

- Audio tidak bisa diputar.
- Audio diputar tapi suara aneh atau terputus-putus.
- Durasi audio tidak sesuai.
- Audio diputar tapi hanya sebagian.
- Metadata audio (judul, artis) hilang atau aneh.

### Gejala pada File Archive (ZIP, RAR)

- Archive tidak bisa diekstrak.
- Error "CRC failed" atau "File is corrupt" saat ekstrak.
- Sebagian file di archive bisa diekstrak, sebagian gagal.
- Archive terbuka tapi isinya kosong.

### Gejala pada Storage Device

- Windows menampilkan "You need to format the disk in drive X: before you can use it".
- Disk terdeteksi tapi tidak bisa diakses.
- Disk terdeteksi sebagai RAW format.
- Disk tidak terdeteksi sama sekali di My Computer.
- Disk terdeteksi di Device Manager tapi tidak di My Computer.
- Kapasitas disk terlihat salah (misalnya 0 bytes atau kapasitas aneh).
- Disk sangat lambat saat diakses.
- Bunyi klik-klik dari HDD.
- SSD tidak terdeteksi di BIOS.

---

## Jenis-Jenis File Corruption

### 1. Header Corruption

Header file rusak atau hilang. Sistem operasi tidak bisa mengenali jenis file.

**Gejala**:
- File tidak bisa dibuka dengan aplikasi apapun.
- Ikon file berubah menjadi unknown (putih).
- Windows menampilkan "How do you want to open this file?".

**Solusi**:
- Gunakan tool recovery yang bisa membangun ulang header.
- PhotoRec bisa memulihkan file berdasarkan signature data, bukan header.
- Beberapa format file bisa diperbaiki dengan hex editor (manual, untuk ahli).

### 2. Metadata Corruption

Metadata file rusak, tapi data utama masih utuh.

**Gejala**:
- File terbuka tapi informasi (tanggal, ukuran, dll) salah.
- Foto terbuka tapi EXIF data (kamera, tanggal, GPS) hilang.
- Video terbuka tapi durasi salah.
- Dokumen terbuka tapi properti (author, title) hilang.

**Solusi**:
- Tool repair metadata untuk format tertentu.
- Manual edit metadata dengan aplikasi yang sesuai.

### 3. Data Corruption

Data utama file rusak, tapi header dan metadata masih utuh.

**Gejala**:
- File terbuka tapi konten aneh, rusak, atau tidak lengkap.
- Foto terbuka tapi sebagian hitam atau glitch.
- Video terbuka tapi frame rusak.
- Dokumen terbuka tapi teks acak atau hilang.

**Solusi**:
- Tool repair untuk format file tertentu.
- Jika kerusakan terlalu parah, data mungkin tidak bisa diselamatkan.

### 4. Filesystem Corruption

Filesystem yang mengatur file di disk rusak.

**Gejala**:
- Disk tidak bisa diakses.
- Disk terdeteksi sebagai RAW.
- File hilang dari folder.
- Folder tidak bisa dibuka.
- "You need to format the disk" prompt.

**Solusi**:
- CHKDSK untuk memperbaiki filesystem.
- Tool recovery seperti TestDisk untuk memperbaiki partition table.
- Tool recovery seperti Recuva untuk memulihkan file.

### 5. Partial Write Corruption

File tidak selesai ditulis, sehingga tidak lengkap.

**Gejala**:
- File berukuran lebih kecil dari seharusnya.
- File terbuka tapi konten terpotong di tengah.
- File video/audio tidak bisa diputar sampai akhir.
- File dokumen terbuka tapi isinya hanya sebagian.

**Solusi**:
- Jika file masih ada di tempat asal (sebelum copy), coba copy ulang.
- Tool recovery mungkin bisa memulihkan versi sebelumnya.
- Previous Versions di Windows (jika System Restore aktif).

### 6. Ransomware Encryption

File dienkripsi oleh malware dan tidak bisa dibuka tanpa kunci.

**Gejala**:
- Semua file di folder tertentu tidak bisa dibuka.
- Ekstensi file berubah (misalnya `.locked`, `.encrypted`, `.crypto`).
- Muncul file teks dengan instruksi tebusan.
- File berukuran sama tapi isinya berbeda (terenkripsi).

**Solusi**:
- **Jangan bayar tebusan** (tidak menjamin file dikembalikan).
- Cek [NoMoreRansom.org](https://www.nomoreransom.org) untuk tool dekripsi gratis.
- Hubungi pihak berwajib untuk melaporkan kejahatan siber.
- Jika tidak ada tool dekripsi, backup adalah satu-satunya harapan.

---

## Persiapan Sebelum Memulai Recovery

Sebelum mulai melakukan recovery, ada beberapa hal yang perlu Anda siapkan:

### 1. Stop Menggunakan Media yang Bermasalah

Ini adalah langkah paling penting:

- **Jangan tulis file baru** ke media yang bermasalah.
- **Jangan install software** ke media yang bermasalah.
- **Jangan format** media yang bermasalah.
- **Jangan chkdsk** dulu jika data sangat penting (chkdsk bisa membuat situasi lebih buruk pada disk yang sudah rusak parah).
- **Jangan defrag** media yang bermasalah.
- Cabut media dari PC jika perlu, untuk mencegah penulisan otomatis oleh Windows.

> **Mengapa?** Setiap penulisan data baru ke media storage bisa menimpa file yang masih ada di area "kosong" (file yang dianggap sudah dihapus oleh filesystem tapi datanya masih ada di disk).

### 2. Siapkan Drive Tujuan Recovery

Anda membutuhkan drive terpisah untuk menyimpan file hasil recovery:

- Drive tujuan harus berbeda dari drive sumber.
- Kapasitas drive tujuan harus cukup untuk menampung semua file yang akan di-recovery.
- Drive tujuan harus dalam kondisi baik (tidak bermasalah).
- Format drive tujuan dengan NTFS (untuk file besar) atau exFAT (untuk kompatibilitas).

### 3. Siapkan Tools Recovery

Beberapa tools yang perlu disiapkan:

- **Recuva**: Gratis, mudah digunakan, untuk file yang terhapus.
- **PhotoRec**: Open-source, ampuh untuk foto/video, bisa recovery berdasarkan signature.
- **TestDisk**: Open-source, untuk memperbaiki partition table.
- **Windows File Recovery**: Bawaan Windows 10/11, command-line.
- **EaseUS Data Recovery Wizard**: Commercial, interface yang user-friendly.
- **Disk Drill**: Commercial, mendukung banyak format file.
- **USB bootable** dengan tool recovery (jika PC tidak bisa boot).

### 4. Catat Informasi Media yang Bermasalah

Catat informasi berikut untuk referensi:

- Jenis media (HDD, SSD, flashdisk, SD card).
- Merek dan model.
- Kapasitas.
- Format filesystem (NTFS, FAT32, exFAT, RAW).
- Kapan masalah mulai muncul.
- Apa yang terjadi sebelum masalah (power failure, cabut paksa, dll).
- File apa saja yang penting dan harus di-recovery.

### 5. Buat Image Disk (Opsional tapi Sangat Disarankan)

Jika media bermasalah adalah HDD/SSD yang mulai rusak, buat image disk terlebih dahulu:

- Image disk adalah copy bit-by-bit dari seluruh disk.
- Recovery dilakukan pada image, bukan disk asli, untuk mencegah kerusakan lebih lanjut.
- Tools untuk membuat image: **dd** (Linux), **ddrescue** (Linux), **Macrium Reflect** (Windows), **Clonezilla** (bootable).

---

## Langkah Solusi (Berurutan)

### 1. Stop pemakaian media

Cabut SD card / flashdisk / hardisk segera. Jangan format jika muncul prompt "You need to format the disk".

#### Mengapa Harus Stop?

Ketika file dihapus atau filesystem rusak, data file sebenarnya masih ada di disk. Yang berubah hanyalah entri di tabel filesystem (MFT/FAT) yang menandai area tersebut sebagai "kosong" dan bisa ditulis ulang. Selama tidak ada data baru yang ditulis ke area tersebut, file masih bisa di-recovery.

Setiap aktivitas berikut bisa menimpa data yang masih bisa diselamatkan:
- Menyimpan file baru.
- Install software.
- Update Windows.
- Browser cache yang ditulis ke disk.
- System restore yang berjalan.
- Indexing service Windows.

#### Cara Stop Pemakaian Media

**Untuk Flashdisk/SD Card**:
1. Jangan buka file di flashdisk/SD card.
2. Jangan pindahkan file ke/dari flashdisk/SD card.
3. Jika muncul prompt "You need to format", klik **Cancel**.
4. Cabut flashdisk/SD card dengan **Safely Remove** (jika masih bisa).
5. Jika tidak bisa Safely Remove, cabut langsung (lebih baik kehilangan data baru daripada semakin merusak).

**Untuk HDD/SSD Internal**:
1. Stop semua aktivitas di PC.
2. Jangan install software baru.
3. Jangan download file besar.
4. Jika perlu, matikan Windows Update sementara.
5. Jika PC tidak bisa boot, cabut HDD/SSD dan pasang di PC lain sebagai drive kedua.

**Untuk HDD/SSD Eksternal**:
1. Stop semua aktivitas yang mengakses drive.
2. Jangan format jika diminta.
3. Cabut dengan Safely Remove jika memungkinkan.
4. Jika drive membuat bunyi klik, cabut segera dan jangan nyalakan lagi.

#### Jangan Format!

Ketika Windows menampilkan "You need to format the disk in drive X: before you can use it", **jangan klik Format**. Format akan:
- Menghapus seluruh filesystem.
- Menimpa MFT/FAT dengan yang baru.
- Menghapus semua referensi ke file yang ada.
- Membuat recovery jauh lebih sulit (meskipun masih mungkin dengan tool yang tepat).

Sebaliknya, klik **Cancel** dan gunakan tool recovery untuk mengakses data di disk.

---

### 2. Cek di perangkat lain

Coba colokkan di PC / HP berbeda dengan kabel & port lain untuk eliminasi masalah konektor.

#### Mengapa Cek di Perangkat Lain?

Kadang masalah bukan pada file atau disk, tapi pada:
- **Port USB rusak**: Port USB di PC bisa longgar atau rusak.
- **Kabel rusak**: Kabel USB/ SATA bisa internal rusak.
- **Card reader rusak**: Card reader bisa tidak membaca kartu dengan benar.
- **Driver di PC bermasalah**: Driver USB/storage di PC bisa rusak.
- **Konflik software**: Software di PC bisa mengganggu akses ke disk.

#### Langkah Pengecekan

**Untuk Flashdisk**:
1. Cabut flashdisk dari PC.
2. Colokkan ke port USB lain di PC yang sama.
3. Jika masih bermasalah, coba di PC lain.
4. Jika di PC lain flashdisk terbaca normal, masalahnya di PC pertama (port atau driver).
5. Jika di PC lain juga bermasalah, masalahnya di flashdisk.

**Untuk SD Card**:
1. Cabut SD card dari card reader.
2. Coba card reader lain.
3. Coba colokkan ke port lain di PC.
4. Coba di HP/kamera lain (jika memungkinkan).
5. Jika di perangkat lain SD card terbaca normal, masalahnya di card reader atau PC.

**Untuk HDD/SSD Eksternal**:
1. Coba kabel USB/SATA lain.
2. Coba port USB lain.
3. Coba di PC lain.
4. Jika menggunakan adapter SATA-USB, coba adapter lain.
5. Jika HDD/SSD masih dalam garansi, coba di PC yang berbeda untuk memastikan.

**Untuk HDD/SSD Internal**:
1. Cabut HDD/SSD dari PC.
2. Pasang di PC lain sebagai drive sekunder.
3. Coba kabel SATA dan port SATA yang berbeda.
4. Coba power cable SATA yang berbeda.
5. Jika di PC lain drive terbaca, masalahnya di PC pertama (motherboard, kabel, atau port).

#### Yang Perlu Dicatat Saat Pengecekan

- Apakah disk terdeteksi di BIOS/UEFI?
- Apakah disk terdeteksi di Windows Disk Management?
- Apakah disk terdeteksi di Device Manager?
- Apakah disk terdeteksi di File Explorer?
- Apakah muncul prompt format?
- Apakah disk terdeteksi sebagai RAW?
- Apakah ada bunyi aneh dari disk?

---

### 3. Gunakan tools recovery terpercaya

Setelah memastikan masalah ada pada disk/file, gunakan tool recovery untuk memulihkan data.

#### Recuva (Gratis, Mudah)

Recuva adalah tool recovery gratis dari Piriform (pembuat CCleaner). Cocok untuk pemula.

**Cara Menggunakan Recuva**:

1. Download Recuva dari [ccleaner.com/recuva](https://www.ccleaner.com/recuva).
2. Install Recuva di drive **berbeda** dari drive yang akan di-recovery.
3. Jalankan Recuva.
4. Pilih jenis file yang ingin di-recovery:
   - Pictures
   - Music
   - Documents
   - Video
   - Compressed
   - Emails
   - All files (jika tidak yakin)

5. Pilih lokasi:
   - **Specific location**: Pilih drive/folder tempat file hilang.
   - **Recycle Bin**: Jika file dihapus dari Recycle Bin.
   - **Documents**: Folder Documents.
   - **Entire drive**: Scan seluruh drive (paling lambat tapi paling menyeluruh).

6. Klik **Start**.
7. Jika ingin scan lebih menyeluruh, centang **Enable Deep Scan** (memakan waktu lebih lama tapi hasil lebih baik).
8. Tunggu scan selesai.
9. Daftar file yang ditemukan akan muncul, dengan indikator:
   - **Green**: File dalam kondisi baik, kemungkinan besar bisa di-recovery.
   - **Yellow**: File sebagian rusak, mungkin bisa di-recovery sebagian.
   - **Red**: File rusak parah, kemungkinan tidak bisa di-recovery.

10. Centang file yang ingin di-recovery.
11. Klik **Recover**.
12. Pilih lokasi penyimpanan (HARUS di drive berbeda dari sumber!).
13. Klik **OK** dan tunggu proses selesai.

**Tips Menggunakan Recuva**:
- Jangan install Recuva di drive yang sama dengan yang akan di-recovery.
- Gunakan Deep Scan untuk hasil maksimal.
- Recovery file satu per satu untuk memastikan setiap file berhasil.
- Jika file tidak bisa di-recovery dengan Recuva, coba tool lain.

#### EaseUS Data Recovery Wizard (Commercial)

EaseUS adalah tool recovery commercial dengan interface yang user-friendly dan mendukung banyak format file.

**Cara Menggunakan EaseUS**:

1. Download dari [easeus.com](https://www.easeus.com).
2. Install di drive berbeda dari sumber.
3. Jalankan EaseUS Data Recovery Wizard.
4. Pilih drive yang akan di-scan.
5. Klik **Scan**.
6. EaseUS akan melakukan Quick Scan dulu, lalu Deep Scan.
7. Hasil scan dikelompokkan berdasarkan:
   - **Deleted files**: File yang dihapus.
   - **Lost files**: File yang hilang akibat filesystem rusak.
   - **Existing files**: File yang masih ada di disk.
   - **RAW files**: File yang ditemukan berdasarkan signature.

8. Preview file sebelum recovery (untuk memastikan file tidak rusak).
9. Centang file yang ingin di-recovery.
10. Klik **Recover**.
11. Pilih lokasi penyimpanan (drive berbeda dari sumber).

**Versi Gratis vs Berbayar**:
- Versi gratis: Maksimal recovery 2 GB.
- Versi berbayar: Unlimited recovery, mendukung lebih banyak format, support teknis.

#### Disk Drill (Commercial)

Disk Drill adalah tool recovery dengan interface yang menarik dan mendukung banyak format file.

**Cara Menggunakan Disk Drill**:

1. Download dari [cleverfiles.com](https://www.cleverfiles.com).
2. Install di drive berbeda dari sumber.
3. Jalankan Disk Drill.
4. Pilih drive yang akan di-scan.
5. Pilih metode scan:
   - **Quick Scan**: Cepat, untuk file yang baru dihapus.
   - **Deep Scan**: Lambat, tapi menyeluruh.
   - **All Recovery Methods**: Paling menyeluruh, paling lambat.

6. Klik **Search for lost data**.
7. Tunggu scan selesai.
8. Hasil dikelompokkan berdasarkan jenis file.
9. Preview file sebelum recovery.
10. Centang file yang ingin di-recovery.
11. Klik **Recover**.
12. Pilih lokasi penyimpanan (drive berbeda).

**Fitur Tambahan Disk Drill**:
- Recovery Vault: Melindungi file dari penghapusan di masa depan.
- Guaranteed Recovery: Backup otomatis file yang dihapus.
- Byte-to-byte backup: Membuat image disk untuk recovery yang aman.

#### PhotoRec (Open-Source, Ampuh untuk Foto/Video)

PhotoRec adalah tool recovery open-source yang sangat ampuh, terutama untuk foto dan video. PhotoRec bekerja dengan mencari signature data file, bukan header, sehingga bisa memulihkan file yang headernya rusak.

**Cara Menggunakan PhotoRec**:

1. Download dari [cgsecurity.org/wiki/PhotoRec](https://www.cgsecurity.org/wiki/PhotoRec).
2. Extract file zip.
3. Jalankan `photorec_win.exe` (atau `photorec` di Linux/Mac).
4. Pilih drive yang akan di-recovery (gunakan arrow keys dan Enter).
5. Pilih partition:
   - **No partition**: Seluruh disk.
   - Pilih partisi tertentu jika tersedia.

6. Pilih filesystem:
   - **FAT/NTFS/HFS+/ReiserFS/…**: Untuk filesystem yang dikenali.
   - **Other**: Untuk filesystem yang tidak dikenali atau RAW (pilih ini jika ragu).

7. Pilih direktori tujuan (HARUS di drive berbeda dari sumber).
8. Tekan **Y** untuk mulai recovery.
9. PhotoRec akan mulai mencari dan memulihkan file.
10. File yang ditemukan akan disimpan di direktori tujuan dengan nama otomatis (misalnya `file001.jpg`, `file002.mp4`).

**Kelebihan PhotoRec**:
- Gratis dan open-source.
- Sangat ampuh untuk foto dan video.
- Bekerja berdasarkan signature data, bukan header.
- Mendukung banyak format file (lebih dari 300).
- Bisa berjalan di Windows, Linux, dan Mac.

**Kekurangan PhotoRec**:
- Interface text-based (tidak user-friendly).
- Tidak mempertahankan nama file asli.
- Tidak mempertahankan struktur folder asli.
- Banyak file "false positive" (file yang ditemukan tapi sebenarnya rusak).

#### TestDisk (Untuk Filesystem/Partition Recovery)

TestDisk adalah tool pendamping PhotoRec, khusus untuk memperbaiki partition table dan filesystem.

**Cara Menggunakan TestDisk**:

1. Download dari [cgsecurity.org/wiki/TestDisk](https://www.cgsecurity.org/wiki/TestDisk).
2. Extract dan jalankan `testdisk_win.exe`.
3. Pilih **Create** untuk membuat log file.
4. Pilih disk yang akan diperbaiki.
5. Pilih **Proceed**.
6. Pilih partition table type (biasanya **Intel** untuk PC).
7. Pilih **Advanced** → **Undelete** untuk memulihkan file yang dihapus.
8. Atau pilih **Analyse** untuk menganalisis partition table.
9. Pilih **Quick Search** untuk mencari partisi yang hilang.
10. Jika partisi ditemukan, pilih **Write** untuk menyimpan partition table baru.

> **PERINGATAN**: TestDisk menulis langsung ke disk. Jika tidak yakin, buat image disk terlebih dahulu sebelum menggunakan TestDisk.

---

### 4. Backup file hasil recovery ke drive lain

Jangan simpan kembali ke media bermasalah.

#### Mengapa Harus ke Drive Lain?

- Menyimpan ke drive yang sama bisa menimpa file lain yang belum di-recovery.
- Drive yang bermasalah bisa rusak lebih parah kapan saja.
- Proses recovery bisa gagal jika drive tiba-tiba mati.
- Menyimpan ke drive yang sama bisa menyebabkan file hasil recovery rusak juga.

#### Cara Backup yang Benar

1. Siapkan drive tujuan yang berbeda dari sumber.
2. Pastikan drive tujuan memiliki kapasitas yang cukup.
3. Buat folder khusus untuk file hasil recovery (misalnya `Recovered_Files_20261223`).
4. Copy file hasil recovery ke folder tersebut.
5. Verifikasi file hasil copy bisa dibuka dengan benar.
6. Jika memungkinkan, buat backup kedua di drive lain atau cloud.
7. Jangan menghapus file dari drive tujuan sampai dipastikan semua file bisa dibuka.

#### Verifikasi File Hasil Recovery

Setelah recovery, periksa setiap file:

- **Foto**: Buka di image viewer, cek apakah foto utuh dan tidak rusak.
- **Video**: Putar dari awal sampai akhir, cek apakah video dan audio sinkron.
- **Dokumen**: Buka di aplikasi yang sesuai, cek apakah konten utuh.
- **Audio**: Putar dari awal sampai akhir, cek kualitas suara.
- **Archive**: Coba ekstrak, cek apakah semua file di dalamnya bisa diekstrak.

Jika file hasil recovery masih rusak, coba:
- Gunakan tool recovery lain.
- Gunakan tool repair khusus untuk format file tersebut.
- Hubungi jasa recovery profesional.

---

### 5. Cek error pada drive

Command Prompt (Admin):
```cmd
chkdsk X: /f /r
```
Ganti `X:` dengan huruf drive.

#### Apa Itu CHKDSK?

CHKDSK (Check Disk) adalah tool bawaan Windows untuk memeriksa dan memperbaiki error pada disk. CHKDSK bisa:

- Memperbaiki error filesystem (dengan parameter `/f`).
- Mencari dan memperbaiki bad sector (dengan parameter `/r`).
- Menampilkan informasi disk (tanpa parameter perbaikan).

#### Cara Menjalankan CHKDSK

**Via Command Prompt**:

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
chkdsk X: /f /r
```
   - `X:` = huruf drive yang ingin diperiksa.
   - `/f` = perbaiki error filesystem.
   - `/r` = cari dan perbaiki bad sector (termasuk `/f`).

3. Jika drive sedang digunakan (misalnya drive C:), Windows akan menanyakan apakah ingin menjadwalkan scan saat restart. Ketik `Y` dan tekan Enter.
4. Restart PC (jika diperlukan).
5. Tunggu scan selesai.

**Via Windows Explorer**:

1. Buka **This PC**.
2. Klik kanan drive yang ingin diperiksa → **Properties**.
3. Buka tab **Tools**.
4. Di bagian **Error checking**, klik **Check**.
5. Klik **Scan and repair drive**.
6. Tunggu proses selesai.

#### Parameter CHKDSK

| Parameter | Fungsi |
|-----------|--------|
| `/f` | Perbaiki error filesystem |
| `/r` | Cari dan perbaiki bad sector (termasuk `/f`) |
| `/x` | Force volume unmount sebelum scan |
| `/i` | Kurangi cek index (hanya NTFS, lebih cepat) |
| `/c` | Skip cek cycle dalam struktur folder (hanya NTFS) |
| `/b` | Re-evaluate bad cluster (hanya NTFS, paling menyeluruh) |
| `/v` | Tampilkan detail setiap file (FAT/FAT32) |
| `/scan` | Scan tanpa perbaikan (hanya NTFS) |
| `/perf` | Gunakan lebih banyak resource untuk scan lebih cepat |

#### Membaca Hasil CHKDSK

Setelah selesai, CHKDSK akan menampilkan laporan:

```
The type of the file system is NTFS.

Stage 1: Examining basic file system structure ...
  XXXXX file records processed.
  XXXXX large file records processed.
  XXXXX bad file records processed.

Stage 2: Examining file name linkage ...
  XXXXX index entries processed.
  XXXXX unindexed files scanned.

Stage 3: Examining security descriptors ...
  XXXXX security descriptors processed.

Stage 4: Looking for bad clusters ...
  XXXXX clusters processed.

Stage 5: Scanning for free space ...
  XXXXX free clusters processed.

Windows has scanned the file system and found no problems.
```

**Hasil yang mungkin muncul**:
- **"Windows has scanned the file system and found no problems"** — Disk baik.
- **"Windows has made corrections to the file system"** — Error ditemukan dan diperbaiki.
- **"Windows found problems with the file system"** — Error tidak bisa diperbaiki otomatis.

#### Kapan Jangan Gunakan CHKDSK

Jangan gunakan CHKDSK jika:
- Disk sudah membuat bunyi klik-klik (tanda kerusakan mekanis).
- Disk tidak terdeteksi di BIOS.
- Data sangat penting dan tidak ada backup (chkdsk bisa membuat situasi lebih buruk).
- Disk terdeteksi sebagai RAW dan Anda belum membuat image disk.

Dalam kasus di atas, gunakan tool recovery data profesional atau hubungi jasa recovery.

---

### 6. Perbaikan dengan Command Prompt bawaan Windows

Selain CHKDSK, ada beberapa command bawaan Windows yang bisa membantu memperbaiki file corrupt.

#### SFC (System File Checker)

SFC memperbaiki file sistem Windows yang korup. Jika file sistem korup, aplikasi bawaan Windows mungkin tidak bisa membuka file dengan benar.

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
sfc /scannow
```

3. Tunggu hingga selesai.
4. Jika ditemukan file korup, SFC akan mencoba memperbaikinya.
5. Restart PC.

#### DISM (Deployment Image Servicing and Management)

DISM memperbaiki image Windows yang menjadi sumber SFC.

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
DISM /Online /Cleanup-Image /RestoreHealth
```

3. Tunggu hingga selesai (10-20 menit).
4. Jalankan SFC setelah DISM selesai.
5. Restart PC.

#### ATTRIB (Mengembalikan File yang Disembunyikan Virus)

Virus sering menyembunyikan file dengan mengubah atribut. Gunakan ATTRIB untuk mengembalikan:

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
attrib -h -r -s /s /d X:\*.*
```
   Ganti `X:` dengan huruf drive.

3. Tunggu hingga selesai.
4. Cek apakah file yang hilang muncul kembali.

#### ICACLS (Reset File Permissions)

Jika file tidak bisa dibuka karena permission rusak:

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
icacls X:\* /reset /t /c
```
   Ganti `X:` dengan huruf drive.

3. Tunggu hingga selesai.
4. Cek apakah file bisa dibuka.

---

### 7. Gunakan Windows File Recovery

Windows File Recovery adalah tool resmi dari Microsoft yang tersedia untuk Windows 10 (build 2004+) dan Windows 11.

#### Cara Menggunakan Windows File Recovery

1. Download dari Microsoft Store (cari "Windows File Recovery").
2. Install aplikasi.
3. Buka **Command Prompt as Administrator**.
4. Jalankan perintah dasar:
```cmd
winfr source-drive: destination-drive: [/mode] [/switches]
```

Contoh:
```cmd
winfr C: D: /regular /n *.jpg
```
Perintah ini akan memulihkan semua file JPG dari drive C: ke drive D:.

#### Mode Recovery

**Regular Mode** (default):
- Cepat, untuk file yang baru dihapus.
- Mempertahankan nama file dan struktur folder.
- Hanya untuk filesystem NTFS.

```cmd
winfr C: D: /regular /n *.docx
```

**Extensive Mode**:
- Lebih menyeluruh, untuk file yang sudah lama dihapus atau filesystem rusak.
- Mendukung NTFS, FAT, exFAT, dan ReFS.
- Lebih lambat.

```cmd
winfr C: D: /extensive /n *.jpg
```

#### Switches

| Switch | Fungsi |
|--------|--------|
| `/n <filter>` | Filter file berdasarkan nama, ekstensi, atau path |
| `/y` | Jangan tanya konfirmasi |
| `/u` | Recovery file tanpa overwrite yang ada |
| `/m` | Skip file dengan ukuran 0 |

Contoh penggunaan switch:

Recovery semua file di folder tertentu:
```cmd
winfr C: D: /regular /n \Users\Username\Documents\
```

Recovery file dengan ekstensi tertentu:
```cmd
winfr C: D: /extensive /n *.pdf /n *.docx
```

Recovery file dengan nama tertentu:
```cmd
winfr C: D: /regular /n *lapangan*
```

#### Tips Menggunakan Windows File Recovery

- Selalu gunakan drive tujuan yang berbeda dari sumber.
- Gunakan mode Regular dulu (lebih cepat), jika tidak ketemu gunakan Extensive.
- Gunakan filter `/n` untuk mempercepat scan.
- Jangan recovery terlalu banyak file sekaligus (bisa gagal).
- Hasil recovery disimpan di folder `Recovery_<tanggal>` di drive tujuan.

---

### 8. Atur backup otomatis ke depannya

Setelah recovery selesai, atur backup otomatis untuk mencegah kehilangan data di masa depan.

#### File History

File History adalah fitur backup bawaan Windows yang secara otomatis backup file di folder tertentu.

**Cara Mengaktifkan File History**:

1. Buka **Settings → System → Storage → Advanced storage settings → Backup options**.
2. Atau: Buka Control Panel → **System and Security → File History**.
3. Pilih drive untuk backup (drive eksternal atau network drive).
4. Klik **Turn on**.
5. File History akan mulai backup file di folder:
   - Documents
   - Music
   - Pictures
   - Videos
   - Desktop
   - Offline Files

6. Untuk menambahkan folder lain, klik **Add folder** di Settings.
7. Untuk mengatur jadwal backup, klik **Advanced settings**:
   - **Save copies of files**: Frekuensi backup (setiap 10 menit, 30 menit, 1 jam, dll).
   - **Keep saved versions**: Berapa lama versi backup disimpan (forever, 1 tahun, 6 bulan, dll).

**Cara Restore File dari File History**:

1. Buka folder tempat file yang ingin di-restore.
2. Klik kanan → **Restore previous versions**.
3. Pilih versi yang ingin di-restore.
4. Klik **Restore** atau **Restore to** (untuk lokasi berbeda).

#### Windows Backup

Windows 11 memiliki fitur Windows Backup yang baru:

1. Buka **Settings → Accounts → Windows backup**.
2. Pilih yang ingin di-backup:
   - **Folders**: Desktop, Documents, Pictures.
   - **Apps**: List aplikasi yang terinstall.
   - **Credentials**: Password dan login info.
   - **Settings**: Pengaturan Windows.

3. Klik **Back up**.
4. Data akan di-backup ke OneDrive.

#### OneDrive Backup

OneDrive adalah cloud storage dari Microsoft yang terintegrasi dengan Windows:

1. Buka **Settings → System → Storage → Advanced storage settings → Backup options**.
2. Atau buka aplikasi OneDrive → Settings.
3. Buka tab **Backup**.
4. Klik **Manage backup**.
5. Pilih folder yang ingin di-backup:
   - Desktop
   - Documents
   - Pictures

6. Klik **Start backup**.
7. File di folder tersebut akan otomatis sync ke OneDrive.

**Kelebihan OneDrive**:
- 5 GB gratis (100 GB dengan Microsoft 365).
- Sync otomatis.
- Akses dari perangkat apapun.
- Version history (bisa restore versi sebelumnya).
- Personal Vault untuk file sensitif.

#### Google Drive Backup

Alternatif cloud storage:

1. Download dan install Google Drive untuk Desktop.
2. Login dengan akun Google.
3. Pilih folder yang ingin di-backup.
4. File akan otomatis sync ke Google Drive.

**Kelebihan Google Drive**:
- 15 GB gratis (dibagi dengan Gmail dan Google Photos).
- Sync otomatis.
- Akses dari perangkat apapun.
- Version history.

#### Macrium Reflect (Image Backup)

Untuk backup lengkap seluruh disk:

1. Download Macrium Reflect (versi free tersedia).
2. Install dan jalankan.
3. Pilih disk yang ingin di-backup.
4. Klik **Image this disk**.
5. Pilih lokasi penyimpanan image.
6. Klik **Next** dan tunggu proses selesai.

**Kelebihan Image Backup**:
- Backup seluruh disk, termasuk sistem operasi.
- Bisa restore seluruh disk dalam menit.
- Bisa mount image untuk akses file individual.

---

### 9. Bawa ke jasa data recovery profesional

Jika hardisk berbunyi "klik-klik" atau SSD tidak terdeteksi sama sekali, jangan dipaksa. Bawa ke teknisi recovery (cleanroom) seperti Datapro, Solusi Data, dll.

#### Kapan Harus Bawa ke Profesional?

Bawa ke jasa recovery profesional jika:

1. **HDD berbunyi klik-klik**: Tanda head crash atau kerusakan mekanis. Penggunaan lebih lanjut bisa merusak piringan secara permanen.
2. **HDD tidak berputar**: Motor rusak atau PCB rusak.
3. **SSD tidak terdeteksi**: Controller atau firmware rusak.
4. **Disk tidak terdeteksi di BIOS**: Kerusakan hardware level rendah.
5. **File sangat penting dan tidak ada backup**: Jangan ambil risiko dengan tool DIY.
6. **Disk sudah di-format**: Tool DIY mungkin tidak bisa recovery setelah format.
7. **Disk terkena air atau fisik rusak**: Kerusakan fisik memerlukan cleanroom.
8. **Recovery DIY gagal**: Jika tool recovery tidak menemukan file.
9. **Disk ter-encrypt dan password hilang**: Profesional bisa bypass enkripsi (dengan bukti kepemilikan).
10. **Raid array rusak**: Recovery RAID memerlukan keahlian khusus.

#### Apa yang Dilakukan Jasa Recovery Profesional?

1. **Diagnosa awal**: Teknisi memeriksa kondisi disk dan menentukan jenis kerusakan.
2. **Cleanroom recovery**: Jika kerusakan fisik, disk dibuka di cleanroom (ruangan bebas debu).
3. **Head replacement**: Jika head rusak, diganti dengan head dari disk donor yang sama.
4. **PCB replacement**: Jika PCB rusak, diganti atau diperbaiki.
5. **Firmware repair**: Jika firmware rusak, diperbaiki dengan tool khusus.
6. **Data extraction**: Data diekstrak dari disk dengan tool khusus (PC-3000, dll).
7. **File reconstruction**: File yang rusak di-reconstruct semaksimal mungkin.
8. **Delivery**: Data diserahkan ke customer di drive baru.

#### Memilih Jasa Recovery

Saat memilih jasa recovery:

1. **Reputasi**: Cari review dan testimoni dari customer sebelumnya.
2. **Cleanroom**: Pastikan jasa recovery memiliki cleanroom (untuk HDD yang harus dibuka).
3. **No data, no fee**: Banyak jasa recovery yang tidak bayar jika data tidak berhasil di-recovery.
4. **Garansi**: Pastikan ada garansi jika data hasil recovery rusak.
5. **Privacy**: Pastikan jasa recovery menjaga privasi data Anda.
6. **Harga**: Bandingkan harga dari beberapa jasa recovery.
7. **Waktu**: Tanyakan estimasi waktu recovery.
8. **Experience**: Pilih jasa recovery dengan pengalaman minimal 5 tahun.

#### Estimasi Biaya Recovery Profesional

Biaya recovery bervariasi tergantung tingkat kerusakan:

**Recovery Software Level** (logical damage):
- Rp 500.000 - Rp 2.000.000
- File dihapus, diformat, filesystem rusak.

**Recovery Hardware Level** (physical damage):
- Rp 2.000.000 - Rp 10.000.000+
- Head rusak, PCB rusak, motor rusak.

**Recovery Cleanroom Level** (complex physical damage):
- Rp 5.000.000 - Rp 20.000.000+
- Piringan tergores, water damage, fire damage.

**Recovery RAID Level**:
- Rp 5.000.000 - Rp 25.000.000+
- RAID array rusak, multiple disk failure.

---

## Tools Recovery yang Direkomendasikan

### Tools Gratis

| Tool | Platform | Kelebihan | Kekurangan |
|------|----------|----------|-----------|
| Recuva | Windows | Mudah digunakan, gratis | Tidak terlalu menyeluruh |
| PhotoRec | Win/Mac/Linux | Ampuh untuk foto/video, open-source | Interface text-based, tidak ada nama file |
| TestDisk | Win/Mac/Linux | Memperbaiki partition table, open-source | Berisiko jika salah konfigurasi |
| Windows File Recovery | Windows 10/11 | Resmi dari Microsoft | Command-line, terbatas |
| Puran File Recovery | Windows | Gratis, mendukung banyak format | Tidak diupdate lagi |

### Tools Commercial

| Tool | Platform | Harga | Kelebihan |
|------|----------|-------|-----------|
| EaseUS Data Recovery | Win/Mac | $69.95+/tahun | User-friendly, powerful |
| Disk Drill | Win/Mac | $89.00+/tahun | Interface menarik, banyak fitur |
| Stellar Data Recovery | Win/Mac | $49.99+/tahun | Mendukung banyak format |
| R-Studio | Win/Mac/Linux | $49.99+ | Profesional, powerful |
| GetDataBack | Windows | $79+ | Ampuh untuk filesystem rusak |
| Ontrack EasyRecovery | Win/Mac | $49.95+ | Banyak fitur, enterprise |

### Tools untuk Format File Tertentu

**Foto**:
- **JPEGsnoop**: Analisis dan repair file JPEG.
- **PixRecovery**: Repair file JPEG, GIF, PNG.
- **Stellar Photo Recovery**: Khusus foto dan video.

**Video**:
- **VLC Media Player**: Bisa repair file video AVI dan MP4.
- **Untrunc**: Repair file MP4 yang terpotong.
- **Meteorite**: Repair file MKV.

**Dokumen**:
- **Stellar Repair for Word/Excel/PowerPoint**: Repair dokumen Office.
- **DataNumen Office Repair**: Repair dokumen Office.
- **Kernel for Word/Excel/PowerPoint**: Repair dokumen Office.

**Archive**:
- **WinRAR**: Fitur repair untuk file RAR.
- **7-Zip**: Bisa ekstrak file ZIP yang sebagian rusak.
- **DiskInternals ZIP Repair**: Repair file ZIP.

---

## Tips Pencegahan

### 1. Terapkan Aturan 3-2-1

Aturan 3-2-1 adalah standar emas backup data:

- **3** salinan data (1 original + 2 backup).
- **2** media berbeda (misalnya HDD + cloud, atau HDD + SSD).
- **1** copy offsite (di lokasi berbeda, idealnya cloud).

**Contoh implementasi**:
- Original: File di PC (HDD internal).
- Backup 1: Copy di SSD eksternal.
- Backup 2: Copy di Google Drive/OneDrive.

Dengan aturan ini, kehilangan data hampir tidak mungkin terjadi.

### 2. Gunakan Storage Merek Terpercaya

Tidak semua storage dibuat sama. Pilih merek yang terpercaya:

**Flashdisk**:
- SanDisk (Ultra, Extreme)
- Samsung (BAR Plus, FIT Plus)
- Kingston (DataTraveler)
- Lexar

**SD Card**:
- SanDisk (Extreme Pro, Ultra)
- Samsung (EVO Select, PRO Plus)
- Lexar (Professional)
- Kingston (Canvas)

**HDD**:
- Western Digital (Blue, Red, Black)
- Seagate (Barracuda, IronWolf)
- Toshiba

**SSD**:
- Samsung (870 EVO, 980 PRO)
- Western Digital (Blue, Black)
- Crucial (MX500, P5)
- Kingston (A2000, KC3000)

Hindari merek tidak dikenal atau terlalu murah — biasanya menggunakan chip NAND kualitas rendah dengan umur pakai singkat.

### 3. Jangan Cabut Storage Tanpa Safely Remove

Safely Remove memastikan semua proses tulis selesai sebelum disk dicabut:

1. Klik ikon USB di system tray (pojok kanan bawah).
2. Pilih storage yang ingin dicabut.
3. Tunggu hingga muncul notifikasi "Safe to remove hardware".
4. Cabut storage.

Jika Safely Remove tidak bisa (file masih digunakan):
1. Tutup semua aplikasi yang mungkin menggunakan file di storage.
2. Buka **Disk Management** → klik kanan disk → **Eject**.
3. Jika masih tidak bisa, gunakan **Process Explorer** untuk mencari proses yang mengunci file.
4. Jika terpaksa, cabut langsung — tapi risiko file corrupt lebih tinggi.

### 4. Aktifkan Enkripsi Cadangan untuk Data Sensitif

Untuk data sensitif (dokumen keuangan, data pribadi, dll):

- **BitLocker**: Enkripsi bawaan Windows untuk drive internal.
- **BitLocker To Go**: Enkripsi untuk drive eksternal.
- **VeraCrypt**: Open-source, gratis, mendukung banyak platform.
- **7-Zip**: Kompresi dengan enkripsi AES-256.

Dengan enkripsi, bahkan jika storage hilang atau dicuri, data tidak bisa diakses tanpa password.

### 5. Gunakan UPS untuk Mencegah Power Failure

UPS (Uninterruptible Power Supply) mencegah file corrupt akibat pemaduan listrik:

- UPS memberikan power sementara saat listrik padam, memberi waktu untuk save dan shutdown.
- UPS melindungi dari power surge yang bisa merusak hardware.
- Pilih UPS dengan kapasitas yang sesuai dengan kebutuhan.
- Test UPS secara berkala untuk memastikan baterai masih berfungsi.

### 6. Scan Virus Secara Berkala

Virus dan malware bisa menyebabkan file corrupt:

- Aktifkan Windows Defender (bawaan Windows 11).
- Lakukan full scan secara berkala (minimal sebulan sekali).
- Gunakan Malwarebytes untuk scan malware tambahan.
- Jangan download file dari sumber tidak terpercaya.
- Jangan klik link mencurigakan di email.

### 7. Update Windows dan Driver Secara Berkala

Update Windows dan driver memperbaiki bug yang bisa menyebabkan file corrupt:

- Aktifkan Windows Update otomatis.
- Update driver dari vendor resmi.
- Restart PC setelah update.
- Jangan hard shutdown saat update berlangsung.

### 8. Monitor Kesehatan Disk

Cek kesehatan disk secara berkala:

- Gunakan **CrystalDiskInfo** untuk cek S.M.A.R.T status.
- Jika status "Caution", segera backup data.
- Jika status "Bad", ganti disk secepatnya.
- Perhatikan atribut S.M.A.R.T:
  - **Reallocated Sectors Count**: Jika > 0, disk mulai rusak.
  - **Current Pending Sector Count**: Sector yang menunggu realokasi.
  - **Uncorrectable Sector Count**: Sector yang tidak bisa diperbaiki.
  - **Power On Hours**: Total jam penggunaan.
  - **Total Host Writes**: Total data yang ditulis ke disk (untuk SSD).

### 9. Hindari Mengisi Storage Sampai Penuh

Storage yang terlalu penuh bisa menyebabkan masalah:

- HDD: Head harus bergerak lebih banyak untuk menulis, meningkatkan risiko kerusakan.
- SSD: Wear leveling tidak optimal, mengurangi umur SSD.
- Flashdisk/SD Card: Sama seperti SSD, wear leveling tidak optimal.

Saran:
- HDD: Jangan isi lebih dari 80-90%.
- SSD: Jangan isi lebih dari 75-85%.
- Flashdisk/SD Card: Jangan isi lebih dari 85-90%.

### 10. Ganti Storage Sebelum Terlalu Tua

Semua storage memiliki umur pakai:

- HDD: 3-5 tahun.
- SSD: 5-10 tahun (tergantung TBW).
- Flashdisk: 5-10 tahun (tergantung penggunaan).
- SD Card: 5-10 tahun (tergantung penggunaan).

Ganti storage sebelum mencapai akhir umur pakai, jangan tunggu sampai rusak. Jika storage sudah lebih dari 3 tahun dan mulai menunjukkan tanda-tanda masalah (lambat, file corrupt, bad sector), segera ganti.

---

## FAQ

### Q: Apakah file corrupt bisa dipulihkan?

Tergantung tingkat kerusakan. Jika kerusakan hanya pada filesystem (file dianggap sudah dihapus), file masih bisa di-recovery. Jika kerusakan pada data file itu sendiri, recovery mungkin hanya sebagian. Jika kerusakan hardware, perlu jasa recovery profesional.

### Q: Berapa lama proses recovery?

Tergantung ukuran disk, tingkat kerusakan, dan tool yang digunakan:
- Flashdisk 16 GB: 30 menit - 2 jam.
- HDD 1 TB: 2-8 jam.
- HDD 4 TB: 8-24 jam.
- SSD 1 TB: 1-4 jam.
- Deep scan: 2-3 kali lebih lama dari quick scan.

### Q: Apakah file yang sudah di-format bisa di-recovery?

Ya, jika format yang dilakukan adalah quick format. Quick format hanya menghapus filesystem table, tidak menghapus data. Gunakan tool recovery seperti Recuva atau PhotoRec. Jika full format (format yang menulis ke seluruh disk), recovery sangat sulit.

### Q: Apakah file yang sudah lama dihapus bisa di-recovery?

Kemungkinan kecil. Semakin lama file dihapus, semakin besar kemungkinan area disk tempat file tersebut sudah ditimpa dengan file baru. Gunakan deep scan untuk hasil terbaik.

### Q: Apakah recovery bisa dilakukan di Mac untuk disk Windows?

Ya. Tool seperti PhotoRec dan TestDisk berjalan di Mac. Beberapa tool commercial juga mendukung Mac. Namun, untuk filesystem NTFS, tool di Windows biasanya lebih efektif.

### Q: Apakah saya perlu membuka HDD untuk recovery?

TIDAK! Membuka HDD di luar cleanroom akan merusak piringan secara permanen karena debu. HDD hanya boleh dibuka di cleanroom oleh teknisi recovery profesional.

### Q: Apakah recovery bisa dilakukan di HP?

Ada beberapa aplikasi recovery untuk Android (seperti DiskDigger), tapi kemampuannya terbatas. Untuk hasil terbaik, cabut SD card dan gunakan PC dengan tool recovery yang lebih powerful.

### Q: Berapa biaya recovery profesional?

Bervariasi tergantung tingkat kerusakan:
- Logical damage: Rp 500.000 - Rp 2.000.000.
- Physical damage: Rp 2.000.000 - Rp 10.000.000+.
- Cleanroom recovery: Rp 5.000.000 - Rp 20.000.000+.

### Q: Apakah jasa recovery menjamin data bisa dikembalikan?

Tidak ada jaminan 100%. Banyak jasa recovery yang menerapkan "no data, no fee" — jika data tidak berhasil di-recovery, Anda tidak perlu bayar. Tapi jika data berhasil di-recovery sebagian, Anda tetap perlu bayar.

### Q: Apakah file yang di-encrypt ransomware bisa di-recovery?

Jika ada tool dekripsi yang tersedia (cek [NoMoreRansom.org](https://www.nomoreransom.org)), file bisa di-decrypt. Jika tidak, satu-satunya harapan adalah backup. Jangan bayar tebusan karena tidak ada jaminan file akan dikembalikan.

### Q: Apakah recovery bisa menyebabkan kerusakan lebih lanjut?

Jika dilakukan dengan benar (stop pemakaian media, gunakan tool terpercaya, simpan hasil ke drive lain), recovery aman. Tapi jika Anda terus menggunakan disk yang bermasalah atau menggunakan tool yang menulis ke disk sumber, bisa memperburuk kerusakan.

### Q: Apakah saya bisa recovery file dari HDD yang sudah di-secure erase?

Tidak. Secure erase menghapus seluruh data di SSD dengan mengirim perintah ke controller. Data tidak bisa di-recovery setelah secure erase.

### Q: Apakah chkdsk bisa menyebabkan kehilangan data?

CHKDSK bisa menyebabkan kehilangan data dalam kasus tertentu:
- Jika filesystem rusak parah, CHKDSK bisa "memperbaiki" dengan menghapus file yang referensinya rusak.
- Jika ada bad sector, data di sector tersebut bisa hilang.
- Jika MFT rusak, CHKDSK bisa tidak bisa memperbaiki dan membuat situasi lebih buruk.

Selalu backup data sebelum CHKDSK jika memungkinkan.

### Q: Apakah ada cara untuk memperbaiki file yang corrupt tanpa tool recovery?

Untuk beberapa jenis file, ada tool repair khusus:
- **Video**: VLC Media Player bisa repair file AVI/MP4 tertentu.
- **Dokumen Office**: Office memiliki fitur "Open and Repair".
- **Archive**: WinRAR dan 7-Zip memiliki fitur repair.
- **Foto**: Beberapa editor foto bisa membuka file yang sebagian rusak.

Tapi untuk kerusakan parah, tool recovery profesional tetap diperlukan.

### Q: Bagaimana cara mencegah file corrupt di masa depan?

- Terapkan aturan backup 3-2-1.
- Gunakan UPS untuk mencegah power failure.
- Jangan cabut storage tanpa Safely Remove.
- Update Windows dan driver secara berkala.
- Scan virus secara teratur.
- Monitor kesehatan disk.
- Ganti storage sebelum terlalu tua.
- Jangan isi storage sampai penuh.

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

### Tanda-Tanda Kerusakan Hardware

Segera bawa ke teknisi jika:

1. **HDD berbunyi klik-klik**: Tanda head crash atau kerusakan mekanis. Segera matikan dan bawa ke jasa recovery.
2. **HDD tidak berputar**: Motor rusak atau PCB rusak.
3. **SSD tidak terdeteksi sama sekali**: Controller atau firmware rusak.
4. **Disk tidak terdeteksi di BIOS**: Kerusakan hardware level rendah.
5. **Disk terdeteksi sebagai 0 bytes**: Firmware rusak atau NAND chip rusak.
6. **Disk sangat lambat**: Bad sector atau controller rusak.
7. **Disk panas berlebih**: Komponen elektronik rusak.
8. **Bau terbakar dari disk**: Komponen terbakar, segera matikan.
9. **Disk terkena air atau fisik rusak**: Bawa ke jasa recovery cleanroom.
10. **Recovery DIY gagal**: Jangan memaksakan, bawa ke profesional.

### Yang Perlu Dibawa ke Service Center

- Disk yang bermasalah (HDD, SSD, flashdisk, SD card).
- Kabel yang digunakan (USB, SATA, dll).
- Keterangan masalah (kapan mulai bermasalah, apa yang terjadi sebelumnya).
- Daftar file penting yang harus di-recovery.
- Bukti pembelian (untuk klaim garansi).
- Drive tujuan untuk menyimpan data hasil recovery.

### Tips Komunikasi dengan Teknisi Recovery

1. **Jelaskan masalah dengan detail**: Kapan masalah mulai, apa yang terjadi sebelumnya, apa yang sudah dicoba.
2. **Sebutkan file penting**: Teknisi akan memprioritaskan file yang Anda sebutkan.
3. **Tanyakan tingkat keberhasilan**: Minta estimasi kemungkinan recovery berhasil.
4. **Minta garansi**: Pastikan ada garansi jika data hasil recovery rusak.
5. **Tanyakan privasi**: Pastikan teknisi menjaga privasi data Anda.
6. **Jangan terima hasil recovery yang tidak lengkap**: Jika file penting tidak ada, tanyakan apakah bisa di-retry.
7. **Minta invoice resmi**: Untuk dokumentasi dan klaim garansi.

---

## Kesimpulan

File corrupt adalah masalah yang hampir semua pengguna komputer pernah alami, tapi sebagian besar kasus bisa diatasi jika ditangani dengan benar. Kunci utama adalah:

1. **Jangan panik**: File corrupt bukan akhir dunia. Sebagian besar file masih bisa di-recovery.
2. **Stop pemakaian media**: Ini adalah langkah paling penting. Setiap penulisan data baru bisa menghapus file yang masih bisa diselamatkan.
3. **Ikuti langkah berurutan**: Mulai dari yang paling sederhana (cek di perangkat lain) hingga yang paling kompleks (jasa recovery profesional).
4. **Backup data**: Selalu backup data penting dengan aturan 3-2-1.
5. **Jangan ragu minta bantuan**: Jika ragu atau file sangat penting, hubungi jasa recovery profesional.

Dengan mengikuti panduan ini, sebagian besar kasus file corrupt dapat diatasi. Namun, jika masalah berlanjut setelah semua langkah dilakukan, jangan memaksakan perbaikan sendiri karena bisa memperburuk kerusakan.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Referensi dan Sumber

1. Microsoft Support — [Windows File Recovery](https://support.microsoft.com/en-us/windows/recover-lost-files-on-windows-10-61efd5cd-3a9b-47de-a0c3-d8bc717a0b91)
2. Microsoft Learn — [CHKDSK](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk)
3. Microsoft Learn — [SFC](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc)
4. Piriform — [Recuva](https://www.ccleaner.com/recuva)
5. CGSecurity — [PhotoRec](https://www.cgsecurity.org/wiki/PhotoRec)
6. CGSecurity — [TestDisk](https://www.cgsecurity.org/wiki/TestDisk)
7. NoMoreRansom — [Decrypt Tools](https://www.nomoreransom.org)
8. Crystal Dew World — [CrystalDiskInfo](https://crystalmark.info/en/software/recommendation/)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows dan recovery data. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus file corrupt, recovery data, dan perbaikan hardware.

### Layanan Riz.Net

Riz.Net menyediakan berbagai layanan komputer profesional:

- **Service Laptop & PC**: Perbaikan hardware dan software untuk semua merek.
- **Instalasi Ulang Windows**: Clean install Windows 10/11 dengan driver lengkap.
- **Data Recovery**: Pemulihan data dari HDD/SSD/flashdisk/SD card yang rusak.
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

_Panduan ini disusun sebagai referensi umum untuk kasus: **Atasi file corrupt tidak bisa dibuka di Windows**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._
