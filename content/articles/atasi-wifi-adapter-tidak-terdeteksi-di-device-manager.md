---
title: "Atasi Wifi Adapter Tidak Terdeteksi Di Device Manager"
slug: "atasi-wifi-adapter-tidak-terdeteksi-di-device-manager"
date: "2026-12-23"
publishedAt: "2026-12-23T07:00:00+07:00"
excerpt: "Panduan lengkap dan solusi tuntas untuk masalah ini. Dapatkan bantuan profesional dari teknisi berpengalaman di Riz.Net."
thumbnail: "/og/atasi-wifi-adapter-tidak-terdeteksi-di-device-manager.webp"
author: "Rizelwinhaner"
readingTime: 1
canonicalUrl: "https://riznetofficial.com/atasi-wifi-adapter-tidak-terdeteksi-di-device-manager"
category: "article"
badge: "Eksklusif Partner"
tags: [
  "wifi",
  "adapter",
  "terdeteksi",
  "device",
  "manager",
  "troubleshooting",
  "tips-teknis",
  "riz-net",
  "teknisi-jakarta",
  "service-resmi"
]
---

# Atasi WiFi adapter tidak terdeteksi di Device Manager

> Panduan lengkap berbahasa Indonesia. Ikuti langkah secara berurutan; lanjut ke langkah berikutnya jika langkah sebelumnya belum berhasil.

## Ringkasan Masalah

Masalah jaringan biasanya berasal dari driver adapter, konfigurasi DNS/IP, cache browser, atau perangkat router. Selesaikan dari sisi PC dulu, baru router.

## Kemungkinan Penyebab

- Driver WiFi adapter bermasalah
- Konfigurasi DNS / IP keliru
- Router/modem bermasalah
- Konflik IP / cache jaringan
- Firewall atau VPN menghambat

## Langkah Solusi (Berurutan)

### 1. Restart modem dan router

Cabut adaptor selama 30 detik lalu colok kembali. Tunggu semua lampu indikator stabil.

### 2. Lupakan dan sambungkan ulang WiFi

**Settings → Network & Internet → WiFi → Manage known networks → Forget**, lalu connect ulang dengan password.

### 3. Reset TCP/IP & Winsock

Command Prompt (Admin):
```cmd
netsh winsock reset
netsh int ip reset
ipconfig /release
ipconfig /renew
ipconfig /flushdns
```
Restart PC.

### 4. Ganti DNS ke Cloudflare/Google

**Network Adapter → Properties → IPv4 → Use the following DNS**:
- Preferred: `1.1.1.1` (atau `8.8.8.8`)
- Alternate: `1.0.0.1` (atau `8.8.4.4`)

### 5. Update / reinstall driver WiFi

**Device Manager → Network adapters → klik kanan adapter WiFi → Uninstall device → centang 'Delete the driver software'** → restart, Windows akan reinstall otomatis.

### 6. Nonaktifkan VPN / Proxy

**Settings → Network & Internet → Proxy** → matikan **Automatically detect settings** dan **Use a proxy server**.

### 7. Cek di perangkat lain

Jika perangkat lain juga lemot/putus, masalah ada di ISP atau router. Hubungi 147 (IndiHome) atau ISP terkait.

### 8. Reset jaringan total

**Settings → Network & Internet → Advanced network settings → Network reset**.

## Tips Pencegahan

- Letakkan router di tengah rumah, hindari dekat microwave.
- Update firmware router tiap 6 bulan.
- Gunakan channel WiFi tidak padat (cek dengan **WiFi Analyzer**).
- Ganti password WiFi berkala.

## Kapan Harus ke Teknisi?

Jika setelah seluruh langkah di atas masalah masih muncul, kemungkinan besar kerusakan sudah pada level hardware. Bawa ke service center resmi dengan membawa bukti pembelian agar garansi tetap berlaku.

---

_Panduan ini disusun sebagai referensi umum untuk kasus: **Atasi WiFi adapter tidak terdeteksi di Device Manager**. Sesuaikan langkah dengan kondisi perangkat Anda._
