#!/usr/bin/env node
/**
 * Sitemap Generator - Riz.Net Official
 * 
 * Auto-detects deployment mode and generates appropriate sitemap format
 * 
 * Usage:
 *   node scripts/seo/generate-sitemap.mjs [--static|--server|--force]
 */

import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

// ===== CONFIGURATION =====
const CONFIG = {
  baseUrl: 'https://riznetofficial.com',
  paths: {
    articles: 'content/articles',
    appDir: 'app',
    publicDir: 'public',
    nextConfig: 'next.config.mjs',
  },
  staticPages: [
    { path: '/', priority: 1.0, changeFreq: 'daily' },
    { path: '/id', priority: 0.8, changeFreq: 'weekly' },
    { path: '/search', priority: 0.6, changeFreq: 'daily' },
    { path: '/services', priority: 0.9, changeFreq: 'weekly' },
    { path: '/tracking', priority: 0.7, changeFreq: 'daily' },
    { path: '/garansi', priority: 0.6, changeFreq: 'monthly' },
    { path: '/blog', priority: 0.9, changeFreq: 'daily' },
    { path: '/artikel', priority: 0.9, changeFreq: 'daily' },
    { path: '/update-news', priority: 0.7, changeFreq: 'daily' },
    { path: '/reviews', priority: 0.7, changeFreq: 'weekly' },
    { path: '/testimoni', priority: 0.6, changeFreq: 'weekly' },
    { path: '/about', priority: 0.5, changeFreq: 'monthly' },
    { path: '/contact', priority: 0.6, changeFreq: 'monthly' },
    { path: '/faq', priority: 0.6, changeFreq: 'monthly' },
    { path: '/help', priority: 0.5, changeFreq: 'monthly' },
    { path: '/api-docs', priority: 0.4, changeFreq: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/terms', priority: 0.3, changeFreq: 'yearly' },
    { path: '/cookie', priority: 0.3, changeFreq: 'yearly' },
    { path: '/disclaimer', priority: 0.3, changeFreq: 'yearly' },
    { path: '/copyright', priority: 0.3, changeFreq: 'yearly' },
    { path: '/subscribe', priority: 0.5, changeFreq: 'monthly' },
    { path: '/downloads', priority: 0.6, changeFreq: 'weekly' },
    { path: '/offline', priority: 0.2, changeFreq: 'yearly' },
    { path: '/not-found', priority: 0.1, changeFreq: 'yearly' },
    { path: '/follow', priority: 0.5, changeFreq: 'weekly' },
    { path: '/why-choose-riznet', priority: 0.6, changeFreq: 'monthly' },
    { path: '/security', priority: 0.4, changeFreq: 'monthly' },
  ],
};

// ===== CLI PARSING =====
const args = process.argv.slice(2);
const FLAGS = {
  static: args.includes('--static'),
  server: args.includes('--server'),
  force: args.includes('--force'),
  help: args.includes('--help') || args.includes('-h'),
};

if (FLAGS.help) {
  console.log(`
\x1b[1mSitemap Generator - Riz.Net Official\x1b[0m

Usage:
  node scripts/seo/generate-sitemap.mjs [options]

Options:
  --static   Force static mode (generate to public/sitemap.xml)
  --server   Force server mode (generate to app/sitemap.ts)
  --force    Overwrite without creating backup
  -h, --help Show this help message

Examples:
  node scripts/seo/generate-sitemap.mjs
  node scripts/seo/generate-sitemap.mjs --static
  node scripts/seo/generate-sitemap.mjs --server --force
  `);
  process.exit(0);
}

// ===== LOGGING =====
const log = {
  info: (msg) => console.log(`\x1b[36mℹ\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => console.error(`\x1b[31m✗\x1b[0m ${msg}`),
};

// ===== UTILITIES =====
function resolvePath(...segments) {
  return path.join(ROOT, ...segments);
}

async function ensureDir(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

async function safeWrite(filePath, content, { backup = !FLAGS.force } = {}) {
  await ensureDir(path.dirname(filePath));
  
  if (backup && fsSync.existsSync(filePath)) {
    const backupPath = `${filePath}.backup-${Date.now()}`;
    await fs.rename(filePath, backupPath);
    log.info(`Backed up: ${path.relative(ROOT, backupPath)}`);
  }
  
  await fs.writeFile(filePath, content, 'utf8');
}

function escapeXml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrl(routePath = '') {
  if (!routePath || routePath === '/') return `${CONFIG.baseUrl}/`;
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${CONFIG.baseUrl}${clean.replace(/\/+$/, '')}`;
}

// ===== DETECTION =====
async function detectOutputMode() {
  if (FLAGS.static) return 'static';
  if (FLAGS.server) return 'server';
  
  const configPath = resolvePath(CONFIG.paths.nextConfig);
  try {
    const content = await fs.readFile(configPath, 'utf8');
    const isStaticExport = /output\s*:\s*['"]export['"]/.test(content);
    return isStaticExport ? 'static' : 'server';
  } catch {
    log.warn('next.config.mjs not found, defaulting to server mode');
    return 'server';
  }
}

// ===== ARTICLE PARSING =====
async function getAllArticles() {
  const articlesDir = resolvePath(CONFIG.paths.articles);
  
  try {
    const files = await fs.readdir(articlesDir);
    const mdFiles = files.filter(f => f.endsWith('.md') || f.endsWith('.mdx'));
    
    const articles = [];
    
    for (const file of mdFiles) {
      try {
        const slug = file.replace(/\.(md|mdx)$/, '');
        const fullPath = path.join(articlesDir, file);
        const content = await fs.readFile(fullPath, 'utf8');
        
        // Extract publishedAt from frontmatter
        const publishedMatch = content.match(/publishedAt:\s*['"]?([^'"\n]+)/i);
        let publishedAt = new Date().toISOString();
        
        if (publishedMatch) {
          const dateStr = publishedMatch[1].trim();
          const date = new Date(dateStr);
          if (!isNaN(date.getTime())) {
            publishedAt = date.toISOString();
          }
        }
        
        articles.push({ slug, publishedAt });
      } catch (err) {
        log.warn(`Failed to parse ${file}: ${err.message}`);
      }
    }
    
    // Sort by date (newest first)
    articles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
    
    return articles;
  } catch (err) {
    log.warn(`Cannot read articles directory: ${err.message}`);
    return [];
  }
}

// ===== CLEANUP CONFLICTS =====
async function cleanupConflicts(mode) {
  log.info('Checking for conflicts...');
  
  const conflicts = [];
  
  if (mode === 'server') {
    // Remove static versions
    const staticFiles = [
      resolvePath(CONFIG.paths.publicDir, 'sitemap.xml'),
    ];
    
    for (const file of staticFiles) {
      if (fsSync.existsSync(file)) {
        await fs.unlink(file);
        conflicts.push(path.relative(ROOT, file));
      }
    }
  } else {
    // Remove server versions
    const appFiles = [
      resolvePath(CONFIG.paths.appDir, 'sitemap.ts'),
    ];
    
    for (const file of appFiles) {
      if (fsSync.existsSync(file)) {
        await fs.unlink(file);
        conflicts.push(path.relative(ROOT, file));
      }
    }
  }
  
  if (conflicts.length > 0) {
    log.warn(`Removed ${conflicts.length} conflicting file(s):`);
    conflicts.forEach(f => console.log(`   - ${f}`));
  } else {
    log.success('No conflicts found');
  }
}

// ===== GENERATE SERVER MODE =====
async function generateServerSitemap(articles) {
  log.info('Generating server-mode sitemap (app/sitemap.ts)...');
  
  const staticEntries = CONFIG.staticPages.map(page => {
    const url = buildUrl(page.path);
    return `    {
      url: '${url}',
      lastModified: new Date(),
      changeFrequency: '${page.changeFreq}',
      priority: ${page.priority},
    }`;
  }).join(',\n');
  
  const articleEntries = articles.map(article => {
    const url = buildUrl(article.slug);
    const lastModified = `new Date('${article.publishedAt}')`;
    return `    {
      url: '${url}',
      lastModified: ${lastModified},
      changeFrequency: 'monthly',
      priority: 0.8,
    }`;
  }).join(',\n');
  
  const content = `// Auto-generated by scripts/seo/generate-sitemap.mjs
import type { MetadataRoute } from 'next';

export const revalidate = 3600; // Revalidate every hour

export default function sitemap(): MetadataRoute.Sitemap {
  return [
${staticEntries}${articleEntries ? ',\n' + articleEntries : ''}
  ];
}
`;
  
  const outPath = resolvePath(CONFIG.paths.appDir, 'sitemap.ts');
  await safeWrite(outPath, content);
  
  const totalUrls = CONFIG.staticPages.length + articles.length;
  log.success(`sitemap.ts → ${path.relative(ROOT, outPath)} (${totalUrls} URLs)`);
}

// ===== GENERATE STATIC MODE =====
async function generateStaticSitemap(articles) {
  log.info('Generating static-mode sitemap (public/sitemap.xml)...');
  
  const staticEntries = CONFIG.staticPages.map(page => {
    const url = buildUrl(page.path);
    const lastMod = new Date().toISOString().split('T')[0];
    return `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  }).join('\n');
  
  const articleEntries = articles.map(article => {
    const url = buildUrl(article.slug);
    const date = new Date(article.publishedAt);
    const lastMod = isNaN(date.getTime()) 
      ? new Date().toISOString().split('T')[0] 
      : date.toISOString().split('T')[0];
    
    return `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  }).join('\n');
  
  const content = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticEntries}
${articleEntries}
</urlset>
`;
  
  const outPath = resolvePath(CONFIG.paths.publicDir, 'sitemap.xml');
  await safeWrite(outPath, content);
  
  const totalUrls = CONFIG.staticPages.length + articles.length;
  log.success(`sitemap.xml → ${path.relative(ROOT, outPath)} (${totalUrls} URLs)`);
}

// ===== MAIN =====
async function main() {
  console.log('\n\x1b[1m🗺️  Sitemap Generator - Riz.Net Official\x1b[0m\n');
  
  const mode = await detectOutputMode();
  log.info(`Mode: \x1b[1m${mode}\x1b[0m ${mode === 'static' ? '(output: export)' : '(server-side)'}`);
  
  const articles = await getAllArticles();
  if (articles.length === 0) {
    log.warn('No articles found. Generating sitemap for static pages only.');
  } else {
    log.info(`Found ${articles.length} article(s)`);
  }
  
  await cleanupConflicts(mode);
  
  if (mode === 'server') {
    await generateServerSitemap(articles);
  } else {
    await generateStaticSitemap(articles);
  }
  
  const totalUrls = CONFIG.staticPages.length + articles.length;
  console.log(`\n\x1b[1m✅ Sitemap generation completed!\x1b[0m`);
  console.log(`   Mode: ${mode}`);
  console.log(`   Static pages: ${CONFIG.staticPages.length}`);
  console.log(`   Articles: ${articles.length}`);
  console.log(`   Total URLs: ${totalUrls}\n`);
}

main().catch(err => {
  log.error(`Fatal error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});