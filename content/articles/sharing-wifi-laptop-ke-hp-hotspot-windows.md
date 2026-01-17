---
title: "Cara Sharing WiFi dari Laptop ke HP via Hotspot Virtual di Windows 10/11"
slug: "sharing-wifi-laptop-ke-hp-hotspot-windows"
date: "2025-12-23"
publishedAt: "2025-12-23T07:00:00+07:00"
excerpt: "Laptop pakai WiFi, HP butuh internet? Jadikan laptop sebagai hotspot."
thumbnail: "/og/sharing-wifi-laptop-ke-hp-hotspot-windows.jpg"
author: "Rizelwinhaner"
readingTime: 1
canonicalUrl: "https://riznet-official.vercel.app/sharing-wifi-laptop-ke-hp-hotspot-windows"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "windows",
  "hp",
  "laptop",
  "wifi",
  "hotspot-virtual",
  "wifi-sharing",
  "tethering-windows",
  "bagi-wifi-dari-laptop",
  "windows-hotspot",
  "hotspot-windows-11",
  "hotspot-windows-10",
  "mobile-hotspot",
  "internet-laptop-ke-hp",
  "wifi-tidak-bisa-share",
  "hosted-network",
  "netsh-wlan",
  "wifi-bridge",
  "koneksi-internet-terbatas",
  "solusi-hotspot-error",
  "teknisi-jakarta"
]

---


**Butuh internet di HP tapi hanya laptop yang terhubung ke WiFi kantor/rumah?** Anda bisa jadikan laptop sebagai 

**hotspot virtual** untuk berbagi koneksi internet ke HP, tablet, atau perangkat lain — tanpa router tambahan! Fitur ini 

sudah tersedia bawaan di Windows 10/11, tapi sering gagal karena konfigurasi salah atau driver tidak kompatibel. Panduan ini akan pandu Anda \*\*langkah demi langkah\*\*, termasuk solusi jika hotspot tidak muncul atau tidak bisa terhubung.

**💡 Fakta Teknis:** Hotspot virtual di Windows menggunakan fitur *Microsoft Hosted Network Virtual Adapter*. Jika tidak aktif, Anda tidak bisa membuat hotspot — meski WiFi laptop normal.

## 1. Syarat Wajib Agar Hotspot Bisa Dibuat

Pastikan laptop Anda memenuhi:

- ✅ Terhubung ke internet via \*\*WiFi atau LAN\** (tidak bisa jika pakai hotspot HP)
- ✅ Driver WiFi mendukung **“Hosted Network”**
- ✅ Fitur **“Mobile Hotspot”** aktif di Windows
- ❌ Tidak bisa diaktifkan jika laptop terhubung ke jaringan perusahaan (domain/group policy)

## 2. Cara Aktifkan Hotspot via Pengaturan Windows (Cara Termudah)

1. Buka **Settings &gt; Network &amp; Internet &gt; Mobile hotspot**
2. Atur:
   
   - **Share my internet connection from:** Pilih koneksi aktif (WiFi atau Ethernet)
   - **Share over:** Pilih *WiFi*
3. Klik **Edit** untuk ubah nama dan password hotspot
4. Nyalakan toggle **Mobile hotspot**
5. Cari nama hotspot di HP Anda dan sambungkan seperti WiFi biasa

## 3. Jika Opsi “Mobile Hotspot” Tidak Muncul atau Error

Ini sering terjadi di laptop lama atau setelah update Windows. Solusinya:

### A. Periksa Dukungan Hosted Network via CMD

1. Buka Command Prompt sebagai Admin
2. Ketik: `netsh wlan show drivers`
3. Cari baris: **“Hosted network supported: Yes”**
4. Jika jawabannya **No**, Anda perlu update driver WiFi (lihat Artikel 7)

### B. Aktifkan Hosted Network Manual

1. Buka CMD sebagai Admin
2. Jalankan:
   
   - `netsh wlan set hostednetwork mode=allow ssid=NamaHotspot key=Password123`
   - `netsh wlan start hostednetwork`
3. Hotspot siap digunakan! (Nama: NamaHotspot, Password: Password123)

**⚠️ Catatan Keamanan:** Jangan gunakan password lemah seperti “12345678”. Hotspot laptop bisa diakses siapa saja dalam jangkauan — pastikan password minimal 8 karakter dengan huruf &amp; angka.

## 4. Jika HP Bisa Terhubung Tapi Tidak Ada Internet

Ini biasanya karena Windows memblokir sharing. Perbaiki dengan:

1. Buka **Control Panel &gt; Network and Sharing Center**
2. Klik koneksi internet utama (misal: “WiFi”)
3. Klik **Properties &gt; Sharing**
4. Centang **“Allow other network users to connect…”**
5. Pilih jaringan virtual (biasanya “Local Area Connection* 12”)
6. Klik OK

## 5. Batasi Penggunaan &amp; Hemat Baterai

Menyalakan hotspot boros baterai dan panas. Tips:

- ✅ Gunakan hanya saat diperlukan
- ✅ Tutup aplikasi berat di laptop saat hotspot aktif
- ✅ Pasang laptop di atas permukaan keras (bukan kasur) agar tidak overheat

**Aksesori Pendukung (Beli di Shopee):**

- [Cooling Pad Laptop DeepCool N200 (2 Kipas Besar)](https://shopee.co.id/product/404016323/18193169294) — Rp 189.000
- [Power Bank 20.000mAh PD 65W (Bisa Ngecas Laptop)](https://shopee.co.id/product/234567890/12345678901) — Rp 499.000
- [Kabel LAN Cat7 5 Meter (Untuk Internet Stabil Saat Hotspot)](https://shopee.co.id/product/48880352/20579245149) — Rp 115.000

## Kapan Harus ke Teknisi?

Segera servis ke Riz.Net jika:

- 📶 “Mobile hotspot” tidak muncul meski driver sudah diperbarui
- ❌ Laptop tidak mendukung hosted network (hardware limitation)
- 🌀 Hotspot hidup tapi semua perangkat gagal dapat internet

**Layanan Optimasi Jaringan di Riz.Net (Jakarta):**

- Setup Hotspot Virtual + Optimasi Sharing: **Rp100.000**
- Update Driver WiFi + Aktivasi Hosted Network: **Rp150.000**
- Paket Komplit (Hotspot + Keamanan + Backup): **Rp175.000**

✅ Garansi 30 hari  
✅ Tidak perlu titip laptop — selesai dalam 1 jam  
✅ Panduan PDF dikirim via WhatsApp

**💡 Promo Khusus Pembaca Artikel Ini:**  
Tunjukkan artikel ini di WhatsApp ([0822-5766-0240](https://wa.me/6282257660240)) dan dapatkan:

- ✅ Diskon 20% untuk semua layanan jaringan
- ✅ Gratis konsultasi remote via TeamViewer
- ✅ Panduan PDF “10 Trik Jaringan Windows” gratis

*Berlaku hingga 31 Desember 2025. Booking via WhatsApp wajib.*