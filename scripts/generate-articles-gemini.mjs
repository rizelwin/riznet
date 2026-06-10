import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Setup
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '../content/articles');
const logFile = path.join(__dirname, '../logs/article-generation.log');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE');
const model = genAI.getGenerativeModel({ 
  model: 'gemini-2.0-flash',
  generationConfig: {
    temperature: 0.7,
    topP: 0.9,
    maxOutputTokens: 8192,
  }
});

// 100 JUDUL ARTIKEL (High-Traffic Keywords)
const articleTopics = [
  // BATCH 1: ERROR KODE WINDOWS (20)
  "Cara atasi error 0x80070002 di Windows 11 saat update",
  "Fix error 0x800f0922 Windows 10 gagal install update",
  "Cara mengatasi error 0xc000007b aplikasi tidak bisa dibuka",
  "Solusi error 0x80070005 access denied Windows 11",
  "Cara fix error BSOD CRITICAL_PROCESS_DIED Windows 10",
  "Atasi error 0x80240017 Windows Update tidak bisa jalan",
  "Cara mengatasi error 0x8007000D saat install aplikasi",
  "Fix error INACCESSIBLE_BOOT_DEVICE Windows 11",
  "Cara atasi error 0x8007007E DLL tidak ditemukan",
  "Solusi error MEMORY_MANAGEMENT BSOD Windows 10",
  "Cara fix error 0x80070057 parameter tidak benar",
  "Atasi error KERNEL_SECURITY_CHECK_FAILURE Windows 11",
  "Fix error DPC_WATCHDOG_VIOLATION BSOD laptop",
  "Cara atasi error 0x80070020 proses tidak bisa diakses",
  "Solusi error SYSTEM_THREAD_EXCEPTION_NOT_HANDLED",
  "Cara fix error 0x80070643 instalasi gagal total",
  "Atasi error IRQL_NOT_LESS_OR_EQUAL Windows 11",
  "Cara mengatasi error 0x8007000E out of memory",
  "Fix error VIDEO_TDR_FAILURE BSOD saat main game",
  "Cara atasi error 0x8007000F device tidak berfungsi",
  
  // BATCH 2: MASALAH SPESIFIK MEREK HP (30)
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
  "Cara mengatasi HP Realme Narzo 60 speaker pecah",
  "Solusi HP Xiaomi Poco X5 tidak bisa cas wireless",
  "Cara fix HP Samsung A24 sinyal 4G hilang",
  "Atasi HP Oppo Find N2 Flip layar lipat error",
  "Cara mengatasi HP Vivo T2 5G cepat panas",
  "Solusi HP Infinix Zero 30 kamera malam buram",
  "Cara fix HP iPhone 14 Pro baterai drop drastis",
  "Atasi HP Realme GT Neo 5 tidak bisa fast charging",
  "Cara mengatasi HP Samsung S24 Ultra stylus error",
  "Solusi HP Xiaomi 14 Pro layar sentuh ghost touch",
  
  // BATCH 3: GAMING & OVERHEATING (20)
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
  "Cara optimasi RAM laptop 8GB untuk main game berat",
  "Fix laptop Razer Blade cepat panas main Cyberpunk",
  "Cara atasi laptop gaming lemot setelah upgrade SSD",
  "Solusi laptop Acer Nitro 5 layar flicker saat gaming",
  "Cara setting power plan laptop gaming untuk performa max",
  "Atasi laptop MSI Cyborg tidak bisa detect GPU external",
  "Cara optimasi driver NVIDIA untuk laptop gaming",
  "Solusi laptop HP Victus battery drain saat main game",
  "Cara atasi laptop Lenovo IdeaPad Gaming 3 WiFi putus",
  "Fix laptop ASUS ROG Strix RGB keyboard tidak nyala",
  
  // BATCH 4: JARINGAN & INTERNET (15)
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
  "Cara fix WiFi Limited Access di Windows 11",
  "Atasi laptop tidak bisa detect WiFi 5GHz",
  "Cara reset network settings Windows 11 tanpa hilang data",
  "Solusi WiFi speed test lambat padahal paket 100Mbps",
  "Cara fix ERR_NAME_NOT_RESOLVED domain tidak bisa dibuka",
  
  // BATCH 5: DATA RECOVERY & BACKUP (15)
  "Cara recover foto terhapus di HP Android tanpa root",
  "Solusi hardisk external tidak terdeteksi di Windows 11",
  "Cara backup WhatsApp ke Google Drive otomatis",
  "Fix SD card korup tidak bisa dibuka di HP Android",
  "Cara recover data dari SSD yang gagal boot",
  "Solusi flashdisk write protected tidak bisa dihapus",
  "Cara backup iPhone ke PC tanpa iTunes",
  "Atasi file corrupt tidak bisa dibuka di Windows",
  "Cara recover video terhapus di iPhone tanpa backup",
  "Solusi hardisk bunyi klik-klik tidak terdeteksi",
  "Cara backup data HP sebelum servis ke teknisi",
  "Fix USB drive tidak bisa eject safely di Windows",
  "Cara recover kontak terhapus di HP Samsung",
  "Solusi Google Drive penuh tidak bisa backup foto",
  "Cara backup chat Telegram ke local storage"
];

// PROMPT TEMPLATE (Optimized for E-E-A-T & Local Context)
function buildPrompt(topic) {
  const today = new Date().toISOString().split('T')[0];
  const slug = topic.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .substring(0, 80);
  
  return `Kamu adalah Rizelwinhaner, ATEI-Certified Electronics Technician dengan 10+ tahun pengalaman, pemilik Riz.Net Official di Jakarta. Kamu sudah menangani 1200+ device (HP, laptop, PC).

TUGAS: Tulis artikel blog teknis 1500-2000 kata tentang: "${topic}"

ATURAN WAJIB:
1. Bahasa Indonesia natural, santai tapi profesional (seperti teknisi menjelaskan ke customer)
2. Sertakan 1-2 "pengalaman pribadi" realistis (contoh: "Minggu lalu ada customer bawa device dengan kasus serupa di workshop kami di Jakarta Pusat...")
3. Berikan solusi step-by-step yang SANGAT detail (bisa langsung dipraktekkan)
4. Sertakan WARNING ⚠️ di langkah yang berisiko (bisa bikin device rusak)
5. Sebutkan estimasi biaya servis di Jakarta (contoh: "Kalau tidak berani, bawa ke bengkel seperti Riz.Net, biayanya sekitar Rp 200-350rb")
6. Di akhir, berikan CTA WhatsApp: "Butuh bantuan? Chat Riz.Net di wa.me/6282257660240 - konsultasi GRATIS 24 jam"
7. Sisipkan 2-3 internal link ke artikel Riz.Net lain (gunakan format: [Judul Artikel](/slug-artikel))

FORMAT OUTPUT HARUS MARKDOWN MURNI (TANPA CODEBLOCK \`\`\`markdown):
---
title: "${topic} - Panduan Lengkap 2026"
description: "Panduan lengkap ${topic.toLowerCase()}. Solusi step-by-step dari teknisi ATEI bersertifikat. Konsultasi GRATIS via WhatsApp 24 jam."
date: "${today}"
author: "RizelWinhaner"
tags: ["tech", "troubleshooting", "repair", "windows"]
featured_image: "/og/${slug}.jpg"
---

# ${topic}

[Paragraf pembuka yang engaging, 100-150 kata, langsung sebut masalah dan janji solusi]

## 🔍 Kenapa Masalah Ini Terjadi?
[Penjelasan teknis tapi mudah dipahami, 200-300 kata]

## ⚠️ Persiapan Sebelum Mulai
[List tools/bahan yang dibutuhkan]

## 🛠️ Cara Mengatasi (Step-by-Step)

### Langkah 1: [Judul Langkah]
[Detail sangat spesifik, 100-150 kata]

### Langkah 2: [Judul Langkah]
[Detail...]

### Langkah 3: [Judul Langkah]
[Detail...]

## 💰 Estimasi Biaya Jika ke Teknisi
- [Jenis servis 1]: Rp XXX - Rp XXX
- [Jenis servis 2]: Rp XXX - Rp XXX
- [Jenis servis 3]: Rp XXX - Rp XXX

## ❓ FAQ
**Q: [Pertanyaan umum 1]?**
A: [Jawaban singkat]

**Q: [Pertanyaan umum 2]?**
A: [Jawaban singkat]

**Q: [Pertanyaan umum 3]?**
A: [Jawaban singkat]

## 📞 Butuh Bantuan Profesional?
Jika langkah di atas terlalu berisiko atau device Anda masih bermasalah, tim Riz.Net Official siap membantu:
- ✅ Konsultasi GRATIS via WhatsApp 24 jam
- ✅ Diagnosa awal GRATIS
- ✅ Garansi servis 2 bulan
- ✅ Teknisi bersertifikat ATEI
- ✅ Workshop di Jakarta Pusat (bisa on-site ke Depok)

👉 **Chat sekarang: [wa.me/6282257660240](https://wa.me/6282257660240)**

---
*Artikel ditulis oleh Rizelwinhaner, ATEI-Certified Technician. Pengalaman 10+ tahun menangani 1200+ device.*`;
}

// Logging function
function log(message, type = 'info') {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] [${type.toUpperCase()}] ${message}`;
  console.log(logMessage);
  
  // Append to log file
  fs.appendFileSync(logFile, logMessage + '\n');
}

// Generate single article
async function generateArticle(topic, index, total) {
  const slug = topic.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .substring(0, 80);
  
  const filePath = path.join(outputDir, `${slug}.md`);
  
  // Skip if already exists
  if (fs.existsSync(filePath)) {
    log(`⏭️  [${index + 1}/${total}] SKIP (already exists): ${slug}`, 'skip');
    return { success: false, skipped: true };
  }
  
  log(`🤖 [${index + 1}/${total}] Generating: ${topic}`, 'info');
  
  try {
    const prompt = buildPrompt(topic);
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let content = response.text();
    
    // Clean up: Remove markdown codeblock wrapper if present
    content = content.replace(/^```markdown\n?/gm, '').replace(/\n?```$/gm, '');
    
    // Save to file
    fs.writeFileSync(filePath, content, 'utf-8');
    
    log(`✅ [${index + 1}/${total}] Saved: ${slug}.md`, 'success');
    return { success: true, skipped: false };
    
  } catch (error) {
    log(`❌ [${index + 1}/${total}] ERROR: ${error.message}`, 'error');
    
    // Save error to separate file for debugging
    const errorFile = path.join(__dirname, '../logs/generation-errors.log');
    fs.appendFileSync(errorFile, `[${new Date().toISOString()}] ${topic}\n${error.stack}\n\n`);
    
    return { success: false, skipped: false, error: error.message };
  }
}

// Main execution
async function runBatch(startIndex = 0, endIndex = articleTopics.length) {
  log(`\n${'='.repeat(80)}`, 'info');
  log(`🚀 STARTING BATCH GENERATION`, 'info');
  log(`📊 Total topics: ${articleTopics.length}`, 'info');
  log(`📍 Range: ${startIndex + 1} - ${endIndex}`, 'info');
  log(`${'='.repeat(80)}\n`, 'info');
  
  // Ensure output directory exists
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
    
    // Progress summary every 5 articles
    if ((i + 1) % 5 === 0) {
      log(`\n📊 Progress: ${i + 1}/${topicsToProcess.length} | ✅ ${successCount} | ⏭️ ${skipCount} | ❌ ${errorCount}\n`, 'info');
    }
    
    // Rate limiting: Gemini Flash free tier = 15 RPM (1 request per 4 seconds)
    // Using 5 seconds to be safe
    if (i < topicsToProcess.length - 1) {
      log(`⏳ Waiting 5 seconds (rate limit)...`, 'info');
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
  
  // Final summary
  log(`\n${'='.repeat(80)}`, 'info');
  log(`🎉 BATCH COMPLETE!`, 'success');
  log(`✅ Success: ${successCount}`, 'success');
  log(`⏭️ Skipped: ${skipCount}`, 'info');
  log(`❌ Errors: ${errorCount}`, errorCount > 0 ? 'error' : 'info');
  log(`${'='.repeat(80)}\n`, 'info');
  
  // Next steps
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

// Parse command line arguments
const args = process.argv.slice(2);
let startIndex = 0;
let endIndex = articleTopics.length;

if (args.length > 0) {
  startIndex = parseInt(args[0]) || 0;
  endIndex = args.length > 1 ? parseInt(args[1]) : startIndex + 20;
}

// Run
runBatch(startIndex, endIndex).catch(error => {
  log(`💥 FATAL ERROR: ${error.message}`, 'error');
  process.exit(1);
});