#!/usr/bin/env node

import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

const CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com',
  paths: {
    appDir: 'app',
    publicDir: 'public',
    articlesDir: 'content/articles',
    nextConfig: 'next.config.mjs',
  },
  
  corePages: [
    { path: '/', priority: 1.0, changeFreq: 'daily' },
    { path: '/services', priority: 0.9, changeFreq: 'weekly' },
    { path: '/pricing', priority: 0.8, changeFreq: 'weekly' },
    { path: '/about', priority: 0.7, changeFreq: 'monthly' },
    { path: '/contact', priority: 0.6, changeFreq: 'monthly' },
    { path: '/faq', priority: 0.6, changeFreq: 'monthly' },
    { path: '/careers', priority: 0.5, changeFreq: 'monthly' },
    { path: '/community', priority: 0.7, changeFreq: 'daily' },
    { path: '/docs', priority: 0.8, changeFreq: 'weekly' },
    { path: '/tutorials', priority: 0.8, changeFreq: 'weekly' },
    { path: '/blog', priority: 0.9, changeFreq: 'daily' },
    { path: '/artikel', priority: 0.9, changeFreq: 'daily' },
    { path: '/shop', priority: 0.8, changeFreq: 'daily' },
    { path: '/reviews', priority: 0.7, changeFreq: 'weekly' },
    { path: '/testimoni', priority: 0.6, changeFreq: 'weekly' },
    { path: '/garansi', priority: 0.6, changeFreq: 'monthly' },
    { path: '/tracking', priority: 0.5, changeFreq: 'daily' },
    { path: '/downloads', priority: 0.6, changeFreq: 'weekly' },
    { path: '/features', priority: 0.7, changeFreq: 'monthly' },
    { path: '/why-choose-riznet', priority: 0.6, changeFreq: 'monthly' },
    { path: '/affiliate', priority: 0.5, changeFreq: 'monthly' },
    { path: '/sitemap', priority: 0.4, changeFreq: 'monthly' },
    
    { path: '/legal/privacy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/terms', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/cookie', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/disclaimer', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/copyright', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/security', priority: 0.4, changeFreq: 'monthly' },
    { path: '/legal/editorial-policy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/dmca', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/refund-policy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/accessibility', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/affiliate-disclosure', priority: 0.3, changeFreq: 'yearly' },
  ],

  autoScanDirs: [
    { dir: 'content/articles', routePrefix: '', priority: 0.8, changeFreq: 'monthly' },
    { dir: 'app/(main)/author', routePrefix: '/author', priority: 0.6, changeFreq: 'weekly' },
    { dir: 'app/(main)/docs/services', routePrefix: '/docs/services', priority: 0.7, changeFreq: 'monthly' },
    { dir: 'app/(main)/shop/category', routePrefix: '/shop/category', priority: 0.7, changeFreq: 'weekly' },
    { dir: 'app/(main)/tutorials', routePrefix: '/tutorials', priority: 0.7, changeFreq: 'weekly' },
  ],

  blockedPaths: [
    '/api/', '/_next/', '/_vercel/', '/admin/', '/dashboard/',
    '/auth/', '/login', '/signup', '/forgot-password', '/verify', '/verify-email',
    '/account/', '/settings/', '/cart/', '/checkout/', '/orders/', '/billing/',
    '/search', '/offline', '/not-found', '/404', '/demo/',
    '/subscribe', '/follow', '/help', '/support',
    '/update-news', '/press', '/marketing', '/integration',
    '/testimonials-world', '/id',
    '/shop/search', '/wishlist', '/success',
    '/status', '/tracking',
  ]
};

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
  --static   Force static mode (generate to public/)
  --server   Force server mode (generate to app/sitemap.ts)
  --force    Overwrite without creating backup
  -h, --help Show this help message
  `);
  process.exit(0);
}

const log = {
  info: (msg) => console.log(`\x1b[36m\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => console.error(`\x1b[31m✗\x1b[0m ${msg}`),
};

function resolvePath(...segments) {
  return path.join(ROOT, ...segments);
}

async function ensureDir(dirPath) {
  try { await fs.mkdir(dirPath, { recursive: true }); } 
  catch (err) { if (err.code !== 'EEXIST') throw err; }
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
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildUrl(routePath = '') {
  if (!routePath || routePath === '/') return `${CONFIG.baseUrl}/`;
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${CONFIG.baseUrl}${clean.replace(/\/+$/, '')}`;
}

function isBlocked(urlPath) {
  return CONFIG.blockedPaths.some(blocked => urlPath.startsWith(blocked));
}

async function detectOutputMode() {
  if (FLAGS.static) return 'static';
  if (FLAGS.server) return 'server';
  const configPath = resolvePath(CONFIG.paths.nextConfig);
  try {
    const content = await fs.readFile(configPath, 'utf8');
    return /output\s*:\s*['"]export['"]/.test(content) ? 'static' : 'server';
  } catch {
    log.warn('next.config.mjs not found, defaulting to server mode');
    return 'server';
  }
}

async function discoverArticles() {
  const dir = resolvePath(CONFIG.paths.articlesDir);
  try {
    const files = await fs.readdir(dir);
    const mdFiles = files.filter(f => f.endsWith('.md') || f.endsWith('.mdx'));
    
    const articles = [];
    for (const file of mdFiles) {
      const slug = file.replace(/\.(md|mdx)$/, '');
      const fullPath = path.join(dir, file);
      const content = await fs.readFile(fullPath, 'utf8');
      
      const dateMatch = content.match(/publishedAt:\s*['"]?([^'"\n]+)/i) || 
                        content.match(/date:\s*['"]?([^'"\n]+)/i);
      let publishedAt = new Date().toISOString();
      
      if (dateMatch) {
        const date = new Date(dateMatch[1].trim());
        if (!isNaN(date.getTime())) publishedAt = date.toISOString();
      }
      
      const urlPath = `/${slug}`;
      if (!isBlocked(urlPath)) {
        articles.push({ urlPath, lastModified: publishedAt, priority: 0.8, changeFreq: 'monthly' });
      }
    }
    return articles.sort((a, b) => new Date(b.lastModified) - new Date(a.lastModified));
  } catch (err) {
    log.warn(`Cannot read articles directory: ${err.message}`);
    return [];
  }
}

async function discoverDynamicRoutes() {
  const discovered = [];
  
  for (const scanConfig of CONFIG.autoScanDirs) {
    const fullPath = resolvePath(scanConfig.dir);
    try {
      if (!fsSync.existsSync(fullPath)) continue;
      
      const items = await fs.readdir(fullPath);
      for (const item of items) {
        if (item.startsWith('(') || item.startsWith('[') || item.startsWith('_')) continue;
        
        const stat = await fs.stat(path.join(fullPath, item));
        if (!stat.isDirectory()) continue;
        
        const urlPath = `${scanConfig.routePrefix}/${item}`;
        if (!isBlocked(urlPath)) {
          discovered.push({ 
            urlPath, 
            lastModified: new Date().toISOString(), 
            priority: scanConfig.priority, 
            changeFreq: scanConfig.changeFreq 
          });
        }
      }
    } catch (err) {
      log.warn(`Failed to scan ${scanConfig.dir}: ${err.message}`);
    }
  }
  return discovered;
}

async function cleanupConflicts(mode) {
  log.info('Checking for conflicts...');
  const conflicts = [];
  
  if (mode === 'server') {
    const files = ['sitemap.ts', 'sitemap-pages.xml', 'sitemap-articles.xml', 'sitemap-dynamic.xml'];
    for (const f of files) {
      const p = resolvePath(CONFIG.paths.appDir, f);
      if (fsSync.existsSync(p)) { await fs.unlink(p); conflicts.push(p); }
    }
  } else {
    const files = ['sitemap.xml', 'sitemap-index.xml', 'sitemap-pages.xml', 'sitemap-articles.xml', 'sitemap-dynamic.xml'];
    for (const f of files) {
      const p = resolvePath(CONFIG.paths.publicDir, f);
      if (fsSync.existsSync(p)) { await fs.unlink(p); conflicts.push(p); }
    }
  }
  
  if (conflicts.length > 0) {
    log.warn(`Removed ${conflicts.length} conflicting file(s)`);
  } else {
    log.success('No conflicts found');
  }
}

async function generateServerSitemap(corePages, articles, dynamicRoutes) {
  log.info('Generating server-mode sitemaps (app/sitemap*.ts)...');
  
  const coreEntries = corePages.map(p => `    { url: '${buildUrl(p.path)}', lastModified: new Date(), changeFrequency: '${p.changeFreq}', priority: ${p.priority} }`).join(',\n');
  await safeWrite(resolvePath(CONFIG.paths.appDir, 'sitemap-pages.ts'), 
    `// Auto-generated Sitemap\nimport type { MetadataRoute } from 'next';\nexport const revalidate = 3600;\nexport default function sitemap(): MetadataRoute.Sitemap {\n  return [\n${coreEntries}\n  ];\n}\n`
  );

  const articleEntries = articles.map(a => `    { url: '${buildUrl(a.urlPath)}', lastModified: new Date('${a.lastModified}'), changeFrequency: '${a.changeFreq}', priority: ${a.priority} }`).join(',\n');
  await safeWrite(resolvePath(CONFIG.paths.appDir, 'sitemap-articles.ts'),
    `// Auto-generated Sitemap\nimport type { MetadataRoute } from 'next';\nexport const revalidate = 3600;\nexport default function sitemap(): MetadataRoute.Sitemap {\n  return [\n${articleEntries}\n  ];\n}\n`
  );

  if (dynamicRoutes.length > 0) {
    const dynEntries = dynamicRoutes.map(d => `    { url: '${buildUrl(d.urlPath)}', lastModified: new Date('${d.lastModified}'), changeFrequency: '${d.changeFreq}', priority: ${d.priority} }`).join(',\n');
    await safeWrite(resolvePath(CONFIG.paths.appDir, 'sitemap-dynamic.ts'),
      `// Auto-generated Sitemap\nimport type { MetadataRoute } from 'next';\nexport const revalidate = 3600;\nexport default function sitemap(): MetadataRoute.Sitemap {\n  return [\n${dynEntries}\n  ];\n}\n`
    );
  }

  const indexContent = `// Auto-generated Sitemap Index\nimport type { MetadataRoute } from 'next';\nexport default function sitemap(): MetadataRoute.Sitemap {\n  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || '${CONFIG.baseUrl}';\n  return [\n    { url: \`\${baseUrl}/sitemap-pages.xml\` },\n    { url: \`\${baseUrl}/sitemap-articles.xml\` },${dynamicRoutes.length > 0 ? '\n    { url: `${baseUrl}/sitemap-dynamic.xml` },' : ''}\n  ];\n}\n`;
  await safeWrite(resolvePath(CONFIG.paths.appDir, 'sitemap.ts'), indexContent);

  const total = corePages.length + articles.length + dynamicRoutes.length;
  log.success(`Server sitemaps generated → ${total} total URLs across segmented files`);
}

async function generateStaticSitemap(corePages, articles, dynamicRoutes) {
  log.info('Generating static-mode sitemaps (public/*.xml)...');
  
  const buildXmlUrl = (p) => `  <url>\n    <loc>${escapeXml(buildUrl(p.urlPath || p.path))}</loc>\n    <lastmod>${new Date(p.lastModified || Date.now()).toISOString().split('T')[0]}</lastmod>\n    <changefreq>${p.changeFreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`;

  const pagesXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${corePages.map(buildXmlUrl).join('\n')}\n</urlset>`;
  await safeWrite(resolvePath(CONFIG.paths.publicDir, 'sitemap-pages.xml'), pagesXml);

  const articlesXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${articles.map(buildXmlUrl).join('\n')}\n</urlset>`;
  await safeWrite(resolvePath(CONFIG.paths.publicDir, 'sitemap-articles.xml'), articlesXml);

  if (dynamicRoutes.length > 0) {
    const dynXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${dynamicRoutes.map(buildXmlUrl).join('\n')}\n</urlset>`;
    await safeWrite(resolvePath(CONFIG.paths.publicDir, 'sitemap-dynamic.xml'), dynXml);
  }

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${CONFIG.baseUrl}/sitemap-pages.xml</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n  </sitemap>\n  <sitemap>\n    <loc>${CONFIG.baseUrl}/sitemap-articles.xml</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n  </sitemap>${dynamicRoutes.length > 0 ? `\n  <sitemap>\n    <loc>${CONFIG.baseUrl}/sitemap-dynamic.xml</loc>\n    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n  </sitemap>` : ''}\n</sitemapindex>`;
  await safeWrite(resolvePath(CONFIG.paths.publicDir, 'sitemap.xml'), indexXml);

  const total = corePages.length + articles.length + dynamicRoutes.length;
  log.success(`Static sitemaps generated → ${total} total URLs across segmented files`);
}

async function main() {
  console.log('\n\x1b[1m Enterprise Sitemap Generator - Riz.Net Official\x1b[0m\n');
  
  const mode = await detectOutputMode();
  log.info(`Mode: \x1b[1m${mode}\x1b[0m ${mode === 'static' ? '(output: export)' : '(server-side)'}`);
  
  await cleanupConflicts(mode);
  
  log.info('Discovering content dynamically...');
  const articles = await discoverArticles();
  const dynamicRoutes = await discoverDynamicRoutes();
  
  log.info(`Found: ${CONFIG.corePages.length} core pages, ${articles.length} articles, ${dynamicRoutes.length} dynamic routes`);
  
  if (mode === 'server') {
    await generateServerSitemap(CONFIG.corePages, articles, dynamicRoutes);
  } else {
    await generateStaticSitemap(CONFIG.corePages, articles, dynamicRoutes);
  }
  
  console.log(`\n\x1b[1m Enterprise sitemap generation completed!\x1b[0m\n`);
}

main().catch(err => {
  log.error(`Fatal error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});