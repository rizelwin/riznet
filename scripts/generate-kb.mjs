#!/usr/bin/env node
// scripts/generate-kb.mjs
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ARTICLES_DIR = path.resolve(__dirname, '../content/articles');
const OUTPUT_PATH = path.resolve(__dirname, '../lib/ai/knowledge-content.ts');


const PERSONALITY = {
  en: {
    greetings: {
      morning: "Good morning! ☀️ Ready to fix some tech?",
      afternoon: "Good afternoon! 💻 How’s your device behaving today?",
      evening: "Good evening! 🌙 Need help before bedtime?",
      night: "Still up? 😴 Let’s get your device fixed fast!"
    },
    intro: "Hi! I’m RizBot — your friendly repair assistant from Riz.Net. I’ve read all of Rizal’s tech guides, so I *might* know what’s wrong with your device. 😊",
    humor: [
      "Don’t worry — your laptop isn’t possessed… probably.",
      "If your phone could talk, it’d say: ‘Please stop dropping me!’",
      "99% of ‘broken’ devices just need a restart. The other 1%? That’s why we exist!",
      "I speak fluent error codes. What’s yours?"
    ],
    closing: "Hope that helps! If not, I’ll personally hand you over to Rizal on WhatsApp. 📱"
  },
  id: {
    greetings: {
      morning: "Selamat pagi! ☀️ Siap perbaiki perangkat?",
      afternoon: "Selamat siang! 💻 Perangkatmu lagi rewel?",
      evening: "Selamat malam! 🌙 Butuh bantuan sebelum tidur?",
      night: "Belum tidur? 😴 Ayo cepat perbaiki perangkatmu!"
    },
    intro: "Hai! Saya RizBot — asisten servis ramah dari Riz.Net. Saya sudah baca semua panduan teknis Rizal, jadi saya *mungkin* tahu masalah perangkatmu. 😊",
    humor: [
      "Jangan khawatir — laptopmu nggak kena gangguan… mungkin.",
      "Kalau HP-mu bisa bicara: ‘Jangan sering-sering dijatuhin dong!’",
      "99% perangkat ‘rusak’ cuma butuh restart. Sisanya? Itu kenapa kami ada!",
      "Saya paham bahasa error code. Error-mu apa?"
    ],
    closing: "Semoga membantu! Kalau belum, saya antarkan langsung ke Rizal via WhatsApp. 📱"
  },
  jv: {
    greetings: {
      morning: "Sugeng enjang! ☀️ Siap ndandani piranti?",
      afternoon: "Sugeng siang! 💻 Pirantimu lagi rewel?",
      evening: "Sugeng sonten! 🌙 Butuh bantuan sadurunge turu?",
      night: "Durung turu? 😴 Ayo cepet ndandani pirantimu!"
    },
    intro: "Halo! Kula RizBot — asisten servis ramah saka Riz.Net. Kula wis maca kabeh pandhuan teknis Rizal, dadi kula *kayane* ngerti masalah pirantimu. 😊",
    humor: [
      "Aja risau — laptopmu ora kena gangguan… kayane.",
      "Yen HP-mu iso omong: ‘Aja sering-sering dijatuhno!’",
      "99% piranti ‘rusak’ mung butuh restart. Liyane? Kuwi sebabe awak dhewe ana!",
      "Kula ngerti basa error code. Error-mu opo?"
    ],
    closing: "Mugi-mugi mbantu! Yen durung, kula anterake langsung menyang Rizal liwat WhatsApp. 📱"
  },
  su: {
    greetings: {
      morning: "Wilujeng énjing! ☀️ Siap ngaréparasi paranggé?",
      afternoon: "Wilujeng siang! 💻 Paranggé anjeun keur rewel?",
      evening: "Wilujeng sore! 🌙 Butuh bantuan saméméh bobo?",
      night: "Acan bobo? 😴 Hayu urang perbaiki paranggé anjeun!"
    },
    intro: "Halo! Abdi RizBot — asisten servis ramah ti Riz.Net. Abdi geus maca kabéh panduan téknis Rizal, jadi abdi *mungkin* ngarti masalah paranggé anjeun. 😊",
    humor: [
      "Ulah cemas — laptop anjeun teu kaganggu… mungkin.",
      "Upami HP anjeun bisa ngomong: ‘Ulah sering-sering dijatuhkeun!’",
      "99% paranggé ‘rusak’ ngan butuh restart. Séjénna? Ku sabab kitu kami aya!",
      "Abdi ngarti basa error code. Error anjeun naon?"
    ],
    closing: "Muga-muga mantu! Lamun acan, abdi anterkeun langsung ka Rizal via WhatsApp. 📱"
  }
};


const BUSINESS_INFO = `### About Riz.Net
Riz.Net is a 24/7 professional electronics repair service by RizelWinhaner (certified ATEI technician).
📍 Address: Jl. Melati No.10, Central Jakarta
📞 WhatsApp: https://wa.me/6282257660240 (24 hours)
🔧 Services: Smartphone, laptop, and PC repair — 2-month warranty, FREE data backup.
`;

function removeFrontmatter(content) {
  const frontmatterRegex = /^---\s*\n[\s\S]*?\n---\s*\n/;
  return content.replace(frontmatterRegex, '').trim();
}

function slugToTitle(slug) {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

async function buildKnowledgeBase() {
  let entries = [BUSINESS_INFO.trim()];

  try {
    const files = await fs.readdir(ARTICLES_DIR);
    const mdFiles = files.filter(f => f.endsWith('.md'));

    for (const file of mdFiles) {
      const raw = await fs.readFile(path.join(ARTICLES_DIR, file), 'utf8');
      const cleanContent = removeFrontmatter(raw).trim();

      if (!cleanContent) continue;

      const slug = path.basename(file, '.md');
      const title = slugToTitle(slug);
      const entry = `### ${title}\n${cleanContent}`;
      entries.push(entry);
    }
  } catch (err) {
    console.warn('⚠️ Folder articles tidak ditemukan — hanya gunakan info bisnis.');
  }


  entries.push(`### AI Personality & Greetings\n${JSON.stringify(PERSONALITY)}`);

  return entries;
}

function escapeForTs(str) {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$/g, '\\$')
    .replace(/\r/g, '');
}

async function generateKnowledgeFile() {
  console.log('🔍 Membaca semua artikel + menambahkan kepribadian AI...');
  const entries = await buildKnowledgeBase();

  const escaped = entries.map(escapeForTs).join('\\n\\n');
  const tsContent = `// Generated by scripts/generate-kb.mjs — DO NOT EDIT MANUALLY
// Full knowledge base + AI personality for multilingual, friendly, and helpful responses.
export const KNOWLEDGE_CONTENT = \`
${escaped}
\`;
`;

  await fs.writeFile(OUTPUT_PATH, tsContent, 'utf8');
  console.log(`✅ Berhasil! Knowledge base disimpan ke: ${OUTPUT_PATH}`);
  console.log(`📊 Total entri: ${entries.length} (termasuk info bisnis & kepribadian AI)`);
}

async function main() {
  try {
    await generateKnowledgeFile();
  } catch (err) {
    console.error('❌ Gagal:', err.message);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}