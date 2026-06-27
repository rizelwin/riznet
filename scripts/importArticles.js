#!/usr/bin/env node
/**
 * Article Importer - Riz.Net Official
 * 
 * Imports Markdown articles to Supabase with:
 * - Better markdown parsing
 * - Batch processing
 * - Dry-run mode
 * - Validation
 * - Retry logic
 * - Progress tracking
 * - Comprehensive reporting
 * 
 * Usage:
 *   node scripts/importArticles.mjs [--dry-run|--verbose|--batch-size=10]
 */

import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

// ===== LOAD ENV =====
const envPath = path.resolve(ROOT, '.env.local');
const envResult = dotenv.config({ path: envPath });

if (envResult.error) {
  console.error('❌ Failed to load .env.local:', envResult.error.message);
  process.exit(1);
}

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error('❌ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  console.error('💡 Add to .env.local:');
  console.error('   SUPABASE_URL=https://your-project.supabase.co');
  console.error('   SUPABASE_SERVICE_ROLE_KEY=ey...');
  process.exit(1);
}

// ===== CONFIGURATION =====
const CONFIG = {
  paths: {
    articles: 'content/articles',
    logs: 'logs',
  },
  
  supabase: {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_SERVICE_ROLE_KEY,
    tableName: 'articles',
    conflictKey: 'slug',
  },
  
  processing: {
    batchSize: 10,
    retryAttempts: 3,
    retryDelay: 1000,
    rateLimitDelay: 100, // ms between requests
  },
  
  validation: {
    requireTitle: true,
    requireDate: false,
    requireExcerpt: false,
    minContentLength: 100,
  },
};

// ===== CLI PARSING =====
const args = process.argv.slice(2);
const FLAGS = {
  dryRun: args.includes('--dry-run'),
  verbose: args.includes('--verbose') || args.includes('-v'),
  help: args.includes('--help') || args.includes('-h'),
  batchSize: parseInt(args.find(a => a.startsWith('--batch-size='))?.split('=')[1]) || CONFIG.processing.batchSize,
  skipValidation: args.includes('--skip-validation'),
};

if (FLAGS.help) {
  console.log(`
\x1b[1mArticle Importer - Riz.Net Official\x1b[0m

Usage:
  node scripts/importArticles.mjs [options]

Options:
  --dry-run           Preview changes without importing
  --verbose           Show detailed logs
  --batch-size=N      Process N articles at once (default: 10)
  --skip-validation   Skip frontmatter validation
  -v                  Verbose mode
  -h, --help          Show this help message

Examples:
  node scripts/importArticles.mjs
  node scripts/importArticles.mjs --dry-run
  node scripts/importArticles.mjs --verbose
  node scripts/importArticles.mjs --batch-size=20
  `);
  process.exit(0);
}

// ===== LOGGING =====
const log = {
  info: (msg) => console.log(`\x1b[36mℹ\x1b[0m ${msg}`),
  success: (msg) => console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => console.error(`\x1b[31m✗\x1b[0m ${msg}`),
  debug: (msg) => FLAGS.verbose && console.log(`\x1b[90m  ${msg}\x1b[0m`),
};

// ===== SUPABASE CLIENT =====
const supabase = createClient(
  CONFIG.supabase.url,
  CONFIG.supabase.key,
  { 
    auth: { persistSession: false },
    db: { schema: 'public' },
  }
);

// ===== UTILITIES =====
function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mdToHtml(md) {
  let html = md;
  
  // Headings
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  
  // Bold & Italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  
  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  
  // Images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />');
  
  // Code blocks
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>');
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  
  // Lists
  html = html.replace(/^\* (.+)$/gm, '<li>$1</li>');
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
  
  // Blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
  
  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr />');
  
  // Paragraphs (split by double newlines)
  html = html
    .split(/\n\n+/)
    .map(block => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('<h') || 
          trimmed.startsWith('<ul') || 
          trimmed.startsWith('<ol') ||
          trimmed.startsWith('<pre') ||
          trimmed.startsWith('<blockquote') ||
          trimmed.startsWith('<hr')) {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, '<br />')}</p>`;
    })
    .join('\n');
  
  return html;
}

function validateTag(tag) {
  const cleaned = String(tag).trim();
  if (cleaned.length === 0) return null;
  if (cleaned.length > 50) return null;
  // Support Unicode letters, numbers, spaces, hyphens, underscores
  if (!/^[\w\s\-]+$/u.test(cleaned)) return null;
  return cleaned;
}

function extractExcerpt(content, maxLength = 160) {
  // Remove frontmatter
  const withoutFrontmatter = content.replace(/^---[\s\S]*?---\n/, '');
  
  // Remove headings, links, images
  const cleanContent = withoutFrontmatter
    .replace(/^#+\s+.+$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    .replace(/[*_~`]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
  
  if (cleanContent.length <= maxLength) {
    return cleanContent;
  }
  
  return cleanContent.substring(0, maxLength - 3) + '...';
}

// ===== VALIDATION =====
function validateArticle(slug, frontmatter, content) {
  const errors = [];
  
  if (CONFIG.validation.requireTitle && !frontmatter.title) {
    errors.push('missing title');
  }
  
  if (CONFIG.validation.requireDate && !frontmatter.date) {
    errors.push('missing date');
  }
  
  if (CONFIG.validation.requireExcerpt && !frontmatter.excerpt) {
    errors.push('missing excerpt');
  }
  
  if (content.length < CONFIG.validation.minContentLength) {
    errors.push(`content too short (<${CONFIG.validation.minContentLength} chars)`);
  }
  
  return errors;
}

// ===== ARTICLE PROCESSING =====
async function processArticle(filePath, filename) {
  const slug = filename.replace(/\.(md|mdx)$/, '');
  log.debug(`Processing: ${slug}`);
  
  const rawContent = await fs.readFile(filePath, 'utf8');
  
  // Parse frontmatter
  let frontmatter = {};
  let mdContent = rawContent;
  
  const fmMatch = rawContent.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (fmMatch) {
    const fmText = fmMatch[1];
    mdContent = fmMatch[2];
    
    // Simple YAML parser
    fmText.split('\n').forEach(line => {
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) return;
      
      const key = line.slice(0, colonIdx).trim();
      let value = line.slice(colonIdx + 1).trim();
      
      // Parse arrays
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value.slice(1, -1).split(',').map(v => v.trim().replace(/^['"]|['"]$/g, ''));
      }
      // Parse booleans
      else if (value === 'true') value = true;
      else if (value === 'false') value = false;
      // Parse strings
      else if ((value.startsWith('"') && value.endsWith('"')) ||
               (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      
      frontmatter[key] = value;
    });
  }
  
  // Validate
  if (!FLAGS.skipValidation) {
    const errors = validateArticle(slug, frontmatter, mdContent);
    if (errors.length > 0) {
      return {
        slug,
        success: false,
        errors,
        article: null,
      };
    }
  }
  
  // Extract data
  const title = (frontmatter.title || slug.replace(/-/g, ' ')).toString().trim();
  const articleSlug = frontmatter.slug || slugify(title);
  const excerpt = frontmatter.excerpt || extractExcerpt(rawContent);
  const html = mdToHtml(mdContent);
  const thumbnail = frontmatter.og_image || frontmatter.thumbnail || `/og/${articleSlug}.jpg`;
  const isDraft = frontmatter.draft === true;
  
  // Parse tags
  let tags = [];
  if (Array.isArray(frontmatter.tags)) {
    tags = frontmatter.tags.map(validateTag).filter(Boolean);
  } else if (typeof frontmatter.tags === 'string') {
    tags = frontmatter.tags.split(',').map(validateTag).filter(Boolean);
  }
  
  // Build article object
  const article = {
    title,
    slug: articleSlug,
    excerpt: excerpt.trim(),
    content_html: html,
    content_md: mdContent,
    thumbnail,
    tags,
    category: frontmatter.category || 'other',
    author: frontmatter.author || 'Rizelwinhaner',
    is_published: !isDraft,
    published_at: frontmatter.date || frontmatter.publishedAt || new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  
  return {
    slug: articleSlug,
    success: true,
    errors: [],
    article,
  };
}

// ===== SUPABASE OPERATIONS =====
async function upsertWithRetry(article, attempt = 1) {
  try {
    const { error } = await supabase
      .from(CONFIG.supabase.tableName)
      .upsert(article, { onConflict: CONFIG.supabase.conflictKey });
    
    if (error) throw error;
    
    return { success: true, error: null };
  } catch (err) {
    if (attempt < CONFIG.processing.retryAttempts) {
      log.debug(`Retry ${attempt}/${CONFIG.processing.retryAttempts} for ${article.slug}`);
      await new Promise(resolve => setTimeout(resolve, CONFIG.processing.retryDelay * attempt));
      return upsertWithRetry(article, attempt + 1);
    }
    
    return { success: false, error: err.message };
  }
}

async function batchUpsert(articles) {
  const results = [];
  
  for (let i = 0; i < articles.length; i += CONFIG.processing.batchSize) {
    const batch = articles.slice(i, i + CONFIG.processing.batchSize);
    
    log.info(`Processing batch ${Math.floor(i / CONFIG.processing.batchSize) + 1} (${batch.length} articles)...`);
    
    const batchResults = await Promise.all(
      batch.map(async (article) => {
        const result = await upsertWithRetry(article);
        await new Promise(resolve => setTimeout(resolve, CONFIG.processing.rateLimitDelay));
        return { slug: article.slug, ...result };
      })
    );
    
    results.push(...batchResults);
  }
  
  return results;
}

// ===== REPORTING =====
async function generateReport(results, duration) {
  const report = {
    timestamp: new Date().toISOString(),
    duration: `${(duration / 1000).toFixed(2)}s`,
    dryRun: FLAGS.dryRun,
    summary: {
      total: results.length,
      success: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length,
    },
    articles: results.map(r => ({
      slug: r.slug,
      success: r.success,
      error: r.error || null,
    })),
  };
  
  // Save report
  const logsDir = path.resolve(ROOT, CONFIG.paths.logs);
  await fs.mkdir(logsDir, { recursive: true });
  await fs.writeFile(
    path.join(logsDir, 'import-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  return report;
}

// ===== MAIN =====
async function main() {
  const startTime = Date.now();
  
  console.log('\n\x1b[1m📥 Article Importer - Riz.Net Official\x1b[0m\n');
  
  if (FLAGS.dryRun) {
    log.warn('🔍 DRY RUN MODE - No changes will be made\n');
  }
  
  // Check articles directory
  const articlesDir = path.resolve(ROOT, CONFIG.paths.articles);
  if (!fsSync.existsSync(articlesDir)) {
    log.error(`Articles directory not found: ${CONFIG.paths.articles}`);
    process.exit(1);
  }
  
  // Get all markdown files
  const files = (await fs.readdir(articlesDir)).filter(f => f.endsWith('.md') || f.endsWith('.mdx'));
  log.info(`Found ${files.length} article(s)`);
  
  if (files.length === 0) {
    log.warn('No articles to import');
    process.exit(0);
  }
  
  // Process articles
  const processedArticles = [];
  
  for (const file of files) {
    const fullPath = path.join(articlesDir, file);
    
    try {
      const result = await processArticle(fullPath, file);
      processedArticles.push(result);
      
      if (result.success) {
        log.debug(`✓ Processed: ${result.slug}`);
      } else {
        log.warn(`✗ Failed to process ${file}: ${result.errors.join(', ')}`);
      }
    } catch (err) {
      log.error(`💥 Fatal error processing ${file}: ${err.message}`);
      processedArticles.push({
        slug: file.replace(/\.(md|mdx)$/, ''),
        success: false,
        errors: [err.message],
        article: null,
      });
    }
  }
  
  // Filter successful articles
  const validArticles = processedArticles
    .filter(r => r.success && r.article)
    .map(r => r.article);
  
  log.info(`\n📊 Processing summary:`);
  log.info(`  Total: ${processedArticles.length}`);
  log.info(`  \x1b[32mValid: ${validArticles.length}\x1b[0m`);
  log.info(`  \x1b[31mInvalid: ${processedArticles.length - validArticles.length}\x1b[0m`);
  
  if (validArticles.length === 0) {
    log.warn('No valid articles to import');
    process.exit(1);
  }
  
  // Import to Supabase
  let importResults = [];
  
  if (FLAGS.dryRun) {
    log.info('\n🔍 Dry run - would import:');
    validArticles.forEach(a => {
      log.info(`  - ${a.slug}: ${a.title}`);
    });
    
    importResults = validArticles.map(a => ({
      slug: a.slug,
      success: true,
      error: null,
    }));
  } else {
    log.info(`\n🚀 Importing ${validArticles.length} article(s) to Supabase...`);
    importResults = await batchUpsert(validArticles);
  }
  
  // Generate report
  const duration = Date.now() - startTime;
  const report = await generateReport(importResults, duration);
  
  // Show summary
  console.log(`\n\x1b[1m📊 Import Summary\x1b[0m`);
  console.log(`  Duration: ${report.duration}`);
  console.log(`  \x1b[32mSuccess: ${report.summary.success}\x1b[0m`);
  console.log(`  \x1b[31mFailed: ${report.summary.failed}\x1b[0m`);
  
  // Show failed articles
  const failedArticles = importResults.filter(r => !r.success);
  if (failedArticles.length > 0) {
    console.log(`\n\x1b[31m❌ Failed imports:\x1b[0m`);
    failedArticles.forEach(r => {
      console.log(`  - ${r.slug}: ${r.error}`);
    });
  }
  
  console.log(`\n\x1b[1m✅ Import completed!\x1b[0m`);
  console.log(`   Report: ${path.relative(ROOT, path.join(CONFIG.paths.logs, 'import-report.json'))}\n`);
  
  // Exit code
  if (report.summary.failed > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  log.error(`Unhandled error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});