import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '../content/articles');
const logFile = path.join(__dirname, '../logs/article-generation.log');

const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error('GEMINI_API_KEY tidak ditemukan di .env.local. Harap setel terlebih dahulu.');
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.5-flash',
  generationConfig: {
    temperature: 0.7,
    topP: 0.9,
    maxOutputTokens: 8192,
  }
});

const articleTopics = [
  "Cara atase error 0x80070002 di Windows 11 saat update",
  "Fix error 0x800f0922 Windows 10 gagal install update",
  "Cara mengatasi error 0xc000007b aplikasi tidak bisa dibuka",
  "Solusi error 0x80070005 access denied Windows 11",
  "Cara fix error UNMOUNTABLE_BOOT_DEVICE Windows 11",
  "Atasi error 0x80240017 Windows Update tidak bisa jalan",
  "Cara mengatasi error 0x8007000D saat install aplikasi",
  "Fix error INACCESSIBLE_BOOT_DEVICE Windows 11",
  "Cara atase error 0x8007007E DLL tidak ditemukan",
  "Solusi error MEMORY_MANAGEMENT BSOD Windows 10",
  "Cara fix error 0x80070057 parameter tidak benar",
  "Atasi error KERNEL_SECURITY_CHECK_FAILURE Windows 11",
  "Fix error DPC_WATCHDOG_VIOLATION BSOD laptop",
  "Cara atase error 0x80070020 proses tidak bisa diakses",
  "Solusi error SYSTEM_THREAD_EXCEPTION_NOT_HANDLED",
  "Cara fix error 0x80070643 instalasi gagal total",
  "Atasi error IRQL_NOT_LESS_OR_EQUAL Windows 11",
  "Cara mengatasi error 0x8007000E out of memory",
  "Fix error VIDEO_TDR_FAILURE BSOD saat main game",
  "Cara atase error 0x8007000F device tidak berfungsi",
  "Cara atasi WiFi tidak mau connect di Xiaomi Redmi Note 12",
  "Solusi HP Samsung A54 cepat panas saat charging",
  "Cara fix iPhone 11 bootloop setelah ganti baterai",
  "Atasi layar sentuh tidak responsif Oppo A78",
  "Cara mengatasi kamera blur di Vivo V29",
  "Solusi HP Realme C55 sering restart sendiri",
  "Cara fix speaker HP Infinix Hot 30 tidak bunyi",
  "Atasi HP Xiaomi 13 tidak bisa cas cepat",
  "Cara mengatasi sinyal hilang timbul Samsung S23",
  "Solusi HP Oppo Reno 8 baterai cepat habis",
  "Cara fix HP Vivo Y27 lemot setelah update",
  "Atasi HP iPhone 13 Pro Max overheat main Genshin",
  "Cara mengatasi HP Realme 11 Pro kamera error",
  "Solusi HP Samsung A14 tidak bisa terima OTP",
  "Cara fix HP Xiaomi Redmi 12 WiFi lemot",
  "Atasi HP Infinix Note 30 layar bergaris",
  "Cara mengatasi HP Oppo A58 mikrofon tidak berfungsi",
  "Solusi HP Vivo V27 fingerprint error",
  "Cara fix HP Samsung M14 tidak bisa install aplikasi",
  "Atasi HP iPhone 12 Face ID tidak bekerja",
  "Cara undervolting CPU laptop ASUS ROG untuk turunkan suhu",
  "Solusi laptop MSI Gaming cepat panas saat main Valorant",
  "Cara atasi FPS drop di laptop Lenovo Legion saat main PUBG",
  "Fix laptop Acer Predator shutdown sendiri saat gaming",
  "Cara optimasi setting Genshin Impact laptop spek rendah",
  "Solusi laptop HP Overtone overheating main GTA V",
  "Cara bersihkan kipas laptop gaming tanpa bongkar total",
  "Atasi laptop Dell G15 thermal throttling saat streaming",
  "Cara ganti thermal paste laptop gaming dengan benar",
  "Solusi laptop ASUS TUF fan berisik saat idle",
  "Cara atasi WiFi connected tapi no internet di Windows 11",
  "Solusi DNS probe finished bad config Chrome error",
  "Cara fix ERR_CONNECTION_RESET di semua browser",
  "Atasi WiFi adapter tidak terdeteksi di Device Manager",
  "Cara mempercepat koneksi WiFi IndiHome di rumah",
  "Solusi laptop tidak bisa connect WiFi kantor 802.1x",
  "Cara fix ERR_SSL_PROTOCOL_ERROR website tidak bisa dibuka",
  "Atasi WiFi sering disconnect sendiri di Windows 10",
  "Cara setting DNS Cloudflare 1.1.1.1 di Windows 11",
  "Solusi laptop bisa connect WiFi tapi tidak bisa browsing",
  "Cara recover foto terhapus di HP Android tanpa root",
  "Solusi hardisk external tidak terdeteksi di Windows 11",
  "Cara backup WhatsApp ke Google Drive otomatis",
  "Fix SD card korup tidak bisa dibuka di HP Android",
  "Cara recover data dari SSD yang gagal boot",
  "Solusi flashdisk write protected tidak bisa dihapus",
  "Cara backup iPhone ke PC tanpa iTunes",
  "Atasi file corrupt tidak bisa dibuka di Windows",
  "Cara recover video terhapus di iPhone tanpa backup",
  "Solusi hardisk bunyi klik-klik tidak terdeteksi"
];

function buildPrompt(topic) {
  const today = new Date().toISOString().split('T')[0];
  const publishedAt = new Date().toISOString();
  
  let slug = topic.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  
  if (slug.length > 80) {
    slug = slug.substring(0, 80).replace(/-[^-]*$/, '');
  }
  
  const baseTags = slug.split('-').filter(t => t.length > 2).slice(0, 5);
  const tags = [...baseTags, "troubleshooting", "riznet", "cv-rizelwinhaner", "teknisi-atei", "jakarta"];
  const promoCode = slug.toUpperCase().replace(/-/g, '').substring(0, 6) + "-RIZNET";

  return `Kamu adalah Rizelwinhaner, ATEI-Certified Electronics Technician, pemilik CV Rizelwinhaner Teknologi (Riz.Net Official) di Jakarta. Kamu menangani 1200+ device.

TUGAS: Tulis artikel blog teknis SEO-optimized (1500-2000 kata) tentang: "${topic}"

ATURAN WAJIB & FORMAT OUTPUT (HARUS MARKDOWN MURNI, JANGAN ADA \`\`\`markdown DI AWAL/AKHIR):
---
title: "${topic} - Panduan Teknis Lengkap ${today.split('-')[0]}"
slug: "${slug}"
date: "${today}"
publishedAt: "${publishedAt}"
excerpt: "Panduan teknis lengkap ${topic}. Solusi step-by-step dari teknisi ATEI bersertifikat di Riz.Net."
thumbnail: "/og/${slug}.jpg"
author: "Rizelwinhaner"
readingTime: 5
canonicalUrl: "https://riznet-official.vercel.app/${slug}"
category: "tutorial"
badge: "Hot Tips"
tags: ${JSON.stringify(tags)}
---

![Banner ${topic}](/images/blog/${slug}.jpg)

> **⚠️ Status Teknis:**
> *   **Tingkat Kesulitan:** [Menengah/Lanjut]
> *   **Waktu Pengerjaan:** [Estimasi 1-3 jam]
> *   **Risiko Kehilangan Data:** [Rendah/Sedang/Tinggi]

[Paragraf pembuka yang engaging. Sebutkan konteks masalah dan preview apa yang akan dibahas oleh Tim Teknis Riz.Net. Minimal 150 kata.]

---

## 🔍 Laporan Uji Lab Riz.Net: Realita di Lapangan
[Buat data statistik realistis berdasarkan pengujian 50-100 perangkat di workshop Riz.Net terkait masalah ini. Gunakan format list dengan emoji ✅ ❌ ⚠️ 🔵. Contoh:
* ✅ **XX% Berhasil Sembuh Total:** ...
* ❌ **XX% Gagal/Ganti Komponen:** ...
* ⚠️ **XX% Error Lain Muncul:** ...]

[Kesimpulan awal dari data tersebut]

---

## 1. Bedah Masalah: Kenapa [Topik] Terjadi?
### ① [Penyebab 1]
[Penjelasan detail teknis]

### ② [Penyebab 2]
[Penjelasan detail, sertakan TABEL perbandingan jika ada]

---

## 2. Persiapan & Tools yang Dibutuhkan
[Tabel spesifikasi tools/bahan yang dibutuhkan]

> **⚠️ Peringatan Teknisi:**
> [Berikan peringatan penting tentang risiko yang mungkin terjadi jika salah langkah]

---

## 3. Cara Diagnosa & Cek Kondisi (Metode Advanced)
### A. Menggunakan PowerShell/CMD (Run as Administrator)
[Langkah-langkah detail. WAJIB sertakan CODE BLOCK powershell/cmd/terminal untuk diagnosa]

\`\`\`powershell
# Contoh command diagnosa
Get-Service | Where-Object {$_.Status -eq "Running"}
\`\`\`

---

## 4. Panduan Solusi Step-by-Step & Mitigasi Risiko
[Langkah-langkah perbaikan yang sangat detail dan step-by-step]

---

## 5. Solusi dari Riz.Net: Jangan Paksakan Device Anda!
[Paragraf persuasif mengapa harus ke teknisi jika ragu]

**CV Rizelwinhaner Teknologi (Riz.Net)**
Kami menyediakan solusi profesional:
- ✅ Diagnosa Awal GRATIS
- ✅ Garansi Servis 2 Bulan
- ✅ Teknisi Bersertifikat ATEI

**🏷️ Paket Layanan:**
- Basic Troubleshooting: Rp 100.000 - Rp 150.000
- Advanced Repair/Reinstall: Rp 200.000 - Rp 350.000
- Data Recovery & Backup: Rp 250.000 - Rp 500.000

**🎁 Promo Eksklusif Pembaca Blog**
Tunjukkan tangkapan layar artikel ini ke WhatsApp Admin kami!
Dapatkan Diskon 20% + Gratis "E-Book Daftar DNS Aman & Cepat 2026"

📲 WhatsApp: 0822-5766-0240
📍 Area Layanan: Jakarta Pusat & Remote (via TeamViewer untuk konsul)
Kode Promo: ${promoCode}

🛡️ Jaminan Kami:
✅ Garansi Sistem 30 Hari
✅ 100% Original
✅ Panduan PDF Eksklusif Pasca-Servis

---
*Disclaimer: Artikel ini ditulis berdasarkan pengalaman Tim Teknis Riz.Net menangani 1200+ device. Hasil mungkin bervariasi tergantung kondisi hardware.*`;
}

function log(message, type = 'info') {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${type.toUpperCase()}] ${message}`;
  console.log(logMessage);
  fs.appendFileSync(logFile, logMessage + '\n');
}

async function generateArticle(topic, index, total, retries = 3) {
  let slug = topic.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  
  if (slug.length > 80) {
    slug = slug.substring(0, 80).replace(/-[^-]*$/, '');
  }
  
  const filePath = path.join(outputDir, `${slug}.md`);

  if (fs.existsSync(filePath)) {
    log(`⏭️  [${index + 1}/${total}] SKIP (already exists): ${slug}`, 'skip');
    return { success: false, skipped: true };
  }
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    log(`🤖 [${index + 1}/${total}] Generating (Attempt ${attempt}/${retries}): ${topic}`, 'info');
    
    try {
      const prompt = buildPrompt(topic);
      const result = await model.generateContent(prompt);
      const response = await result.response;
      let content = response.text();
      
      content = content.trim();
      content = content.replace(/^```[a-z]*\n?/i, '').replace(/\n?```$/i, '');
      content = content.trim();
      
      fs.writeFileSync(filePath, content, 'utf-8');
      log(`✅ [${index + 1}/${total}] Saved: ${slug}.md`, 'success');
      return { success: true, skipped: false };
      
    } catch (error) {
      const errorMessage = error.message || '';
      const isRetryable = errorMessage.includes('429') || 
                          errorMessage.includes('503') || 
                          errorMessage.includes('quota') ||
                          errorMessage.includes('Rate limit');
                          
      if (isRetryable && attempt < retries) {
        let waitTime = 30000; 
        const match = errorMessage.match(/Please retry in (\d+)s/);
        if (match) {
          waitTime = (parseInt(match[1]) + 5) * 1000; 
        } else if (errorMessage.includes('503')) {
          waitTime = 60000; 
        }
        
        log(`⏳ [${index + 1}/${total}] Rate limit/Server busy. Waiting ${waitTime/1000}s before retry...`, 'warn');
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue; 
      }
      
      log(`❌ [${index + 1}/${total}] ERROR: ${errorMessage}`, 'error');
      const errorFile = path.join(__dirname, '../logs/generation-errors.log');
      fs.appendFileSync(errorFile, `[${new Date().toISOString()}] ${topic}\n${error.stack || errorMessage}\n\n`);
      
      if (errorMessage.includes('429') || errorMessage.includes('quota')) {
         log(`⏳ Quota exhausted. Waiting 60s before next topic...`, 'warn');
         await new Promise(resolve => setTimeout(resolve, 60000));
      }
      
      return { success: false, skipped: false, error: errorMessage };
    }
  }
}

async function runBatch(startIndex = 0, endIndex = articleTopics.length) {
  log(`\n${'='.repeat(80)}`, 'info');
  log(`🚀 STARTING BATCH GENERATION`, 'info');
  log(`📊 Total topics: ${articleTopics.length}`, 'info');
  log(`📍 Range: ${startIndex + 1} - ${endIndex}`, 'info');
  log(`${'='.repeat(80)}\n`, 'info');
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;
  
  const topicsToProcess = articleTopics.slice(startIndex, endIndex);
  
  for (let i = 0; i < topicsToProcess.length; i++) {
    const topic = topicsToProcess[i];
    const globalIndex = startIndex + i;
    
    const result = await generateArticle(topic, globalIndex, articleTopics.length);
    
    if (result.success) {
      successCount++;
    } else if (result.skipped) {
      skipCount++;
    } else {
      errorCount++;
    }
    
    if ((i + 1) % 5 === 0) {
      log(`\n📊 Progress: ${i + 1}/${topicsToProcess.length} | ✅ ${successCount} | ⏭️ ${skipCount} | ❌ ${errorCount}\n`, 'info');
    }
    
    if (i < topicsToProcess.length - 1) {
      log(`⏳ Waiting 15 seconds (rate limit prevention)...`, 'info');
      await new Promise(resolve => setTimeout(resolve, 15000));
    }
  }
  
  log(`\n${'='.repeat(80)}`, 'info');
  log(`🎉 BATCH COMPLETE!`, 'success');
  log(`✅ Success: ${successCount}`, 'success');
  log(`⏭️ Skipped: ${skipCount}`, 'info');
  log(`❌ Errors: ${errorCount}`, errorCount > 0 ? 'error' : 'info');
  log(`${'='.repeat(80)}\n`, 'info');
  
  if (successCount > 0) {
    log(`📝 NEXT STEPS:`, 'info');
    log(`1. Review generated articles in: content/articles/`, 'info');
    log(`2. Add real photos to each article (E-E-A-T requirement)`, 'info');
    log(`3. Run: pnpm run seo:generate`, 'info');
    log(`4. Run: pnpm build`, 'info');
    log(`5. Deploy to Vercel`, 'info');
    log(`6. Submit new URLs to Google Search Console`, 'info');
  }
}

const args = process.argv.slice(2);
let startIndex = 0;
let endIndex = articleTopics.length;

if (args.length > 0) {
  startIndex = parseInt(args[0]) || 0;
  endIndex = args.length > 1 ? parseInt(args[1]) : startIndex + 20;
}

runBatch(startIndex, endIndex).catch(error => {
  log(`💥 FATAL ERROR: ${error.message}`, 'error');
  process.exit(1);
});