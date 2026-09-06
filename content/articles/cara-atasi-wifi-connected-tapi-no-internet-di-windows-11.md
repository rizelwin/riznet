---
title: "Cara Atasi Wifi Connected Tapi No Internet Di Windows 11"
slug: "cara-atasi-wifi-connected-tapi-no-internet-di-windows-11"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/cara-atasi-wifi-connected-tapi-no-internet-di-windows-11.webp"
author: "Rizelwinhaner"
readingTime: 15
canonicalUrl: "https://riznetofficial.com/cara-atasi-wifi-connected-tapi-no-internet-di-windows-11"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "wifi",
  "connected",
  "tapi",
  "internet",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Cara atasi WiFi connected tapi no internet di Windows 11

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Daftar Isi

1. [Ringkasan Masalah](#ringkasan-masalah)
2. [Apa Itu "WiFi Connected Tapi No Internet"?](#apa-itu-wifi-connected-tapi-no-internet)
3. [Kemungkinan Penyebab](#kemungkinan-penyebab)
4. [Gejala Umum Masalah](#gejala-umum-masalah)
5. [Skenario Umum Munculnya Masalah](#skenario-umum-munculnya-masalah)
6. [Persiapan Sebelum Memulai Perbaikan](#persiapan-sebelum-memulai-perbaikan)
7. [Langkah Solusi (Berurutan)](#langkah-solusi-berurutan)
   - 1. Restart modem dan router
   - 2. Lupakan dan sambungkan ulang WiFi
   - 3. Restart PC
   - 4. Reset TCP/IP & Winsock
   - 5. Ganti DNS ke Cloudflare/Google
   - 6. Update / reinstall driver WiFi
   - 7. Nonaktifkan VPN / Proxy
   - 8. Nonaktifkan IPv6
   - 9. Nonaktifkan antivirus dan firewall sementara
   - 10. Cek di perangkat lain
   - 11. Perbarui tanggal dan waktu sistem
   - 12. Clear browser cache dan cookies
   - 13. Reset WinHTTP proxy
   - 14. Network reset total
8. [Cara Diagnosa dengan Command Prompt](#cara-diagnosa-dengan-command-prompt)
9. [Cara Cek di Event Viewer](#cara-cek-di-event-viewer)
10. [Tips Pencegahan](#tips-pencegahan)
11. [FAQ](#faq)
12. [Kapan Harus ke Teknisi?](#kapan-harus-ke-teknisi)
13. [Kesimpulan](#kesimpulan)

---

## Ringkasan Masalah

Masalah jaringan biasanya berasal dari driver adapter, konfigurasi DNS/IP, cache browser, atau perangkat router. Selesaikan dari sisi PC dulu, baru router.

"WiFi connected tapi no internet" adalah salah satu masalah jaringan paling frustrating di Windows 11. Anda bisa melihat ikon WiFi terhubung di taskbar, tapi saat mencoba browsing, website tidak bisa dibuka. Atau, muncul pesan "No internet, secured" di bawah nama WiFi. Atau, ikon WiFi menampilkan tanda seru kuning.

Masalah ini berbeda dari "WiFi tidak mau connect" — di sini, WiFi berhasil connect, tapi tidak ada akses internet. Ini menunjukkan masalah ada di lapisan yang lebih dalam: DNS, IP routing, firewall, atau ISP.

Panduan ini akan membantu Anda mendiagnosis dan memperbaiki masalah "WiFi connected tapi no internet" di Windows 11, mulai dari langkah sederhana hingga perbaikan lanjutan.

---

## Apa Itu "WiFi Connected Tapi No Internet"?

"WiFi connected tapi no internet" adalah kondisi di mana Windows berhasil terhubung ke jaringan WiFi (router), tapi tidak bisa mengakses internet. Windows menampilkan pesan "No internet" atau "No internet, secured" di Settings → Network & Internet → WiFi.

### Bagaimana Windows Mendeteksi "No Internet"

Windows 11 secara aktif mengecek koneksi internet dengan melakukan:

1. **Network Connectivity Test (NCSI)**: Windows mencoba akses `www.msftconnecttest.com` dan `www.msftncsi.com`.
2. **DNS Resolution Test**: Windows mencoba resolve `dns.msftncsi.com`.
3. **HTTP Request Test**: Windows mengirim HTTP request ke `www.msftconnecttest.com/connecttest.txt` dan mengecek responsenya.

Jika salah satu test gagal, Windows menampilkan "No internet".

### Lapisan Koneksi Internet

Koneksi internet melibatkan beberapa lapisan:

1. **Physical Layer**: Koneksi fisik ke router via WiFi.
2. **Data Link Layer**: MAC address dan frame WiFi.
3. **Network Layer**: IP address dan routing.
4. **Transport Layer**: TCP/UDP port.
5. **Application Layer**: DNS, HTTP, HTTPS.

Jika lapisan 1-2 berhasil (WiFi connected) tapi lapisan 3-5 gagal, muncul "WiFi connected tapi no internet".

### Penyebab per Lapisan

| Lapisan | Penyebab Gagal |
|---------|----------------|
| Physical | Router mati, kabel putus |
| Data Link | MAC filter, WiFi channel padat |
| Network | IP conflict, DHCP gagal, routing salah |
| Transport | Firewall block port, VPN bermasalah |
| Application | DNS gagal, proxy salah, SSL error |

---

## Kemungkinan Penyebab

### 1. Driver WiFi Adapter Bermasalah

Driver WiFi adapter yang bermasalah bisa menyebabkan koneksi tidak stabil:
- Driver usang yang tidak kompatibel dengan Windows 11 terbaru.
- Driver yang korup setelah update.
- Driver tidak resmi dari vendor yang tidak dikenal.
- Konflik driver dengan komponen jaringan lain.

### 2. Konfigurasi DNS / IP Keliru

DNS (Domain Name System) yang bermasalah bisa menyebabkan "no internet":
- DNS server ISP lambat atau tidak responsif.
- DNS cache berisi entry yang korup atau kedaluwarsa.
- Konfigurasi IP statis yang salah.
- IPv6 konflik dengan IPv4.
- DNS over HTTPS (DoH) bermasalah.

### 3. Router/Modem Bermasalah

Router atau modem yang bermasalah:
- Firmware router usang atau bug.
- Router overheating.
- Konfigurasi router yang salah (firewall terlalu ketat).
- Port forwarding yang mengganggu koneksi.
- DHCP pool penuh (tidak ada IP tersedia).
- Router tidak bisa connect ke ISP.

### 4. Konflik IP / Cache Jaringan

- IP conflict di jaringan lokal.
- ARP cache berisi entry yang korup.
- NetBIOS cache bermasalah.
- Winsock catalog korup.
- TCP/IP stack rusak.

### 5. Firewall atau VPN Menghambat

- Windows Firewall memblokir koneksi.
- Antivirus firewall terlalu ketat.
- VPN dengan konfigurasi yang salah.
- Proxy server yang bermasalah.
- SSL inspection oleh antivirus pihak ketiga.

### 6. Browser Bermasalah

- Browser cache berisi data korup.
- Cookie yang korup.
- Extension browser yang mengganggu koneksi.
- Browser usang yang tidak mendukung TLS terbaru.
- Konfigurasi browser yang salah.

### 7. Tanggal dan Waktu Sistem Salah

Tanggal dan waktu yang salah di PC bisa menyebabkan browser menganggap sertifikat SSL kedaluwarsa atau belum berlaku:
- Tanggal PC mundur ke belakang.
- Tanggal PC maju ke depan.
- Time zone salah.
- NTP (Network Time Protocol) tidak berfungsi.

### 8. Antivirus Pihak Ketiga

Antivirus pihak ketiga yang melakukan SSL/HTTPS scanning:
- Antivirus menginstall root certificate sendiri.
- Antivirus melakukan man-in-the-middle pada koneksi SSL.
- Root certificate antivirus korup.

### 9. OS atau Browser Usang

Sistem operasi atau browser yang usang:
- Windows 11 versi lama.
- Browser versi lama.
- Root certificate store yang usang.
- Cipher suite yang usang.

### 10. ISP Bermasalah

- ISP down.
- ISP throttling.
- ISP DNS bermasalah.
- ISP routing bermasalah.

### 11. Windows Update Bermasalah

Update Windows yang gagal bisa menyebabkan masalah jaringan:
- Update driver WiFi yang tidak kompatibel.
- Update komponen jaringan yang bug.
- Update yang setengah selesai.

### 12. Network Profile Salah

Windows 11 mengelompokkan jaringan sebagai Public atau Private. Jika profile salah, firewall bisa memblokir koneksi:
- Jaringan di-set sebagai Public (firewall ketat).
- Seharusnya di-set sebagai Private (firewall longgar).

---

## Gejala Umum Masalah

### Gejala di Taskbar

- Ikon WiFi menampilkan tanda seru kuning.
- Ikon WiFi menampilkan "No internet".
- Ikon WiFi menampilkan "No internet, secured".
- Ikon globe dengan tanda silang.

### Gejala di Settings

- Settings → Network & Internet → WiFi: "No internet".
- Settings → Network & Internet → Status: "No internet access".
- Settings → Network & Internet → Status: "IPv4 connectivity: No internet".
- Settings → Network & Internet → Status: "IPv6 connectivity: No internet".

### Gejala di Browser

- Browser menampilkan "ERR_NAME_NOT_RESOLVED".
- Browser menampilkan "ERR_CONNECTION_REFUSED".
- Browser menampilkan "ERR_CONNECTION_TIMED_OUT".
- Browser menampilkan "ERR_PROXY_CONNECTION_FAILED".
- Website loading lama atau timeout.

### Gejala di Aplikasi

- Microsoft Store tidak bisa download.
- Windows Update gagal.
- Email client tidak bisa sync.
- Game online tidak bisa connect.
- VPN tidak bisa connect.

### Gejala di Command Prompt

- `ping 8.8.8.8` gagal (no internet).
- `ping google.com` gagal (DNS bermasalah).
- `nslookup google.com` gagal (DNS bermasalah).
- `tracert 8.8.8.8` gagal di hop pertama (routing bermasalah).

### Gejala di Perangkat Lain

- Perangkat lain juga "no internet" → masalah di router atau ISP.
- Perangkat lain bisa internet → masalah di PC ini.

---

## Skenario Umum Munculnya Masalah

### Skenario 1: Setelah Update Windows

Setelah update Windows 11, WiFi connect tapi no internet. Sebelum update, internet berfungsi normal.

**Penyebab umum**: Update mengubah driver WiFi atau konfigurasi jaringan yang menyebabkan masalah.

### Skenario 2: Setelah Ganti Router

Ganti router baru, WiFi connect tapi no internet. Padahal perangkat lain bisa internet.

**Penyebab umum**: Router baru menggunakan DHCP range atau DNS yang berbeda.

### Skenario 3: Setelah Install VPN

Install VPN, WiFi connect tapi no internet. Setelah uninstall VPN, internet kembali normal.

**Penyebab umum**: VPN mengubah konfigurasi DNS atau proxy yang tidak di-reset setelah VPN dimatikan.

### Skenario 4: Setelah Install Antivirus

Install antivirus pihak ketiga, WiFi connect tapi no internet.

**Penyebab umum**: Antivirus melakukan SSL scanning atau firewall yang terlalu ketat.

### Skenario 5: Setelah Reset Router

Reset router ke pengaturan default, WiFi connect tapi no internet.

**Penyebab umum**: Router belum dikonfigurasi dengan benar setelah reset (ISP setting, DNS, dll.).

### Skenario 6: Intermittent (Kadang Ada Internet, Kadang Tidak)

WiFi connect, tapi internet kadang ada, kadang tidak. Tidak ada pola yang jelas.

**Penyebab umum**: Koneksi tidak stabil, DNS tidak konsisten, atau router overheating.

### Skenario 7: Hanya di Satu WiFi

WiFi connect tapi no internet hanya di satu WiFi tertentu. Di WiFi lain, internet berfungsi normal.

**Penyebab umum**: Masalah di router tersebut (DNS, DHCP, firewall).

### Skenario 8: Hanya di Satu PC

WiFi connect tapi no internet hanya di satu PC. Perangkat lain di jaringan yang sama bisa internet.

**Penyebab umum**: Masalah di PC tersebut (driver, DNS, firewall, proxy).

---

## Persiapan Sebelum Memulai Perbaikan

### 1. Identifikasi Sumber Masalah

Sebelum mulai, identifikasi apakah masalah ada di PC atau router:

1. **Coba buka website di perangkat lain** (HP, tablet, PC lain) yang terhubung ke WiFi yang sama.
   - Jika perangkat lain juga "no internet": Masalah di router atau ISP.
   - Jika perangkat lain bisa internet: Masalah di PC.

2. **Coba hubungkan PC ke WiFi lain** (hotspot HP, WiFi kantor, dll.).
   - Jika PC bisa internet di WiFi lain: Masalah di router.
   - Jika PC juga "no internet" di WiFi lain: Masalah di PC.

3. **Coba hubungkan PC via kabel Ethernet** (jika memungkinkan).
   - Jika Ethernet bisa internet: Masalah di WiFi adapter.
   - Jika Ethernet juga "no internet": Masalah di konfigurasi jaringan PC.

### 2. Catat Informasi Masalah

Catat informasi berikut:
- Kapan masalah mulai muncul.
- Apa yang terjadi sebelum masalah (update, install software, ganti router, dll.).
- Apakah masalah muncul di semua WiFi atau hanya satu.
- Apakah perangkat lain bisa internet di WiFi yang sama.
- Apakah ada pesan error.
- Apakah masalah intermittent atau konstan.

### 3. Siapkan Tools

- **Command Prompt** dengan akses Administrator.
- **Device Manager** untuk update driver.
- **Settings** untuk konfigurasi jaringan.
- **Browser** untuk test internet.
- **Koneksi internet alternatif** (hotspot HP) untuk download driver atau tools.

### 4. Backup Konfigurasi

Sebelum mengubah konfigurasi jaringan:
- Catat pengaturan DNS saat ini.
- Catat pengaturan IP saat ini.
- Catat pengaturan proxy saat ini.
- Catat pengaturan VPN saat ini.

### 5. Catat IP Configuration

Catat IP configuration saat ini untuk referensi:
1. Buka **Command Prompt**.
2. Jalankan:
```cmd
ipconfig /all
```

3. Catat:
   - IP address.
   - Subnet mask.
   - Default gateway.
   - DNS servers.
   - MAC address.

---

## Langkah Solusi (Berurutan)

### 1. Restart modem dan router

Cabut adaptor selama 30 detik lalu colok kembali. Tunggu semua lampu indikator stabil.

#### Mengapa Restart Router Membantu?

Router bekerja terus-menerus tanpa henti. Seiring waktu, router bisa mengalami:
- Memory leak di firmware.
- Tabel routing penuh.
- Cache DNS korup.
- Koneksi ke ISP terputus tanpa reconnection.
- Overheating yang menyebabkan instability.

Restart router membersihkan semua ini dan memberikan fresh start.

#### Cara Restart Router yang Benar

1. Cari tombol power di router.
2. Tekan tombol power untuk mematikan router.
3. Cabut adaptor dari stop kontak.
4. Tunggu 30 detik (ini penting — membiarkan kapasitor di router kosong sepenuhnya).
5. Colok kembali adaptor.
6. Nyalakan router.
7. Tunggu 2-5 menit hingga semua lampu indikator stabil:
   - **Power**: Menyala stabil.
   - **Internet/DSL/WAN**: Menyala stabil (ini penting — jika mati, router tidak bisa connect ke ISP).
   - **WiFi**: Menyala stabil.
   - **LAN**: Menyala jika ada perangkat yang terhubung.

8. Coba browsing di PC.

#### Jika Lampu Internet Tidak Menyala

Jika lampu Internet/DSL/WAN tidak menyala setelah restart:
- Router tidak bisa connect ke ISP.
- Cek kabel dari modem ke router.
- Cek kabel dari modem ke telepon/coaxial.
- Hubungi ISP untuk cek outage.

---

### 2. Lupakan dan sambungkan ulang WiFi

**Settings → Network & Internet → WiFi → Manage known networks → Forget**, lalu connect ulang dengan password.

#### Mengapa Forget Network Membantu?

Saat Windows connect ke WiFi, Windows menyimpan:
- SSID (nama WiFi).
- Password.
- Tipe enkripsi.
- Pengaturan IP (DHCP atau statis).
- Pengaturan proxy.
- Certificate WiFi (jika menggunakan WPA-Enterprise).

Jika ada pengaturan yang korup atau berubah, Windows mungkin tidak bisa connect dengan benar. Forget network menghapus semua pengaturan dan memulai dari awal.

#### Cara Forget WiFi Network

**Via Settings:**

1. Buka **Settings → Network & Internet → WiFi**.
2. Klik **Manage known networks**.
3. Cari WiFi yang bermasalah.
4. Klik **Forget**.

**Via Command Prompt:**

1. Buka Command Prompt.
2. Lihat daftar profil WiFi:
```cmd
netsh wlan show profiles
```

3. Hapus profil:
```cmd
netsh wlan delete profile name="NamaWiFi"
```

#### Sambungkan Ulang WiFi

1. Klik ikon WiFi di system tray.
2. Pilih WiFi yang ingin disambungkan.
3. Klik **Connect**.
4. Masukkan password.
5. Tunggu hingga terhubung.
6. Coba browsing.

---

### 3. Restart PC

Restart PC setelah restart router dan forget WiFi.

#### Mengapa Restart PC Membantu?

Restart PC membersihkan:
- Memory (RAM).
- Cache sementara.
- Service yang crash.
- Proses background yang bermasalah.
- Network adapter state.

#### Cara Restart PC

1. Klik **Start → Power → Restart** (bukan Shutdown, lalu nyalakan lagi).
2. Tunggu hingga PC menyala kembali.
3. Coba browsing.

> **Catatan**: Pilih **Restart**, bukan **Shutdown**. Pada Windows 11, fitur "Fast Startup" membuat Shutdown tidak benar-benar mematikan sistem sepenuhnya, sedangkan Restart melakukannya.

---

### 4. Reset TCP/IP & Winsock

Command Prompt (Admin):
```cmd
netsh winsock reset
netsh int ip reset
ipconfig /release
ipconfig /renew
ipconfig /flushdns
```
Restart PC.

#### Mengapa Reset TCP/IP & Winsock Membantu?

**Winsock** (Windows Sockets) adalah API yang mengelola koneksi jaringan di Windows. Winsock catalog bisa korup karena:
- Install/uninstall software jaringan.
- Malware.
- Konflik driver.
- Update Windows yang gagal.

**TCP/IP stack** adalah implementasi protokol TCP/IP di Windows. TCP/IP stack bisa rusak karena:
- Konfigurasi yang salah.
- Registry yang korup.
- Driver jaringan yang bug.

Reset Winsock dan TCP/IP mengembalikan konfigurasi ke default.

#### Perintah Reset Lengkap

1. Buka **Command Prompt as Administrator**.

2. Reset Winsock:
```cmd
netsh winsock reset
```

3. Reset TCP/IP:
```cmd
netsh int ip reset
```

4. Reset IPv6:
```cmd
netsh int ipv6 reset
```

5. Reset WinHTTP proxy:
```cmd
netsh winhttp reset proxy
```

6. Release dan renew IP:
```cmd
ipconfig /release
ipconfig /renew
```

7. Flush DNS cache:
```cmd
ipconfig /flushdns
```

8. Reset ARP cache:
```cmd
netsh interface ip delete arpcache
```

9. Reset NetBIOS:
```cmd
nbtstat -R
nbtstat -RR
```

10. Restart PC.

#### Setelah Reset

Setelah restart, PC akan mendapatkan IP baru dari DHCP. Jika Anda menggunakan IP statis, Anda perlu mengatur ulang IP statis setelah reset.

---

### 5. Ganti DNS ke Cloudflare/Google

**Network Adapter → Properties → IPv4 → Use the following DNS**:
- Preferred: `1.1.1.1` (atau `8.8.8.8`)
- Alternate: `1.0.0.1` (atau `8.8.4.4`)

#### Mengapa Ganti DNS Membantu?

DNS server ISP sering bermasalah:
- Lambat (resolusi domain memakan waktu lama).
- Tidak konsisten (kadang berhasil, kadang gagal).
- Memblokir website tertentu.
- Tidak mendukung DNSSEC.
- Tidak mendukung DNS over HTTPS (DoH).

DNS alternatif seperti Cloudflare dan Google lebih cepat, lebih andal, dan lebih aman.

#### DNS Alternatif yang Direkomendasikan

| Provider | Preferred DNS | Alternate DNS | Kelebihan |
|----------|---------------|---------------|-----------|
| Cloudflare | 1.1.1.1 | 1.0.0.1 | Tercepat, privacy-first |
| Google | 8.8.8.8 | 8.8.4.4 | Andal, global |
| Quad9 | 9.9.9.9 | 149.112.112.112 | Security-focused, blokir malware |
| OpenDNS | 208.67.222.222 | 208.67.220.220 | Family filter, parental control |
| AdGuard | 94.140.14.14 | 94.140.15.15 | Blokir iklan dan tracker |

#### Cara Mengganti DNS

**Via Settings (Windows 11):**

1. Buka **Settings → Network & Internet**.
2. Pilih **WiFi** atau **Ethernet** (tergantung koneksi).
3. Klik **Hardware properties**.
4. Klik **DNS server assignment → Edit**.
5. Pilih **Manual**.
6. Aktifkan **IPv4**.
7. Masukkan:
   - Preferred DNS: `1.1.1.1`
   - Alternate DNS: `1.0.0.1`

8. Klik **Save**.

**Via Control Panel:**

1. Buka **Control Panel → Network and Internet → Network and Sharing Center**.
2. Klik **Change adapter settings**.
3. Klik kanan adapter → **Properties**.
4. Pilih **Internet Protocol Version 4 (TCP/IPv4)** → **Properties**.
5. Pilih **Use the following DNS server addresses**.
6. Masukkan:
   - Preferred DNS: `1.1.1.1`
   - Alternate DNS: `1.0.0.1`

7. Klik **OK**.

**Via Command Prompt:**

```cmd
netsh interface ip set dns name="WiFi" static 1.1.1.1
netsh interface ip add dns name="WiFi" 1.0.0.1 index=2
```

(Ganti "WiFi" dengan nama adapter Anda)

#### Aktifkan DNS over HTTPS (DoH)

DNS over HTTPS mengenkripsi query DNS, mencegah penyadapan:

1. Buka **Settings → Network & Internet**.
2. Pilih **WiFi** atau **Ethernet**.
3. Klik **Hardware properties**.
4. Klik **DNS server assignment → Edit**.
5. Pilih **Manual**.
6. Aktifkan **IPv4**.
7. Masukkan DNS dan pilih **Encryption: Encrypted only (DNS over HTTPS)**.
8. Klik **Save**.

---

### 6. Update / reinstall driver WiFi

**Device Manager → Network adapters → klik kanan adapter WiFi → Uninstall device → centang 'Delete the driver software'** → restart, Windows akan reinstall otomatis.

#### Mengapa Update/Reinstall Driver Membantu?

Driver WiFi adapter mengelola komunikasi antara Windows dan hardware WiFi. Driver yang bermasalah bisa menyebabkan:
- Koneksi tidak stabil.
- Packet loss.
- DNS resolution gagal.
- Koneksi putus-putus.
- Kecepatan WiFi lambat.

#### Update Driver via Device Manager

1. Klik kanan **Start** → **Device Manager**.
2. Perluas **Network adapters**.
3. Klik kanan adapter WiFi → **Update driver**.
4. Pilih **Search automatically for drivers**.
5. Jika ditemukan, install dan restart.

#### Uninstall dan Reinstall Driver

1. Buka **Device Manager**.
2. Perluas **Network adapters**.
3. Klik kanan adapter WiFi → **Uninstall device**.
4. Centang **Attempt to remove the driver for this device**.
5. Klik **Uninstall**.
6. Restart PC.
7. Windows akan menginstall driver default.

#### Install Driver dari Vendor

Untuk driver terbaru:

1. Kunjungi situs vendor:
   - **Intel**: intel.com/support
   - **Realtek**: realtek.com
   - **Broadcom**: broadcom.com
   - **Qualcomm**: qualcomm.com
   - **MediaTek**: mediatek.com

2. Cari model adapter WiFi Anda.
3. Download driver terbaru.
4. Install dan restart.

#### Cek Model Adapter WiFi

1. Buka **Command Prompt**.
2. Jalankan:
```cmd
netsh wlan show drivers
```

3. Catat:
   - **Driver name**: Nama driver.
   - **Driver version**: Versi driver.
   - **Driver date**: Tanggal driver.
   - **Interface type**: Tipe interface (802.11ac, 802.11ax, dll.).

4. Bandingkan dengan versi terbaru di situs vendor.

#### Rollback Driver

Jika error muncul setelah update driver:

1. **Device Manager** → klik kanan adapter → **Properties** → tab **Driver**.
2. Klik **Roll Back Driver**.
3. Restart PC.

---

### 7. Nonaktifkan VPN / Proxy

**Settings → Network & Internet → Proxy** → matikan **Automatically detect settings** dan **Use a proxy server**.

#### Mengapa VPN/Proxy Membantu?

VPN dan proxy bisa menyebabkan "no internet":
- VPN dengan server yang lambat.
- VPN yang tidak mendukung TLS terbaru.
- Proxy dengan konfigurasi yang salah.
- VPN yang melakukan SSL inspection.
- Proxy yang memblokir port 443 (HTTPS).

#### Nonaktifkan VPN

**Via Settings:**

1. Buka **Settings → Network & Internet → VPN**.
2. Klik VPN yang aktif → **Disconnect**.
3. Atau klik **Remove** untuk menghapus VPN.

**Via Aplikasi VPN:**

1. Buka aplikasi VPN yang terinstall.
2. Klik **Disconnect** atau **Turn Off**.
3. Tutup aplikasi.

#### Nonaktifkan Proxy

1. Buka **Settings → Network & Internet → Proxy**.
2. Matikan **Automatically detect settings**.
3. Matikan **Use setup script**.
4. Matikan **Use a proxy server**.
5. Klik **Save**.

#### Nonaktifkan VPN via Command Prompt

```cmd
rasdial "Nama VPN" /disconnect
```

#### Cek Proxy via Command Prompt

```cmd
netsh winhttp show proxy
```

Jika menampilkan proxy, reset:
```cmd
netsh winhttp reset proxy
```

#### Nonaktifkan Extension VPN di Browser

Jika menggunakan VPN extension di browser:

1. Buka browser.
2. Klik ikon extension VPN.
3. Klik **Disconnect** atau **Turn Off**.
4. Atau disable extension di **browser settings → Extensions**.

---

### 8. Nonaktifkan IPv6

IPv6 yang bermasalah bisa menyebabkan "no internet" jika Windows mencoba menggunakan IPv6 tapi tidak ada koneksi IPv6.

#### Cara Nonaktifkan IPv6

1. Buka **Control Panel → Network and Internet → Network and Sharing Center**.
2. Klik **Change adapter settings**.
3. Klik kanan adapter WiFi → **Properties**.
4. Uncheck **Internet Protocol Version 6 (TCP/IPv6)**.
5. Klik **OK**.
6. Restart PC.
7. Coba browsing.

#### Kapan Nonaktifkan IPv6

Nonaktifkan IPv6 jika:
- ISP tidak mendukung IPv6.
- Router tidak mendukung IPv6.
- Website tidak bisa diakses via IPv6.
- IPv6 menyebabkan masalah koneksi.

> **Catatan**: Nonaktifkan IPv6 hanya jika yakin tidak membutuhkannya. Beberapa website dan service mulai menggunakan IPv6 secara eksklusif.

---

### 9. Nonaktifkan antivirus dan firewall sementara

Antivirus dan firewall bisa memblokir koneksi internet.

#### Mengapa Antivirus Membantu?

Beberapa antivirus pihak ketiga melakukan **SSL/HTTPS scanning**:
- Antivirus menginstall root certificate sendiri.
- Antivirus melakukan man-in-the-middle pada koneksi SSL.
- Antivirus memeriksa setiap koneksi SSL untuk malware.
- Jika root certificate antivirus korup, semua koneksi SSL gagal.

#### Nonaktifkan Antivirus Sementara

**Windows Defender:**

1. Buka **Settings → Privacy & security → Windows Security**.
2. Klik **Virus & threat protection**.
3. Di **Virus & threat protection settings**, klik **Manage settings**.
4. Matikan **Real-time protection**.
5. Matikan **Cloud-delivered protection**.
6. Coba browsing.

**Antivirus Pihak Ketiga:**

1. Buka antivirus yang terinstall.
2. Cari pengaturan **Web shield** / **HTTPS scanning** / **SSL scanning**.
3. Matikan fitur tersebut.
4. Coba browsing.

5. Jika website bisa diakses, masalah di antivirus.
6. Jangan lupa nyalakan kembali antivirus setelah testing.

#### Nonaktifkan Firewall Sementara

**Windows Defender Firewall:**

1. Buka **Settings → Privacy & security → Windows Security**.
2. Klik **Firewall & network protection**.
3. Pilih jenis jaringan (Domain, Private, atau Public).
4. Matikan **Microsoft Defender Firewall**.
5. Coba browsing.

6. Jika website bisa diakses, masalah di firewall.
7. Nyalakan kembali firewall setelah testing.

**Via Command Prompt:**

```cmd
netsh advfirewall set allprofiles state off
```

Untuk menyalakan kembali:
```cmd
netsh advfirewall set allprofiles state on
```

#### Hapus Root Certificate Antivirus

Jika antivirus sudah di-uninstall tapi root certificate masih ada:

1. Tekan Win + R, ketik `certmgr.msc`, tekan Enter.
2. Navigasi ke **Trusted Root Certification Authorities → Certificates**.
3. Cari certificate dengan nama antivirus (misalnya "Avast", "Kaspersky", "Bitdefender").
4. Klik kanan → **Delete**.
5. Restart PC.

---

### 10. Cek di perangkat lain

Jika perangkat lain juga lemot/putus, masalah ada di ISP atau router. Hubungi 147 (IndiHome) atau ISP terkait.

#### Mengapa Cek di Perangkat Lain?

Cek di perangkat lain membantu mengisolasi masalah:

- **Perangkat lain bisa internet, PC tidak**: Masalah di PC (driver, konfigurasi, browser).
- **Perangkat lain juga "no internet"**: Masalah di router atau ISP.
- **Perangkat lain bisa via seluler, tidak via WiFi**: Masalah di router atau WiFi.
- **Perangkat lain juga "no internet" via seluler**: Masalah di ISP (jika seluler juga dari ISP yang sama).

#### Cara Cek di Perangkat Lain

1. Buka website di HP/smartphone (via WiFi yang sama).
2. Jika HP juga "no internet", coba HP via data seluler (bukan WiFi).
3. Jika HP via seluler berhasil, masalah di router atau WiFi.
4. Jika HP via seluler juga gagal, masalah di ISP.

#### Cek Status ISP

Jika semua perangkat "no internet":
- Cek apakah ada outage di area Anda.
- Hubungi ISP untuk cek status:
  - **IndiHome/Telkom**: 147 atau [indihome.co.id](https://indihome.co.id).
  - **First Media**: 021-5919-0000.
  - **MNC Play**: 1500-121.
  - **Biznet**: 021-571-9999.
  - **MyRepublic**: 1500-280.

---

### 11. Perbarui tanggal dan waktu sistem

Tanggal dan waktu yang salah bisa menyebabkan browser menganggap sertifikat SSL kedaluwarsa.

#### Mengapa Tanggal/Waktu Penting?

Sertifikat SSL memiliki tanggal mulai dan tanggal kadaluarsa. Browser memverifikasi:
- Apakah tanggal saat ini berada dalam rentang berlaku sertifikat.
- Jika tanggal PC mundur, sertifikat mungkin dianggap belum berlaku.
- Jika tanggal PC maju, sertifikat mungkin dianggap kedaluwarsa.

#### Set Tanggal/Waktu Otomatis

1. Buka **Settings → Time & language → Date & time**.
2. Aktifkan **Set time automatically**.
3. Aktifkan **Set time zone automatically**.
4. Klik **Sync now** di bagian **Additional settings**.

#### Set Tanggal/Waktu Manual

Jika otomatis tidak berfungsi:

1. Matikan **Set time automatically**.
2. Klik **Change** di bagian **Set the date and time manually**.
3. Atur tanggal dan waktu dengan benar.
4. Klik **Change**.
5. Pastikan time zone diatur ke **(UTC+07:00) Jakarta** (untuk Indonesia Barat).

---

### 12. Clear browser cache dan cookies

Cache dan cookies yang korup bisa menyebabkan browser tidak bisa membuka website.

#### Clear Cache di Google Chrome

1. Buka Chrome.
2. Tekan **Ctrl + Shift + Delete**.
3. Pilih **Time range: All time**.
4. Centang:
   - **Cookies and other site data**
   - **Cached images and files**

5. Klik **Clear data**.
6. Restart Chrome.

#### Clear Cache di Mozilla Firefox

1. Buka Firefox.
2. Tekan **Ctrl + Shift + Delete**.
3. Pilih **Time range: Everything**.
4. Centang:
   - **Cookies**
   - **Cache**

5. Klik **OK**.
6. Restart Firefox.

#### Clear Cache di Microsoft Edge

1. Buka Edge.
2. Tekan **Ctrl + Shift + Delete**.
3. Pilih **Time range: All time**.
4. Centang:
   - **Cookies and other site data**
   - **Cached images and files**

5. Klik **Clear now**.
6. Restart Edge.

#### Clear DNS Cache di Windows

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
ipconfig /flushdns
```

3. Restart PC.

---

### 13. Reset WinHTTP proxy

WinHTTP proxy yang salah bisa menyebabkan "no internet".

#### Cara Reset WinHTTP Proxy

1. Buka **Command Prompt as Administrator**.
2. Jalankan:
```cmd
netsh winhttp reset proxy
```

3. Restart PC.
4. Coba browsing.

#### Cek WinHTTP Proxy

1. Buka **Command Prompt**.
2. Jalankan:
```cmd
netsh winhttp show proxy
```

3. Jika menampilkan proxy, reset (lihat di atas).
4. Jika menampilkan "Direct access (no proxy server)", WinHTTP proxy sudah benar.

---

### 14. Network reset total

**Settings → Network & Internet → Advanced network settings → Network reset**.

#### Mengapa Reset Jaringan Total?

Reset jaringan total mengembalikan semua komponen jaringan ke pengaturan default:
- Network adapters di-reinstall.
- Konfigurasi IP di-reset.
- DNS di-reset.
- Winsock di-reset.
- Firewall rules di-reset ke default.
- VPN dan proxy dihapus.

#### Cara Reset Jaringan

**Via Settings:**

1. Buka **Settings → Network & Internet → Advanced network settings**.
2. Klik **Network reset**.
3. Klik **Reset now**.
4. Klik **Yes** untuk konfirmasi.
5. PC akan restart dalam 5 menit.
6. Setelah restart, setup ulang koneksi jaringan.

**Via Command Prompt:**

```cmd
netsh winsock reset
netsh int ip reset
netsh int ipv6 reset
netsh int ipv4 reset
netsh interface ip delete arpcache
netsh interface ip delete neighbors
ipconfig /release
ipconfig /renew
ipconfig /flushdns
nbtstat -R
nbtstat -RR
netsh advfirewall set allprofiles state on
netsh advfirewall reset
```

Restart PC setelah menjalankan perintah di atas.

#### Setelah Reset Jaringan

Setelah reset jaringan:
1. Sambungkan ulang ke WiFi (masukkan password).
2. Jika menggunakan IP statis, atur ulang.
3. Jika menggunakan VPN, install ulang.
4. Coba browsing.

---

## Cara Diagnosa dengan Command Prompt

Command Prompt adalah tool yang powerful untuk mendiagnosis masalah jaringan.

### 1. Cek IP Configuration

```cmd
ipconfig /all
```

Cek:
- **IPv4 Address**: Apakah ada IP address? (Jika 169.254.x.x, DHCP gagal.)
- **Default Gateway**: Apakah ada gateway? (Jika kosong, DHCP gagal.)
- **DNS Servers**: Apakah ada DNS? (Jika kosong, DNS tidak dikonfigurasi.)

### 2. Ping Default Gateway

```cmd
ping [IP gateway]
```

Contoh:
```cmd
ping 192.168.1.1
```

- Jika berhasil: PC bisa connect ke router.
- Jika gagal: Masalah di koneksi PC ke router.

### 3. Ping DNS Server

```cmd
ping 8.8.8.8
```

- Jika berhasil: PC bisa connect ke internet (DNS bermasalah).
- Jika gagal: Masalah di routing atau ISP.

### 4. Ping Domain

```cmd
ping google.com
```

- Jika berhasil: DNS berfungsi, internet berfungsi.
- Jika gagal tapi `ping 8.8.8.8` berhasil: DNS bermasalah.

### 5. NSLookup

```cmd
nslookup google.com
```

- Jika berhasil: DNS berfungsi.
- Jika gagal: DNS bermasalah.

### 6. Tracert

```cmd
tracert 8.8.8.8
```

Tracert menampilkan jalur koneksi ke server:
- Hop 1: Router.
- Hop 2-3: ISP.
- Hop 4+: Internet backbone.
- Hop terakhir: Server tujuan.

Jika tracert gagal di hop tertentu, masalah di hop tersebut.

### 7. Cek Port

```cmd
telnet google.com 443
```

- Jika connect: Port 443 (HTTPS) terbuka.
- Jika gagal: Port 443 diblokir (firewall atau ISP).

### 8. Cek Route Table

```cmd
route print
```

Cek:
- **Default route**: 0.0.0.0 → [IP gateway].
- Jika tidak ada default route, PC tidak bisa routing ke internet.

### 9. Cek Netsh WLAN

```cmd
netsh wlan show interfaces
```

Cek:
- **State**: Connected.
- **SSID**: Nama WiFi.
- **Signal**: Kekuatan sinyal.
- **Authentication**: Tipe autentikasi.

---

## Cara Cek di Event Viewer

Event Viewer menyimpan log sistem, termasuk log jaringan.

### Cara Membuka Event Viewer

1. Klik kanan **Start** → **Event Viewer**.
2. Atau tekan Win + R, ketik `eventvwr.msc`, tekan Enter.

### Cek Log Jaringan

1. Navigasi ke **Windows Logs → System**.
2. Filter dengan:
   - **Event Source**: Dhcp-Client, Dhcp-Server, NDIS, Tcpip, NetBT, DNS.

3. Cari error atau warning yang terkait jaringan.

### Event ID Penting

| Event ID | Sumber | Arti |
|----------|--------|------|
| 1001 | Dhcp-Client | DHCP gagal |
| 4202 | NDIS | WiFi adapter disconnect |
| 4201 | NDIS | WiFi adapter connect |
| 4199 | Tcpip | Duplicate IP detected |
| 1014 | DNS Client | DNS resolution timeout |
| 14332 | DNS Client | DNS server not responding |

### Cek Log NCSI (Network Connectivity Status Indicator)

NCSI adalah service yang mengecek koneksi internet. Jika NCSI bermasalah, Windows bisa menampilkan "no internet" meski internet sebenarnya berfungsi.

1. Navigasi ke **Applications and Services Logs → Microsoft → Windows → Network Connectivity Status Indicator → Operational**.
2. Cari event yang menunjukkan NCSI gagal.

---

## Tips Pencegahan

### 1. Letakkan Router di Tengah Rumah

Posisi router mempengaruhi kualitas sinyal:
- Letakkan router di tengah rumah untuk coverage merata.
- Hindari menempatkan router di sudut atau dekat dinding tebal.
- Tinggikan router (di atas meja atau rak).
- Hindari dekat microwave, speaker, atau perangkat elektronik lain.

### 2. Update Firmware Router Tiap 6 Bulan

Firmware router yang usang bisa menyebabkan berbagai masalah:
- Keamanan rentan.
- Bug yang menyebabkan koneksi tidak stabil.
- Tidak mendukung standar WiFi terbaru.

Cek update firmware di:
- Web interface router (biasanya 192.168.1.1 atau 192.168.0.1).
- Aplikasi mobile vendor router (jika tersedia).

### 3. Gunakan Channel WiFi Tidak Padat

WiFi 2.4 GHz memiliki 11 channel (1-11). Banyak router menggunakan channel 6 secara default, menyebabkan crowding:

1. Download **WiFi Analyzer** di HP Android.
2. Cek channel yang paling tidak padat di lokasi Anda.
3. Ubah channel router ke channel yang kosong.
4. Untuk WiFi 5 GHz, gunakan channel yang berbeda dari tetangga.

### 4. Ganti Password WiFi Berkala

Ganti password WiFi setiap 3-6 bulan:
- Gunakan password yang kuat (minimal 12 karakter, campuran huruf, angka, simbol).
- Jangan gunakan password yang sama dengan akun lain.
- Gunakan WPA2-PSK atau WPA3 (jika didukung).

### 5. Gunakan DNS Cepat dan Aman

Ganti DNS dari ISP ke DNS alternatif:
- Cloudflare (1.1.1.1): Tercepat dan privacy-first.
- Google (8.8.8.8): Andal dan global.
- Quad9 (9.9.9.9): Blokir malware.

### 6. Update Windows Secara Berkala

Update Windows mencakup:
- Update driver jaringan.
- Patch keamanan.
- Bug fix untuk komponen jaringan.

### 7. Hindari VPN Gratis

VPN gratis sering bermasalah:
- Server lambat.
- Memblokir port 443 (HTTPS).
- Menjual data browsing Anda.
- Menyisipkan iklan.

Jika butuh VPN, gunakan VPN berbayar terpercaya.

### 8. Jangan Ubah Pengaturan SSL/TLS di Browser

Jangan menonaktifkan TLS 1.2/1.3 atau mengaktifkan SSL 3.0 di browser:
- Buka `chrome://flags` di Chrome.
- Jangan ubah pengaturan SSL/TLS.
- Pengaturan default sudah optimal.

### 9. Gunakan Antivirus yang Tidak Mengganggu SSL

Pilih antivirus yang tidak melakukan SSL scanning yang agresif:
- Windows Defender: Tidak melakukan SSL scanning.
- Bitdefender: Bisa disable SSL scanning.
- Kaspersky: Bisa disable SSL scanning.

### 10. Restart Router Sekali Seminggu

Restart router seminggu sekali untuk mencegah memory leak dan masalah lain:
- Jadwalkan restart di waktu yang tidak mengganggu (misal: jam 3 pagi).
- Atau gunakan smart plug dengan timer.

### 11. Monitor Event Viewer Secara Berkala

Cek Event Viewer secara berkala untuk mendeteksi masalah jaringan sebelum memburuk:
1. Buka Event Viewer.
2. Windows Logs → System.
3. Cari error dari Dhcp-Client, Tcpip, DNS.

### 12. Gunakan Ethernet untuk Stabilitas Maksimal

Jika memungkinkan, gunakan kabel Ethernet untuk koneksi yang lebih stabil:
- Ethernet tidak terpengaruh interferensi WiFi.
- Ethernet lebih cepat dari WiFi (terutama untuk transfer besar).
- Ethernet lebih aman dari penyadapan.

---

## FAQ

### Q: Apakah "WiFi connected tapi no internet" berbahaya?

Tidak berbahaya bagi PC. Tapi mengganggu produktivitas karena tidak bisa browsing, email, atau aplikasi online.

### Q: Apakah masalah ini disebabkan oleh virus?

Kemungkinan, tapi jarang. Malware bisa mengubah pengaturan DNS atau proxy. Scan dengan Windows Defender untuk memastikan.

### Q: Mengapa masalah muncul setelah update Windows?

Update Windows bisa mengubah driver WiFi atau konfigurasi jaringan yang menyebabkan masalah. Coba uninstall update terbaru atau update driver WiFi.

### Q: Apakah saya perlu menginstal ulang Windows?

Tidak. Sebagian besar kasus dapat diatasi dengan langkah-langkah di panduan ini. Clean install adalah opsi terakhir.

### Q: Berapa biaya perbaikan di service center?

- Software only: Rp 100.000 - Rp 300.000.
- Hardware (WiFi card): Rp 300.000 - Rp 1.000.000.
- Router replacement: Rp 300.000 - Rp 2.000.000.

### Q: Apakah ganti DNS aman?

Ya, sangat aman. DNS hanya menerjemahkan nama domain ke IP address. Ganti DNS tidak mengubah koneksi internet Anda, hanya mengubah server yang menerjemahkan domain.

### Q: Apakah reset jaringan akan menghapus data?

Tidak. Reset jaringan hanya menghapus konfigurasi jaringan (WiFi password, VPN, proxy, dll.). Data pribadi, file, dan aplikasi tidak terpengaruh.

### Q: Apakah saya bisa memperbaiki ini sendiri?

Ya, jika Anda mengikuti panduan ini dengan teliti. Tapi jika ragu atau masalah kompleks, sebaiknya bawa ke teknisi profesional.

### Q: Apakah masalah ini spesifik untuk Windows 11?

Tidak. Masalah ini juga muncul di Windows 10, 8, dan 7. Solusi mirip, tapi ada perbedaan dalam cara masuk ke pengaturan.

### Q: Berapa lama waktu perbaikan?

- Restart router: 5-10 menit.
- Forget WiFi: 5 menit.
- Reset TCP/IP: 10 menit.
- Ganti DNS: 5 menit.
- Update driver: 15-30 menit.
- Network reset: 15-30 menit.

### Q: Apakah masalah bisa kambuh?

Ya, jika masalah disebabkan oleh bug software, bisa kambuh. Jika masalah disebabkan oleh hardware, tidak akan kambuh setelah diperbaiki.

### Q: Apakah saya bisa pakai HP sebagai hotspot sementara?

Ya. Aktifkan hotspot di HP (Settings → Network & Internet → Mobile Hotspot) dan connect PC ke hotspot HP. Ini solusi sementara sambil memperbaiki WiFi utama.

### Q: Apakah VPN menyebabkan masalah ini?

Ya, VPN bisa menyebabkan "no internet" jika:
- Server VPN lambat atau down.
- VPN mengubah DNS ke server yang tidak responsif.
- VPN memblokir port 443 (HTTPS).

Coba matikan VPN dan coba browsing.

### Q: Apakah antivirus menyebabkan masalah ini?

Ya, beberapa antivirus melakukan SSL scanning yang bisa menyebabkan "no internet". Coba matikan SSL scanning di antivirus atau ganti antivirus.

### Q: Bagaimana cara cek apakah router bermasalah?

1. Restart router.
2. Cek di perangkat lain (jika perangkat lain juga "no internet", masalah di router).
3. Cek lampu internet di router (jika mati, router tidak bisa connect ke ISP).
4. Hubungi ISP untuk cek outage.

### Q: Apakah saya bisa pakai WiFi extender untuk memperbaiki sinyal?

Ya, WiFi extender bisa membantu jika masalah adalah sinyal lemah. Tapi jika masalah adalah "no internet", extender tidak akan membantu.

### Q: Apakah masalah ini bisa disebabkan oleh ISP?

Ya. Jika ISP down atau bermasalah, semua perangkat di rumah akan "no internet". Hubungi ISP untuk cek status.

---

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

### Tanda-Tanda Kerusakan Hardware

1. **WiFi adapter tidak terdeteksi di Device Manager** — Hardware WiFi rusak.
2. **WiFi bisa di-enable tapi tidak bisa connect** — Hardware WiFi rusak.
3. **WiFi connect tapi tidak ada internet di semua WiFi** — Mungkin hardware WiFi rusak atau konfigurasi sistem rusak.
4. **Koneksi WiFi sangat lambat** — Mungkin hardware WiFi rusak atau router bermasalah.
5. **WiFi sering disconnect** — Mungkin hardware WiFi rusak atau overheating.
6. **Ethernet juga bermasalah** — Mungkin motherboard atau network card rusak.
7. **PC tidak bisa detect WiFi sama sekali** — WiFi card rusak atau tidak terpasang.
8. **Router tidak menyala** — Power supply router rusak.
9. **Router menyala tapi tidak ada internet** — Mungkin modem rusak atau ISP bermasalah.
10. **Semua perangkat di rumah tidak bisa internet** — Mungkin ISP bermasalah.

### Yang Perlu Dibawa ke Service Center

- PC/laptop beserta charger.
- Router (jika masalah di router).
- Bukti pembelian.
- Keterangan masalah.
- Daftar langkah yang sudah dicoba.
- Password Windows.

### Estimasi Biaya Perbaikan

**Software:**
- Diagnosa dan troubleshooting: Rp 100.000 - Rp 250.000.
- Reset jaringan dan driver: Rp 50.000 - Rp 150.000.
- Clean install Windows: Rp 150.000 - Rp 400.000.

**Hardware:**
- WiFi card replacement (laptop): Rp 300.000 - Rp 1.000.000.
- WiFi adapter USB: Rp 100.000 - Rp 500.000.
- Network card (desktop): Rp 200.000 - Rp 800.000.
- Router replacement: Rp 300.000 - Rp 2.000.000.
- Modem replacement: Rp 500.000 - Rp 2.000.000.

---

## Kesimpulan

"WiFi connected tapi no internet" adalah masalah yang frustrating tapi sebagian besar kasus dapat diatasi dengan langkah-langkah sistematis. Kunci utama adalah:

1. **Identifikasi sumber masalah**: Apakah masalah di PC, router, atau ISP?
2. **Mulai dari yang sederhana**: Restart router, forget WiFi, restart PC.
3. **Ikuti langkah berurutan**: Dari yang paling mudah hingga yang paling kompleks.
4. **Gunakan Command Prompt untuk diagnosa**: Ping, nslookup, tracert.
5. **Jangan ragu minta bantuan**: Jika ragu, hubungi teknisi profesional.

Dengan mengikuti panduan ini, sebagian besar kasus "WiFi connected tapi no internet" dapat diatasi tanpa harus ke service center.

Semoga panduan ini membantu menyelesaikan masalah Anda. Jika ada pertanyaan atau membutuhkan bantuan profesional, tim Riz.Net siap membantu.

---

## Referensi dan Sumber

1. Microsoft Support — [How to fix network connection issues in Windows](https://support.microsoft.com/en-us/windows/fix-network-connection-issues-in-windows-9ba65937-6a1f-6e7a-4f8f-41b1f2f8e1e3)
2. Microsoft Learn — [Netsh command reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh)
3. Microsoft Learn — [IPConfig command](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
4. Microsoft Learn — [Ping command](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping)
5. Cloudflare — [DNS Settings](https://1.1.1.1/dns/)
6. Google — [Public DNS](https://developers.google.com/speed/public-dns)
7. Microsoft Learn — [TLS/SSL Settings](https://learn.microsoft.com/en-us/windows-server/security/tls/tls-ssl-settings)

---

## Tentang Penulis

**Rizelwinhaner** adalah teknisi komputer berpengalaman dengan spesialisasi sistem operasi Windows dan jaringan. Bagian dari tim Riz.Net, penyedia layanan service komputer profesional di Jakarta. Dengan pengalaman lebih dari 10 tahun, Riz.Net telah menangani ribuan kasus error Windows, masalah jaringan, dan perbaikan hardware.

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

_Panduan ini disusun sebagai referensi umum untuk kasus: **Cara atasi WiFi connected tapi no internet di Windows 11**. Sesuaikan langkah dengan kondisi perangkat Anda. Untuk bantuan profesional, hubungi Riz.Net — teknisi berpengalaman siap membantu Anda._