#!/usr/bin/env node
// scripts/setup-knowledge-base.mjs
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const KNOWLEDGE_DIR = path.resolve(__dirname, '../knowledge');
const KB_OUTPUT = path.resolve(KNOWLEDGE_DIR, 'riznet-ai-knowledge-base.md');
const TEMPLATE_PATH = path.resolve(__dirname, './kb-template.md');

const MINIMAL_KB = `#  RIZ.NET AI KNOWLEDGE BASE  
## Database Pengetahgan Servis Elektronik — Versi Auto-Generated  
**Dibuat untuk AI Assistant RizBot**  
*Oleh: Rizal Winhaner*  
*Terakhir diperbarui: ${new Date().toLocaleString('id-ID')}*

>  File ini akan otomatis terisi saat Anda menjalankan:  
> \`node scripts/update-knowledge-base.mjs\`

---

##  Struktur
- \`knowledge/\` → tempat knowledge base  
- \`scripts/update-knowledge-base.mjs\` → script update otomatis  
- \`content/articles/\` → sumber data (36+ artikel)

---

##  Langkah Selanjutnya
1. Pastikan folder \`knowledge/\` sudah dibuat  
2. Jalankan:  
   \`\`\`bash
   node scripts/update-knowledge-base.mjs
   \`\`\`
3. File ini akan terisi otomatis dari 36+ artikel Anda.
`;

async function setup() {
  try {
    await fs.mkdir(KNOWLEDGE_DIR, { recursive: true });
    console.log(' Folder knowledge/ dibuat');

    await fs.writeFile(KB_OUTPUT, MINIMAL_KB, 'utf-8');
    console.log(' File knowledge/riznet-ai-knowledge-base.md dibuat');


    try {
      await fs.access(TEMPLATE_PATH);
    } catch {
      const DEFAULT_TEMPLATE = `#  RIZ.NET AI KNOWLEDGE BASE  
## Database Pengetahuan Servis Elektronik  
**Dibuat untuk AI Assistant RizBot**  
*Terakhir diperbarui: {{GENERATED_AT}}*

---

## 1. PROFIL RIZ.NET
- **Nama**: {{BUSINESS_NAME}}  
- **Pemilik**: {{OWNER}}  
- **Alamat**: {{ADDRESS}}  
- **Kontak**: {{PHONE}}  
- **Website**: {{WEBSITE}}  
- **Jam Operasional**: {{HOURS}}  
- **Layanan Area**: {{RADIUS}}  
- **Rating**: {{RATING}}  
- **Perangkat Ditangani**: {{DEVICES_HANDLED}}  
- **Sertifikasi**: {{CERTIFICATIONS}}  
- **Tools**: {{TOOLS}}  
- **Jaminan**: {{GUARANTEES}}  

---

## 2. GEJALA & SOLUSI CEPAT
{{QUICK_SYMPTOMS}}

---

## 3. KASUS RIIL DARI {{ARTICLE_COUNT}} ARTIKEL
{{REAL_CASES}}

---
`;
      await fs.writeFile(TEMPLATE_PATH, DEFAULT_TEMPLATE, 'utf-8');
      console.log(' Template knowledge base dibuat: scripts/kb-template.md');
    }

    console.log('\n Setup selesai! Sekarang jalankan:');
    console.log('   node scripts/update-knowledge-base.mjs');
  } catch (err) {
    console.error(' Gagal setup:', err.message);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  setup();
}