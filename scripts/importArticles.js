// scripts/importArticles.js
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

// ── Muat .env.local ─────────────────────────────────────────────
const envPath = path.resolve(__dirname, '..', '.env.local');
const result = dotenv.config({ path: envPath, override: true });

if (result.error) {
  console.error('❌ Gagal muat .env.local:', result.error.message);
  process.exit(1);
}

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local');
  console.error('💡 Pastikan ada baris:');
  console.error('   SUPABASE_URL=https://your-project.supabase.co');
  console.error('   SUPABASE_SERVICE_ROLE_KEY=ey...');
  process.exit(1);
}

// ── Supabase client ─────────────────────────────────────────────
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
);

// ── Path artikel ────────────────────────────────────────────────
const ARTICLES_DIR = path.resolve(__dirname, '../content/articles');

// ── Helper ──────────────────────────────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function mdToHtml(md) {
  return md
    .split('\n')
    .filter(line => line.trim() !== '')
    .map(line => `<p>${line.trim()}</p>`)
    .join('\n');
}

// ── Main ────────────────────────────────────────────────────────
async function main() {
  if (!fs.existsSync(ARTICLES_DIR)) {
    console.error('[Error] ARTICLES_DIR not found:', ARTICLES_DIR);
    process.exit(1);
  }

  const files = fs.readdirSync(ARTICLES_DIR).filter(f => f.endsWith('.md'));
  console.log(`🔍 Found ${files.length} Markdown files.`);

  for (const file of files) {
    try {
      const fullPath = path.join(ARTICLES_DIR, file);
      const rawContent = fs.readFileSync(fullPath, 'utf8');

      // ✅ PERBAIKAN UTAMA: gray-matter returns { data, content }
      const { data: frontmatter, content: mdContent } = matter(rawContent);

      // Fallback jika tidak ada title
      const fallbackTitle = file.replace(/\.md$/, '').replace(/-/g, ' ');
      const title = (frontmatter.title || fallbackTitle).toString().trim();
      const slug = frontmatter.slug || slugify(title);

      const excerpt =
        frontmatter.excerpt ||
        mdContent
          .split('\n')
          .find(line => line.trim().length > 30 && !line.startsWith('#'))
          ?.slice(0, 160) || '';

      const html = mdToHtml(mdContent);
      const thumbnail = frontmatter.og_image || frontmatter.thumbnail || `/og/${slug}.jpg`;

      // Parse tags dengan aman
      let tags = [];
      if (Array.isArray(frontmatter.tags)) {
        tags = frontmatter.tags
          .map(t => String(t).trim())
          .filter(t => t.length > 0 && /^[a-zA-Z0-9\s\-_]+$/u.test(t));
      } else if (typeof frontmatter.tags === 'string') {
        tags = frontmatter.tags
          .split(',')
          .map(t => t.trim())
          .filter(t => t.length > 0 && /^[a-zA-Z0-9\s\-_]+$/u.test(t));
      }

      // ❌ JANGAN kirim `id` — biarkan Supabase generate UUID otomatis
      const article = {
        title: title,
        slug: slug,
        excerpt: excerpt.trim(),
        content_html: html,
        thumbnail: thumbnail,
        tags: tags,
        is_published: true,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('articles')
        .upsert(article, { onConflict: 'slug' });

      if (error) {
        console.error(`[❌ Error] Upsert "${slug}":`, error.message);
      } else {
        console.log(`[✅ Success] Upserted: ${slug}`);
      }
    } catch (err) {
      console.error(`[💥 Fatal] File "${file}":`, err.message);
    }
  }

  console.log('✅ All articles processed successfully.');
}

main().catch((err) => {
  console.error('Unhandled error:', err);
  process.exit(1);
});