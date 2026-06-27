#!/usr/bin/env node
/**
 * SEO Automation Script - Riz.Net Official
 * 
 * Enterprise-grade: No backup files, atomic writes, idempotent
 * 
 * Usage:
 *   node scripts/seo/generate-all.mjs [--static|--server|--verbose]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

// ===== CONFIGURATION =====
const CONFIG = {
  baseUrl: 'https://riznetofficial.com',
  siteName: 'Riz.Net Official',
  siteDescription: 'Tips teknologi, update layanan, dan panduan perbaikan dari teknisi bersertifikat ATEI.',
  locale: 'id-ID',
  author: 'Rizelwinhaner',
  
  paths: {
    articles: 'content/articles',
    ogImages: 'public/og',
    appDir: 'app',
    publicDir: 'public',
    libSeo: 'lib/seo',
    logs: 'logs',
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
  verbose: args.includes('--verbose') || args.includes('-v'),
  help: args.includes('--help') || args.includes('-h'),
};

if (FLAGS.help) {
  console.log(`
\x1b[1mSEO Automation Script - Riz.Net Official\x1b[0m

Usage:
  node scripts/seo/generate-all.mjs [options]

Options:
  --static   Force static mode (generate to public/)
  --server   Force server mode (generate to app/)
  --verbose  Show detailed logs
  -h, --help Show this help message
`);
  process.exit(0);
}

// ===== LOGGING =====
const log = {
  info: (msg) => FLAGS.verbose && console.log(`\x1b[36mℹ\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => console.error(`\x1b[31m✗\x1b[0m ${msg}`),
  step: (msg) => console.log(`\n\x1b[35m→\x1b[0m ${msg}`),
};

// ===== UTILITIES =====
function resolvePath(...segments) {
  return path.join(ROOT, ...segments);
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * ATOMIC WRITE - Enterprise standard
 * Write to temp file first, then rename (atomic operation)
 * NO BACKUP - auto-generated files are safe to overwrite
 */
function atomicWrite(filePath, content) {
  ensureDir(path.dirname(filePath));
  
  const tempPath = `${filePath}.tmp-${process.pid}`;
  
  try {
    // Write to temp file
    fs.writeFileSync(tempPath, content, 'utf8');
    
    // Atomic rename (replace existing file)
    fs.renameSync(tempPath, filePath);
  } catch (err) {
    // Cleanup temp file on error
    if (fs.existsSync(tempPath)) {
      fs.unlinkSync(tempPath);
    }
    throw err;
  }
}

function buildUrl(routePath = '') {
  if (!routePath || routePath === '/') return `${CONFIG.baseUrl}/`;
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${CONFIG.baseUrl}${clean.replace(/\/+$/, '')}`;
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

function cdata(str) {
  if (!str) return '';
  return `<![CDATA[${String(str).replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

function formatDateRFC822(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return new Date().toUTCString();
  return d.toUTCString();
}

function formatDateISO(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return new Date().toISOString();
  return d.toISOString();
}

// ===== DETECTION =====
function detectOutputMode() {
  if (FLAGS.static) return 'static';
  if (FLAGS.server) return 'server';
  
  const configPath = resolvePath(CONFIG.paths.nextConfig);
  if (!fs.existsSync(configPath)) {
    log.warn('next.config.mjs not found, defaulting to server mode');
    return 'server';
  }
  
  const content = fs.readFileSync(configPath, 'utf8');
  const isStaticExport = /output\s*:\s*['"]export['"]/.test(content);
  
  return isStaticExport ? 'static' : 'server';
}

// ===== ARTICLE PARSING =====
async function loadFrontmatterParser() {
  try {
    const mod = await import('gray-matter');
    return mod.default;
  } catch {
    return null;
  }
}

function parseFrontmatterRegex(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  
  const data = {};
  const lines = match[1].split('\n');
  
  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    
    data[key] = value;
  }
  
  return data;
}

async function getAllArticles() {
  const articlesDir = resolvePath(CONFIG.paths.articles);
  if (!fs.existsSync(articlesDir)) {
    log.warn(`Articles directory not found: ${CONFIG.paths.articles}`);
    return [];
  }
  
  const matter = await loadFrontmatterParser();
  const files = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'));
  
  const articles = [];
  
  for (const file of files) {
    try {
      const slug = file.replace(/\.md$/, '');
      const fullPath = path.join(articlesDir, file);
      const content = fs.readFileSync(fullPath, 'utf8');
      
      const data = matter ? matter(content).data : parseFrontmatterRegex(content);
      
      articles.push({
        slug,
        title: data.title || slug.replace(/-/g, ' '),
        publishedAt: data.publishedAt || data.date || new Date().toISOString(),
        description: data.description || data.excerpt || '',
        author: data.author || CONFIG.author,
      });
    } catch (err) {
      log.warn(`Failed to parse ${file}: ${err.message}`);
    }
  }
  
  articles.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  
  return articles;
}

// ===== OG MAPPING =====
function generateOgMapping(articles) {
  log.step('Generating OG mapping...');
  
  const ogDir = resolvePath(CONFIG.paths.ogImages);
  const ogFiles = fs.existsSync(ogDir) ? fs.readdirSync(ogDir) : [];
  const ogSet = new Set(ogFiles.filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f)));
  
  const mapping = { fallback: '/og/default.jpg' };
  
  for (const { slug } of articles) {
    const exts = ['.jpg', '.jpeg', '.png', '.webp'];
    const found = exts.find(ext => ogSet.has(`${slug}${ext}`));
    mapping[slug] = found ? `/og/${slug}${found}` : mapping.fallback;
  }
  
  const outPath = resolvePath(CONFIG.paths.libSeo, 'og-mapping.json');
  atomicWrite(outPath, JSON.stringify(mapping, null, 2));
  
  log.success(`OG mapping: ${Object.keys(mapping).length - 1} articles`);
  return mapping;
}

// ===== ROBOTS =====
function generateRobots(mode) {
  log.step('Generating robots...');
  
  const sitemapUrl = buildUrl('/sitemap.xml');
  
  if (mode === 'server') {
    const content = `// Auto-generated by scripts/seo/generate-all.mjs
import type { MetadataRoute } from 'next';

export const revalidate = 3600;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard/', '/api/', '/login/', '/auth/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
      },
    ],
    sitemap: '${sitemapUrl}',
    host: '${CONFIG.baseUrl}',
  };
}
`;
    
    const outPath = resolvePath(CONFIG.paths.appDir, 'robots.ts');
    atomicWrite(outPath, content);
    log.success(`robots.ts → ${path.relative(ROOT, outPath)}`);
  } else {
    const content = `# Auto-generated by scripts/seo/generate-all.mjs
User-agent: *
Allow: /
Disallow: /dashboard/
Disallow: /api/
Disallow: /login/
Disallow: /auth/

User-agent: Googlebot
Allow: /

Sitemap: ${sitemapUrl}
Host: ${CONFIG.baseUrl}
`;
    
    const outPath = resolvePath(CONFIG.paths.publicDir, 'robots.txt');
    atomicWrite(outPath, content);
    log.success(`robots.txt → ${path.relative(ROOT, outPath)}`);
  }
}

// ===== SITEMAP =====
function generateSitemap(articles, mode) {
  log.step('Generating sitemap...');
  
  if (mode === 'server') {
    const staticEntries = CONFIG.staticPages.map(page => {
      const url = buildUrl(page.path);
      return `    {
      url: '${url}',
      lastModified: new Date(),
      changeFrequency: '${page.changeFreq}',
      priority: ${page.priority},
    }`;
    }).join(',\n');
    
    const articleEntries = articles.map(a => {
      const url = buildUrl(a.slug);
      const date = new Date(a.publishedAt);
      const lastMod = isNaN(date.getTime()) ? 'new Date()' : `new Date('${date.toISOString()}')`;
      
      return `    {
      url: '${url}',
      lastModified: ${lastMod},
      changeFrequency: 'monthly',
      priority: 0.8,
    }`;
    }).join(',\n');
    
    const content = `// Auto-generated by scripts/seo/generate-all.mjs
import type { MetadataRoute } from 'next';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
${staticEntries}${articleEntries ? ',\n' + articleEntries : ''}
  ];
}
`;
    
    const outPath = resolvePath(CONFIG.paths.appDir, 'sitemap.ts');
    atomicWrite(outPath, content);
    log.success(`sitemap.ts → ${path.relative(ROOT, outPath)} (${CONFIG.staticPages.length + articles.length} URLs)`);
  } else {
    const staticEntries = CONFIG.staticPages.map(page => {
      const url = buildUrl(page.path);
      return `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${page.changeFreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
    }).join('\n');
    
    const articleEntries = articles.map(a => {
      const url = buildUrl(a.slug);
      const date = new Date(a.publishedAt);
      const lastMod = isNaN(date.getTime()) ? new Date().toISOString().split('T')[0] : date.toISOString().split('T')[0];
      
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
    atomicWrite(outPath, content);
    log.success(`sitemap.xml → ${path.relative(ROOT, outPath)} (${CONFIG.staticPages.length + articles.length} URLs)`);
  }
}

// ===== RSS =====
function generateRss(articles, mode) {
  log.step('Generating RSS feed...');
  
  if (mode === 'server') {
    const content = `// Auto-generated by scripts/seo/generate-all.mjs
export const revalidate = 3600;

const CONFIG = ${JSON.stringify({
  baseUrl: CONFIG.baseUrl,
  siteName: CONFIG.siteName,
  siteDescription: CONFIG.siteDescription,
  locale: CONFIG.locale,
}, null, 2)};

const ARTICLES = ${JSON.stringify(articles, null, 2)};

function cdata(str: string): string {
  return '<![CDATA[' + str + ']]>';
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const items = ARTICLES.map((a) => {
    const url = CONFIG.baseUrl + '/' + a.slug;
    return [
      '    <item>',
      '      <title>' + cdata(a.title) + '</title>',
      '      <link>' + escapeXml(url) + '</link>',
      '      <guid isPermaLink="true">' + escapeXml(url) + '</guid>',
      '      <pubDate>' + new Date(a.publishedAt).toUTCString() + '</pubDate>',
      '      <description>' + cdata(a.description) + '</description>',
      '    </item>',
    ].join('\\n');
  }).join('\\n');
  
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>' + cdata(CONFIG.siteName) + '</title>',
    '    <link>' + CONFIG.baseUrl + '</link>',
    '    <description>' + cdata(CONFIG.siteDescription) + '</description>',
    '    <language>' + CONFIG.locale + '</language>',
    '    <atom:link href="' + CONFIG.baseUrl + '/rss.xml" rel="self" type="application/rss+xml"/>',
    '    <lastBuildDate>' + new Date().toUTCString() + '</lastBuildDate>',
    items,
    '  </channel>',
    '</rss>',
  ].join('\\n');
  
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  });
}
`;
    
    const outDir = resolvePath(CONFIG.paths.appDir, 'rss.xml');
    ensureDir(outDir);
    const outPath = path.join(outDir, 'route.ts');
    atomicWrite(outPath, content);
    log.success(`rss.xml/route.ts → ${path.relative(ROOT, outPath)} (${articles.length} items)`);
  } else {
    const items = articles.map(a => {
      const url = buildUrl(a.slug);
      return `  <item>
    <title>${cdata(a.title)}</title>
    <link>${escapeXml(url)}</link>
    <guid isPermaLink="true">${escapeXml(url)}</guid>
    <pubDate>${formatDateRFC822(a.publishedAt)}</pubDate>
    <description>${cdata(a.description)}</description>
  </item>`;
    }).join('\n');
    
    const content = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${cdata(CONFIG.siteName)}</title>
    <link>${CONFIG.baseUrl}</link>
    <description>${cdata(CONFIG.siteDescription)}</description>
    <language>${CONFIG.locale}</language>
    <atom:link href="${CONFIG.baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
    
    const outPath = resolvePath(CONFIG.paths.publicDir, 'rss.xml');
    atomicWrite(outPath, content);
    log.success(`rss.xml → ${path.relative(ROOT, outPath)} (${articles.length} items)`);
  }
}

// ===== ATOM =====
function generateAtom(articles, mode) {
  log.step('Generating Atom feed...');
  
  if (mode === 'server') {
    const content = `// Auto-generated by scripts/seo/generate-all.mjs
export const revalidate = 3600;

const CONFIG = ${JSON.stringify({
  baseUrl: CONFIG.baseUrl,
  siteName: CONFIG.siteName,
}, null, 2)};

const ARTICLES = ${JSON.stringify(articles, null, 2)};

function cdata(str: string): string {
  return '<![CDATA[' + str + ']]>';
}

function escapeXml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const entries = ARTICLES.map((a) => {
    const url = CONFIG.baseUrl + '/' + a.slug;
    const updated = new Date(a.publishedAt).toISOString();
    return [
      '  <entry>',
      '    <title>' + cdata(a.title) + '</title>',
      '    <link href="' + escapeXml(url) + '"/>',
      '    <id>' + escapeXml(url) + '</id>',
      '    <updated>' + updated + '</updated>',
      '    <summary>' + cdata(a.description) + '</summary>',
      '    <author><name>' + escapeXml(a.author) + '</name></author>',
      '  </entry>',
    ].join('\\n');
  }).join('\\n');
  
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    '  <title>' + cdata(CONFIG.siteName) + '</title>',
    '  <link href="' + CONFIG.baseUrl + '"/>',
    '  <link rel="self" href="' + CONFIG.baseUrl + '/atom.xml"/>',
    '  <id>' + CONFIG.baseUrl + '/</id>',
    '  <updated>' + new Date().toISOString() + '</updated>',
    entries,
    '</feed>',
  ].join('\\n');
  
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/atom+xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  });
}
`;
    
    const outDir = resolvePath(CONFIG.paths.appDir, 'atom.xml');
    ensureDir(outDir);
    const outPath = path.join(outDir, 'route.ts');
    atomicWrite(outPath, content);
    log.success(`atom.xml/route.ts → ${path.relative(ROOT, outPath)} (${articles.length} entries)`);
  } else {
    const entries = articles.map(a => {
      const url = buildUrl(a.slug);
      const updated = formatDateISO(a.publishedAt);
      
      return `  <entry>
    <title>${cdata(a.title)}</title>
    <link href="${escapeXml(url)}"/>
    <id>${escapeXml(url)}</id>
    <updated>${updated}</updated>
    <summary>${cdata(a.description)}</summary>
    <author><name>${escapeXml(a.author)}</name></author>
  </entry>`;
    }).join('\n');
    
    const content = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${cdata(CONFIG.siteName)}</title>
  <link href="${CONFIG.baseUrl}"/>
  <link rel="self" href="${CONFIG.baseUrl}/atom.xml"/>
  <id>${CONFIG.baseUrl}/</id>
  <updated>${new Date().toISOString()}</updated>
${entries}
</feed>
`;
    
    const outPath = resolvePath(CONFIG.paths.publicDir, 'atom.xml');
    atomicWrite(outPath, content);
    log.success(`atom.xml → ${path.relative(ROOT, outPath)} (${articles.length} entries)`);
  }
}

// ===== CLEANUP CONFLICTS =====
function cleanupConflicts(mode) {
  log.step('Cleaning up conflicts...');
  
  const conflicts = [];
  
  if (mode === 'server') {
    const staticFiles = [
      resolvePath(CONFIG.paths.publicDir, 'robots.txt'),
      resolvePath(CONFIG.paths.publicDir, 'sitemap.xml'),
      resolvePath(CONFIG.paths.publicDir, 'rss.xml'),
      resolvePath(CONFIG.paths.publicDir, 'atom.xml'),
    ];
    
    for (const file of staticFiles) {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        conflicts.push(path.relative(ROOT, file));
      }
    }
  } else {
    const appFiles = [
      resolvePath(CONFIG.paths.appDir, 'robots.ts'),
      resolvePath(CONFIG.paths.appDir, 'sitemap.ts'),
      resolvePath(CONFIG.paths.appDir, 'rss.xml', 'route.ts'),
      resolvePath(CONFIG.paths.appDir, 'atom.xml', 'route.ts'),
    ];
    
    for (const file of appFiles) {
      if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        conflicts.push(path.relative(ROOT, file));
      }
    }
    
    const emptyDirs = [
      resolvePath(CONFIG.paths.appDir, 'rss.xml'),
      resolvePath(CONFIG.paths.appDir, 'atom.xml'),
    ];
    
    for (const dir of emptyDirs) {
      if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) {
        fs.rmdirSync(dir);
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

// ===== CLEANUP OLD BACKUPS (one-time cleanup) =====
function cleanupOldBackups() {
  const dirs = [
    resolvePath(CONFIG.paths.appDir),
    resolvePath(CONFIG.paths.publicDir),
    resolvePath(CONFIG.paths.libSeo),
  ];
  
  let cleaned = 0;
  
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    
    const files = fs.readdirSync(dir);
    for (const file of files) {
      if (file.includes('.backup-') || file.includes('.tmp-')) {
        const fullPath = path.join(dir, file);
        try {
          fs.unlinkSync(fullPath);
          cleaned++;
        } catch {
          // ignore
        }
      }
    }
  }
  
  if (cleaned > 0) {
    log.success(`Cleaned up ${cleaned} old backup/temp file(s)`);
  }
}

// ===== REPORT =====
function generateReport(mode, articleCount) {
  const report = {
    lastRun: new Date().toISOString(),
    mode,
    articleCount,
    staticPageCount: CONFIG.staticPages.length,
    files: mode === 'server' 
      ? ['app/robots.ts', 'app/sitemap.ts', 'app/rss.xml/route.ts', 'app/atom.xml/route.ts']
      : ['public/robots.txt', 'public/sitemap.xml', 'public/rss.xml', 'public/atom.xml'],
    status: 'success',
  };
  
  const logsDir = resolvePath(CONFIG.paths.logs);
  ensureDir(logsDir);
  const reportPath = path.join(logsDir, 'seo-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  
  return report;
}

// ===== MAIN =====
async function main() {
  console.log('\n\x1b[1m🚀 SEO Automation - Riz.Net Official\x1b[0m\n');
  
  // Cleanup old backups first
  cleanupOldBackups();
  
  const mode = detectOutputMode();
  log.info(`Mode: \x1b[1m${mode}\x1b[0m ${mode === 'static' ? '(output: export)' : '(server-side)'}`);
  
  const articles = await getAllArticles();
  if (articles.length === 0) {
    log.warn('No articles found. Generating SEO files for static pages only.');
  } else {
    log.info(`Found ${articles.length} article(s)`);
  }
  
  cleanupConflicts(mode);
  
  generateRobots(mode);
  generateSitemap(articles, mode);
  generateRss(articles, mode);
  generateAtom(articles, mode);
  generateOgMapping(articles);
  
  const report = generateReport(mode, articles.length);
  
  console.log('\n\x1b[1m✅ SEO automation completed!\x1b[0m');
  console.log(`   Mode: ${mode}`);
  console.log(`   Articles: ${articles.length}`);
  console.log(`   Static pages: ${CONFIG.staticPages.length}`);
  console.log(`   Total URLs: ${articles.length + CONFIG.staticPages.length}`);
  console.log(`   Report: ${path.relative(ROOT, resolvePath(CONFIG.paths.logs, 'seo-report.json'))}\n`);
}

main().catch(err => {
  log.error(`Fatal error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});