#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '../..');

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
    { path: '/services', priority: 0.9, changeFreq: 'weekly' },
    { path: '/pricing', priority: 0.8, changeFreq: 'weekly' },
    { path: '/about', priority: 0.7, changeFreq: 'monthly' },
    { path: '/booking', priority: 0.7, changeFreq: 'monthly' },
    { path: '/rizelwinhaner', priority: 0.7, changeFreq: 'monthly' },
    { path: '/contact', priority: 0.6, changeFreq: 'monthly' },
    { path: '/portfolio', priority: 0.7, changeFreq: 'monthly' },
    { path: '/demo', priority: 0.6, changeFreq: 'monthly' },
    { path: '/jasa-website-murah-cepat-amanah', priority: 0.6, changeFreq: 'monthly' },
    { path: '/faq', priority: 0.6, changeFreq: 'monthly' },
    { path: '/careers', priority: 0.5, changeFreq: 'monthly' },
    { path: '/community', priority: 0.7, changeFreq: 'daily' },
    { path: '/docs', priority: 0.8, changeFreq: 'weekly' },
    { path: '/tutorials', priority: 0.8, changeFreq: 'weekly' },
    { path: '/blog', priority: 0.9, changeFreq: 'daily' },
    { path: '/spesifikasi-hp', priority: 0.9, changeFreq: 'daily' },   
    { path: '/artikel', priority: 0.9, changeFreq: 'daily' },
    { path: '/shop', priority: 0.8, changeFreq: 'daily' },
    { path: '/reviews', priority: 0.7, changeFreq: 'weekly' },
    { path: '/testimoni', priority: 0.6, changeFreq: 'weekly' },
    { path: '/garansi', priority: 0.6, changeFreq: 'monthly' },
    { path: '/tracking', priority: 0.5, changeFreq: 'daily' },
    { path: '/downloads', priority: 0.6, changeFreq: 'weekly' },
    { path: '/features', priority: 0.7, changeFreq: 'monthly' },
    { path: '/why-choose-riznet', priority: 0.6, changeFreq: 'monthly' },
    { path: '/world-news', priority: 0.6, changeFreq: 'daily' },
    { path: '/affiliate', priority: 0.5, changeFreq: 'monthly' },
    { path: '/sitemap', priority: 0.4, changeFreq: 'monthly' },
    { path: '/api-docs', priority: 0.4, changeFreq: 'monthly' },
    
    { path: '/legal/privacy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/terms', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/cookie', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/disclaimer', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/contact', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/copyright', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/security', priority: 0.4, changeFreq: 'monthly' },
    { path: '/legal/editorial-policy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/dmca', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/refund-policy', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/accessibility', priority: 0.3, changeFreq: 'yearly' },
    { path: '/legal/affiliate-disclosure', priority: 0.3, changeFreq: 'yearly' },
    
    { path: '/docs/quick-start', priority: 0.7, changeFreq: 'monthly' },
    { path: '/docs/booking', priority: 0.7, changeFreq: 'monthly' },
    { path: '/docs/services', priority: 0.8, changeFreq: 'monthly' },
    { path: '/docs/services/smartphone', priority: 0.7, changeFreq: 'monthly' },
    { path: '/docs/services/laptop', priority: 0.7, changeFreq: 'monthly' },
    { path: '/docs/services/data-recovery', priority: 0.7, changeFreq: 'monthly' },
    { path: '/docs/api', priority: 0.7, changeFreq: 'monthly' },
    { path: '/docs/api/auth', priority: 0.6, changeFreq: 'monthly' },
    { path: '/docs/api/endpoints', priority: 0.6, changeFreq: 'monthly' },
    { path: '/docs/support', priority: 0.6, changeFreq: 'monthly' },
    { path: '/docs/troubleshooting', priority: 0.6, changeFreq: 'monthly' },
    { path: '/docs/warranty', priority: 0.6, changeFreq: 'monthly' },
  ],
};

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

const log = {
  info: (msg) => FLAGS.verbose && console.log(`\x1b[36m\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => console.error(`\x1b[31m✗\x1b[0m ${msg}`),
  step: (msg) => console.log(`\n\x1b[35m→\x1b[0m ${msg}`),
};

function resolvePath(...segments) {
  return path.join(ROOT, ...segments);
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function atomicWrite(filePath, content) {
  ensureDir(path.dirname(filePath));
  
  const tempPath = `${filePath}.tmp-${process.pid}`;
  
  try {
    fs.writeFileSync(tempPath, content, 'utf8');
    fs.renameSync(tempPath, filePath);
  } catch (err) {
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

function generateOgMapping(articles) {
  log.step('Generating OG mapping...');
  
  const ogDir = resolvePath(CONFIG.paths.ogImages);
  const ogFiles = fs.existsSync(ogDir) ? fs.readdirSync(ogDir) : [];
  const ogSet = new Set(ogFiles.filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f)));
  
  const mapping = { fallback: '/og/default.webp' };
  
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

function generateRobots(mode) {
  log.step('Generating enterprise robots...');
  
  const sitemapUrl = buildUrl('/sitemap.xml');
  const host = CONFIG.baseUrl;

  const DISALLOW_PATHS = [
    '/login', '/signup', '/auth/', '/forgot-password', '/verify', '/verify-email',
    '/account/', '/account', '/settings/',
    
    '/admin/', '/dashboard/',
    
    '/api/', '/_next/', '/_vercel/',
    
    '/cart', '/cart/', '/checkout/', '/orders/', '/orders', '/billing/', '/billing',
    
    '/search', '/search/', '/shop/search',
    
    '/offline', '/offline/', '/not-found', '/not-found/', '/404',
    
    '/demo/', '/demo', '/tracking/', '/tracking', '/status/', '/status',
    
    '/subscribe/', '/subscribe', '/follow/', '/follow',
    
    '/help', '/help/', '/support', '/support/',
    '/update-news/', '/update-news', '/press/', '/press',
    '/marketing/', '/marketing', '/integration/', '/integration',
    '/why-choose-riznet/', '/why-choose-riznet',
    '/testimonials-world/', '/testimonials-world',
    '/id', '/id/',
  ];

  const GOOGLEBOT_DISALLOW = [
    '/login', '/signup', '/auth/', '/account/', '/account', '/settings/',
    '/admin/', '/dashboard/',
    '/api/', '/_next/', '/_vercel/',
    '/cart', '/cart/', '/checkout/', '/orders/', '/orders', '/billing/', '/billing',
    '/search', '/search/', '/shop/search',
    '/offline', '/offline/', '/not-found', '/not-found/', '/404',
  ];

  if (mode === 'server') {
    const content = `// Auto-generated by scripts/seo/generate-all.mjs
// Generated: ${new Date().toISOString()}
import type { MetadataRoute } from 'next';

export const revalidate = 3600;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ${JSON.stringify(DISALLOW_PATHS, null, 8)},
        crawlDelay: 10,
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ${JSON.stringify(GOOGLEBOT_DISALLOW, null, 8)},
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ${JSON.stringify(GOOGLEBOT_DISALLOW, null, 8)},
        crawlDelay: 5,
      },
    ],
    sitemap: '${sitemapUrl}',
    host: '${host}',
  };
}
`;
    
    const outPath = resolvePath(CONFIG.paths.appDir, 'robots.ts');
    atomicWrite(outPath, content);
    log.success(`robots.ts → ${path.relative(ROOT, outPath)} (${DISALLOW_PATHS.length} blocked paths)`);

  } else {
    const disallowBlock = DISALLOW_PATHS.map(p => `Disallow: ${p}`).join('\n');
    const googlebotDisallowBlock = GOOGLEBOT_DISALLOW.map(p => `Disallow: ${p}`).join('\n');

    const content = `# Auto-generated by scripts/seo/generate-all.mjs
# Generated: ${new Date().toISOString()}
# Enterprise Standard Robots.txt for ${CONFIG.siteName}

User-agent: *
Allow: /
${disallowBlock}

Disallow: /*.json$
Disallow: /*.xml$
Disallow: /*.txt$
Allow: /sitemap.xml$
Allow: /rss.xml$
Allow: /atom.xml$
Allow: /robots.txt$
Allow: /ads.txt$
Allow: /app-ads.txt$
Allow: /llms.txt$

Crawl-delay: 10

User-agent: Googlebot
Allow: /
${googlebotDisallowBlock}

User-agent: Bingbot
Allow: /
${googlebotDisallowBlock}
Crawl-delay: 5

Sitemap: ${sitemapUrl}
Host: ${host}
`;
    
    const outPath = resolvePath(CONFIG.paths.publicDir, 'robots.txt');
    atomicWrite(outPath, content);
    log.success(`robots.txt → ${path.relative(ROOT, outPath)} (${DISALLOW_PATHS.length} blocked paths)`);
  }
}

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
      '      <link href="' + escapeXml(url) + '"/>',
      '      <id>' + escapeXml(url) + '</id>',
      '      <updated>' + updated + '</updated>',
      '      <summary>' + cdata(a.description) + '</summary>',
      '      <author><name>' + escapeXml(a.author) + '</name></author>',
      '    </entry>',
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
        }
      }
    }
  }
  
  if (cleaned > 0) {
    log.success(`Cleaned up ${cleaned} old backup/temp file(s)`);
  }
}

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

async function main() {
  console.log('\n\x1b[1m SEO Automation - Riz.Net Official\x1b[0m\n');
  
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
  
  console.log('\n\x1b[1m SEO automation completed!\x1b[0m');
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