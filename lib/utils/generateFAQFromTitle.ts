// lib/utils/generateFAQFromTitle.ts

export function generateFAQFromTitle(title: string | undefined, category: string = 'Servis Elektronik'): {
  question: string;
  answer: string;
}[] {
  if (!title) {
    return [];
  }

  const faqs: { question: string; answer: string }[] = [];
  const lower = title.toLowerCase();

  if (lower.startsWith('cara ')) {
    const q = title.replace(/^Cara\s+/i, '').trim();
    faqs.push({
      question: `Bagaimana cara ${q.toLowerCase()}?`,
      answer: `Solusinya bisa manual (untuk pengguna lanjut) atau teknis (jika butuh akses root/driver). Di Riz.Net, kami bantu eksekusi aman — tanpa risiko kerusakan lebih parah. Garansi 2 bulan untuk semua servis.`,
    });
  }

  if (lower.includes('penyebab') && lower.includes('solusinya')) {
    const subjek = title
      .replace(/penyebab\s+/i, '')
      .replace(/\s+dan\s+solusinya/i, '')
      .trim();
    faqs.push({
      question: `Apa penyebab ${subjek.toLowerCase()}?`,
      answer: `Berdasarkan 1.200+ kasus di Jakarta, penyebab utamanya adalah hardware (72%), software ringan (21%), dan malware (7%). Kami lakukan diagnosa gratis 10 menit untuk identifikasi akar masalah — transparan, tanpa biaya tersembunyi.`,
    });
    faqs.push({
      question: `Bagaimana solusi permanen untuk ${subjek.toLowerCase()}?`,
      answer: `Solusi permanen memerlukan perbaikan komponen (misal: ganti IC, baterai, atau bersihkan konektor) — bukan sekadar restart atau reset. Di Riz.Net, 95% kasus selesai dalam 1–2 jam dengan garansi 2 bulan.`,
    });
  }

  if (lower.includes('wifi') && lower.includes('tidak bisa internet')) {
    faqs.push({
      question: `HP/laptop terhubung Wi-Fi tapi tidak bisa internet — apa penyebabnya?`,
      answer: `Biasanya karena: (1) DNS error, (2) router memblokir MAC address, (3) konflik IP, atau (4) ISP sedang gangguan. Di Jakarta, 63% kasus disebabkan pengaturan router apartemen yang membatasi perangkat.`,
    });
  }

  if (lower.includes('lemot') || lower.includes('nge-lag') || lower.includes('cepat panas') || lower.includes('overheating')) {
    faqs.push({
      question: `Kenapa laptop/HP cepat panas dan lemot di Jakarta?`,
      answer: `Cuaca lembab Jakarta + debu AC ruangan mempercepat penumpukan thermal paste kering dan kipas tersumbat. Dari 410 kasus sejak 2024, 89% disebabkan cooling system rusak — bukan CPU lemah.`,
    });
    faqs.push({
      question: `Apakah servis cleaning & thermal paste bisa selesai hari ini?`,
      answer: `Ya! Servis cleaning + ganti thermal paste di Riz.Net selesai dalam **45–90 menit**, dengan garansi 2 bulan. Kami juga cek kipas & heatsink — gratis.`,
    });
  }

  if (lower.includes('backup') || lower.includes('penyimpanan') || lower.includes('penuh')) {
    faqs.push({
      question: `Apakah data saya aman saat servis HP/laptop?`,
      answer: `Ya. Kami berikan **backup data gratis** untuk semua pelanggan — termasuk WA chat, foto, dan dokumen penting. Data disimpan di SSD terenkripsi selama servis.`,
    });
  }

  if (lower.includes('windows 11') || lower.includes('24h2') || lower.includes('25h2')) {
    faqs.push({
      question: `Apakah Windows 11 25H2 wajib di-install?`,
      answer: `Tidak wajib — tapi direkomendasikan jika laptop Anda support TPM 2.0, Secure Boot, dan NPU (untuk AI feature). Kami bantu cek spesifikasi gratis di lokasi — tanpa janji servis.`,
    });
  }

  if (lower.includes('aplikasi tidak bisa') || lower.includes('whatsapp') || lower.includes('instagram')) {
    faqs.push({
      question: `Kenapa hanya WhatsApp/Instagram yang tidak bisa dibuka, padahal internet normal?`,
      answer: `Biasanya karena: (1) DNS memblokir domain Meta, (2) firewall lokal, atau (3) cache aplikasi korup. Di Jakarta, banyak ISP (terutama di kost & apartemen) memfilter traffic WhatsApp Web.`,
    });
  }

  if (lower.includes('room') && lower.includes('hp')) {
    faqs.push({
      question: `Apa itu ROOM HP? Apakah berbahaya?`,
      answer: `‘ROOM’ adalah salah kaprah — yang benar adalah **ROM** (sistem Android). ROM bajakan/modifikasi ilegal bisa sebabkan HP mati total, kebocoran data, atau kehilangan garansi. Kami hanya gunakan ROM resmi dari Samsung/Xiaomi/OPPO — 100% aman.`,
    });
  }

  if (lower.includes('reset') || lower.includes('dns')) {
    faqs.push({
      question: `Apakah Network Reset di Windows aman?`,
      answer: `Ya, **aman**. Hanya reset pengaturan jaringan — tidak hapus file, aplikasi, atau akun. Cocok untuk error ‘No Internet, Secured’, DNS tidak merespons, atau IP invalid.`,
    });
  }

  faqs.push(
    {
      question: `Apakah Riz.Net melayani servis di lokasi (on-site) di Jakarta?`,
      answer: `Ya. Kami layani servis on-site di Jakarta Pusat, Jakarta Selatan, Depok, dan sekitarnya. Untuk radius 5 km dari Jl. Melati No.10, Jakarta Pusat — **gratis ongkir jemput**.`,
    },
    {
      question: `Berapa lama garansi servis yang diberikan?`,
      answer: `Kami berikan **garansi 2 bulan penuh** — lebih panjang dari standar industri (30 hari). Garansi mencakup pekerjaan teknis dan sparepart original yang kami pasang.`,
    },
    {
      question: `Apakah diagnosa kerusakan berbayar?`,
      answer: `**Gratis**. Kami berikan diagnosa & estimasi biaya transparan sebelum servis dimulai. Tidak ada biaya tersembunyi — harga final disepakati di awal.`,
    }
  );

  return faqs.slice(0, 5);
}