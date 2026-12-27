#!/usr/bin/env node
/**
 * Frontmatter Validator - Riz.Net Official
 * 
 * Validates article frontmatter with:
 * - Comprehensive field validation
 * - Severity levels (error, warning, info)
 * - Auto-fix capabilities
 * - CI/CD integration (exit codes)
 * - Duplicate detection
 * - Orphan asset detection
 * 
 * Usage:
 *   node scripts/seo/validate-frontmatter.mjs [--strict|--fix|--json|--verbose]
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
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://riznetofficial.com',
  paths: {
    articles: 'content/articles',
    public: 'public',
    ogImages: 'public/og',
    logs: 'logs',
  },
  
  // Required fields
  required: ['title', 'date', 'category', 'excerpt', 'og_image'],
  
  // Optional fields
  optional: ['description', 'tags', 'author', 'canonical_url', 'draft', 'keywords', 'publishedAt', 'updated', 'image', 'slug'],
  
  // Validation rules
  rules: {
    title: {
      type: 'string',
      minLength: 10,
      maxLength: 70,
      required: true,
    },
    date: {
      type: 'date',
      format: 'YYYY-MM-DD',
      required: true,
      mustBeValid: true,
      notFuture: true,
    },
    category: {
      type: 'string',
      required: true,
      enum: [
        'smartphone',
        'laptop',
        'pc',
        'windows',
        'android',
        'ios',
        'network',
        'tips',
        'tutorial',
        'news',
        'review',
        'other',
      ],
    },
    excerpt: {
      type: 'string',
      minLength: 50,
      maxLength: 160,
      required: true,
    },
    description: {
      type: 'string',
      minLength: 50,
      maxLength: 160,
      required: false,
    },
    og_image: {
      type: 'string',
      required: true,
      mustStartWith: '/og/',
      mustExist: true,
      allowedExtensions: ['.jpg', '.jpeg', '.png', '.webp'],
    },
    author: {
      type: 'string',
      required: false,
      default: 'Rizelwinhaner',
    },
    tags: {
      type: 'array',
      required: false,
      minItems: 1,
      maxItems: 10,
      itemType: 'string',
    },
    keywords: {
      type: 'array',
      required: false,
      minItems: 3,
      maxItems: 10,
      itemType: 'string',
    },
    draft: {
      type: 'boolean',
      required: false,
      default: false,
    },
    canonical_url: {
      type: 'string',
      required: false,
      mustBeUrl: true,
    },
    slug: {
      type: 'string',
      required: false,
      mustMatchFilename: true,
    },
  },
  
  // Content validation
  content: {
    minLength: 300,
    mustHaveHeadings: true,
    minHeadings: 2,
  },
  
  // Auto-fix options
  autoFix: {
    generateExcerpt: true,
    generateDescription: true,
    generateSlug: true,
    fixDateFormat: true,
    addDefaultAuthor: true,
    fixCanonicalUrl: true,
    generateKeywords: true,
  },
};

// ===== CLI PARSING =====
const args = process.argv.slice(2);
const FLAGS = {
  strict: args.includes('--strict'),
  fix: args.includes('--fix'),
  json: args.includes('--json'),
  verbose: args.includes('--verbose') || args.includes('-v'),
  help: args.includes('--help') || args.includes('-h'),
  draft: args.includes('--draft'),
};

if (FLAGS.help) {
  console.log(`
\x1b[1mFrontmatter Validator - Riz.Net Official\x1b[0m

Usage:
  node scripts/seo/validate-frontmatter.mjs [options]

Options:
  --strict   Treat warnings as errors (exit code 1)
  --fix      Auto-fix common issues
  --json     Output report as JSON
  --verbose  Show detailed validation info
  --draft    Include draft articles in validation
  -v         Verbose mode
  -h, --help Show this help message

Examples:
  node scripts/seo/validate-frontmatter.mjs
  node scripts/seo/validate-frontmatter.mjs --strict
  node scripts/seo/validate-frontmatter.mjs --fix
  node scripts/seo/validate-frontmatter.mjs --fix --verbose
  `);
  process.exit(0);
}

// ===== LOGGING =====
const log = {
  info: (msg) => !FLAGS.json && console.log(`\x1b[36mℹ\x1b[0m ${msg}`),
  success: (msg) => !FLAGS.json && console.log(`\x1b[32m✓\x1b[0m ${msg}`),
  warn: (msg) => !FLAGS.json && console.log(`\x1b[33m⚠\x1b[0m ${msg}`),
  error: (msg) => !FLAGS.json && console.error(`\x1b[31m✗\x1b[0m ${msg}`),
  debug: (msg) => FLAGS.verbose && !FLAGS.json && console.log(`\x1b[90m  ${msg}\x1b[0m`),
};

// ===== UTILITIES =====
function resolvePath(...segments) {
  return path.join(ROOT, ...segments);
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isValidDate(dateStr) {
  const date = new Date(dateStr);
  return !isNaN(date.getTime());
}

function isFutureDate(dateStr) {
  const date = new Date(dateStr);
  return date > new Date();
}

function isValidUrl(urlStr) {
  try {
    new URL(urlStr);
    return true;
  } catch {
    return false;
  }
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

function extractKeywords(content, maxKeywords = 10) {
  // Simple keyword extraction (can be improved with NLP)
  const words = content
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 3);
  
  const wordCount = {};
  words.forEach(word => {
    wordCount[word] = (wordCount[word] || 0) + 1;
  });
  
  return Object.entries(wordCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxKeywords)
    .map(([word]) => word);
}

// ===== FRONTMATTER PARSER =====
async function loadFrontmatterParser() {
  try {
    const mod = await import('gray-matter');
    return mod.default;
  } catch {
    log.warn('gray-matter not found, using regex parser');
    return null;
  }
}

function parseFrontmatterRegex(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return { data: {}, content: '' };
  
  const data = {};
  const lines = match[1].split('\n');
  
  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    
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
    
    data[key] = value;
  }
  
  const bodyContent = content.slice(match[0].length).trim();
  
  return { data, content: bodyContent };
}

// ===== VALIDATION =====
async function validateArticle(filePath, slug, matter) {
  const errors = [];
  const warnings = [];
  const fixes = [];
  
  const content = await fs.readFile(filePath, 'utf8');
  const { data: fm, content: bodyContent } = matter 
    ? matter(content) 
    : parseFrontmatterRegex(content);
  
  const originalFm = { ...fm };
  
  // ===== TITLE =====
  if (!fm.title || typeof fm.title !== 'string') {
    errors.push({ field: 'title', message: 'missing or invalid title', severity: 'error' });
  } else {
    if (fm.title.trim().length < CONFIG.rules.title.minLength) {
      warnings.push({ field: 'title', message: `title too short (<${CONFIG.rules.title.minLength} chars)`, severity: 'warning' });
    }
    if (fm.title.length > CONFIG.rules.title.maxLength) {
      warnings.push({ field: 'title', message: `title too long (>${CONFIG.rules.title.maxLength} chars)`, severity: 'warning' });
    }
  }
  
  // ===== DATE =====
  if (!fm.date) {
    errors.push({ field: 'date', message: 'missing date', severity: 'error' });
  } else {
    const dateStr = String(fm.date);
    
    // Check format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      errors.push({ field: 'date', message: 'invalid date format (expected YYYY-MM-DD)', severity: 'error' });
    } else {
      // Check if valid date
      if (!isValidDate(dateStr)) {
        errors.push({ field: 'date', message: 'invalid date value', severity: 'error' });
      }
      // Check if future date
      else if (isFutureDate(dateStr)) {
        warnings.push({ field: 'date', message: 'date is in the future', severity: 'warning' });
      }
    }
  }
  
  // ===== CATEGORY =====
  if (!fm.category || typeof fm.category !== 'string') {
    errors.push({ field: 'category', message: 'missing or invalid category', severity: 'error' });
  } else if (CONFIG.rules.category.enum && !CONFIG.rules.category.enum.includes(fm.category)) {
    warnings.push({ 
      field: 'category', 
      message: `category "${fm.category}" not in allowed list: ${CONFIG.rules.category.enum.join(', ')}`, 
      severity: 'warning' 
    });
  }
  
  // ===== EXCERPT =====
  if (!fm.excerpt || typeof fm.excerpt !== 'string' || fm.excerpt.trim() === '') {
    if (FLAGS.fix && CONFIG.autoFix.generateExcerpt) {
      const generated = extractExcerpt(bodyContent || content, CONFIG.rules.excerpt.maxLength);
      fm.excerpt = generated;
      fixes.push({ field: 'excerpt', message: 'auto-generated excerpt from content', severity: 'fix' });
    } else {
      errors.push({ field: 'excerpt', message: 'missing excerpt', severity: 'error' });
    }
  } else {
    if (fm.excerpt.length < CONFIG.rules.excerpt.minLength) {
      warnings.push({ field: 'excerpt', message: `excerpt too short (<${CONFIG.rules.excerpt.minLength} chars)`, severity: 'warning' });
    }
    if (fm.excerpt.length > CONFIG.rules.excerpt.maxLength) {
      warnings.push({ field: 'excerpt', message: `excerpt too long (>${CONFIG.rules.excerpt.maxLength} chars)`, severity: 'warning' });
    }
  }
  
  // ===== DESCRIPTION =====
  if (!fm.description && FLAGS.fix && CONFIG.autoFix.generateDescription) {
    fm.description = fm.excerpt || extractExcerpt(bodyContent || content, CONFIG.rules.description.maxLength);
    fixes.push({ field: 'description', message: 'auto-generated description', severity: 'fix' });
  }
  
  // ===== OG IMAGE =====
  if (!fm.og_image || typeof fm.og_image !== 'string') {
    errors.push({ field: 'og_image', message: 'missing og_image', severity: 'error' });
  } else {
    if (!fm.og_image.startsWith('/og/')) {
      errors.push({ field: 'og_image', message: 'og_image must start with /og/', severity: 'error' });
    } else {
      const ext = path.extname(fm.og_image).toLowerCase();
      if (!CONFIG.rules.og_image.allowedExtensions.includes(ext)) {
        errors.push({ 
          field: 'og_image', 
          message: `invalid extension ${ext} (allowed: ${CONFIG.rules.og_image.allowedExtensions.join(', ')})`, 
          severity: 'error' 
        });
      } else {
        const ogFilePath = resolvePath(CONFIG.paths.public, fm.og_image);
        try {
          await fs.access(ogFilePath);
        } catch {
          errors.push({ field: 'og_image', message: `file not found: ${fm.og_image}`, severity: 'error' });
        }
      }
    }
  }
  
  // ===== AUTHOR =====
  if (!fm.author && FLAGS.fix && CONFIG.autoFix.addDefaultAuthor) {
    fm.author = CONFIG.rules.author.default;
    fixes.push({ field: 'author', message: `added default author: ${fm.author}`, severity: 'fix' });
  }
  
  // ===== TAGS =====
  if (fm.tags && !Array.isArray(fm.tags)) {
    warnings.push({ field: 'tags', message: 'tags should be an array', severity: 'warning' });
  } else if (Array.isArray(fm.tags)) {
    if (fm.tags.length < CONFIG.rules.tags.minItems) {
      warnings.push({ field: 'tags', message: `too few tags (<${CONFIG.rules.tags.minItems})`, severity: 'warning' });
    }
    if (fm.tags.length > CONFIG.rules.tags.maxItems) {
      warnings.push({ field: 'tags', message: `too many tags (>${CONFIG.rules.tags.maxItems})`, severity: 'warning' });
    }
  }
  
  // ===== KEYWORDS =====
  if (!fm.keywords && FLAGS.fix && CONFIG.autoFix.generateKeywords) {
    fm.keywords = extractKeywords(bodyContent || content, CONFIG.rules.keywords.maxItems);
    fixes.push({ field: 'keywords', message: `auto-generated ${fm.keywords.length} keywords`, severity: 'fix' });
  }
  
  // ===== CANONICAL URL =====
  if (fm.canonical_url) {
    if (typeof fm.canonical_url !== 'string') {
      errors.push({ field: 'canonical_url', message: 'must be a string', severity: 'error' });
    } else if (!isValidUrl(fm.canonical_url)) {
      errors.push({ field: 'canonical_url', message: 'invalid URL format', severity: 'error' });
    } else {
      const expectedUrl = `${CONFIG.baseUrl}/${slug}`;
      if (fm.canonical_url.trim() !== expectedUrl) {
        if (FLAGS.fix && CONFIG.autoFix.fixCanonicalUrl) {
          fm.canonical_url = expectedUrl;
          fixes.push({ field: 'canonical_url', message: `fixed to ${expectedUrl}`, severity: 'fix' });
        } else {
          warnings.push({ field: 'canonical_url', message: `should be "${expectedUrl}"`, severity: 'warning' });
        }
      }
    }
  }
  
  // ===== SLUG =====
  if (fm.slug && fm.slug !== slug) {
    warnings.push({ field: 'slug', message: `slug in frontmatter (${fm.slug}) doesn't match filename (${slug})`, severity: 'warning' });
  }
  
  // ===== CONTENT VALIDATION =====
  if (bodyContent) {
    if (bodyContent.length < CONFIG.content.minLength) {
      warnings.push({ field: 'content', message: `content too short (<${CONFIG.content.minLength} chars)`, severity: 'warning' });
    }
    
    if (CONFIG.content.mustHaveHeadings) {
      const headings = bodyContent.match(/^#+\s+.+$/gm) || [];
      if (headings.length < CONFIG.content.minHeadings) {
        warnings.push({ field: 'content', message: `too few headings (<${CONFIG.content.minHeadings})`, severity: 'warning' });
      }
    }
  }
  
  return {
    slug,
    fm,
    originalFm,
    errors,
    warnings,
    fixes,
    isValid: errors.length === 0,
    isDraft: fm.draft === true,
  };
}

// ===== DUPLICATE DETECTION =====
function detectDuplicates(results) {
  const slugMap = new Map();
  const duplicates = [];
  
  for (const result of results) {
    if (slugMap.has(result.slug)) {
      duplicates.push({
        slug: result.slug,
        files: [slugMap.get(result.slug), result.slug],
      });
    } else {
      slugMap.set(result.slug, result.slug);
    }
  }
  
  return duplicates;
}

// ===== ORPHAN DETECTION =====
async function detectOrphanOgImages(usedImages) {
  const ogDir = resolvePath(CONFIG.paths.ogImages);
  
  if (!fsSync.existsSync(ogDir)) {
    return [];
  }
  
  const files = await fs.readdir(ogDir);
  const orphans = [];
  
  for (const file of files) {
    if (!/\.(jpg|jpeg|png|webp)$/i.test(file)) continue;
    if (file === 'default.jpg') continue; // Skip default
    
    const imagePath = `/og/${file}`;
    if (!usedImages.has(imagePath)) {
      orphans.push(imagePath);
    }
  }
  
  return orphans;
}

// ===== AUTO-FIX =====
async function applyFixes(filePath, result, matter) {
  if (result.fixes.length === 0) return;
  
  const content = await fs.readFile(filePath, 'utf8');
  
  let newContent;
  if (matter) {
    const { data, content: body } = matter(content);
    const updatedData = { ...data, ...result.fm };
    newContent = matter.stringify(body, updatedData);
  } else {
    // Manual frontmatter update
    const fmLines = Object.entries(result.fm)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${key}: [${value.map(v => `"${v}"`).join(', ')}]`;
        } else if (typeof value === 'boolean') {
          return `${key}: ${value}`;
        } else {
          return `${key}: "${value}"`;
        }
      })
      .join('\n');
    
    newContent = `---\n${fmLines}\n---\n\n${result.originalFm.__content || ''}`;
  }
  
  await fs.writeFile(filePath, newContent, 'utf8');
}

// ===== MAIN =====
async function main() {
  console.log('\n\x1b[1m🔍 Frontmatter Validator - Riz.Net Official\x1b[0m\n');
  
  const matter = await loadFrontmatterParser();
  
  const articlesDir = resolvePath(CONFIG.paths.articles);
  if (!fsSync.existsSync(articlesDir)) {
    log.error(`Articles directory not found: ${CONFIG.paths.articles}`);
    process.exit(1);
  }
  
  const files = await fs.readdir(articlesDir);
  const mdFiles = files.filter(f => f.endsWith('.md') || f.endsWith('.mdx'));
  
  log.info(`Found ${mdFiles.length} article(s)`);
  
  const results = [];
  const usedOgImages = new Set();
  
  for (const file of mdFiles) {
    const slug = file.replace(/\.(md|mdx)$/, '');
    const fullPath = path.join(articlesDir, file);
    
    log.debug(`Validating: ${slug}`);
    
    const result = await validateArticle(fullPath, slug, matter);
    results.push(result);
    
    if (result.fm.og_image) {
      usedOgImages.add(result.fm.og_image);
    }
    
    // Apply fixes if enabled
    if (FLAGS.fix && result.fixes.length > 0) {
      await applyFixes(fullPath, result, matter);
      log.success(`Fixed ${result.fixes.length} issue(s) in ${slug}`);
    }
  }
  
  // Detect duplicates
  const duplicates = detectDuplicates(results);
  
  // Detect orphan OG images
  const orphans = await detectOrphanOgImages(usedOgImages);
  
  // Generate report
  const report = {
    timestamp: new Date().toISOString(),
    mode: FLAGS.strict ? 'strict' : 'normal',
    fixed: FLAGS.fix,
    summary: {
      total: results.length,
      valid: results.filter(r => r.isValid && (!r.isDraft || FLAGS.draft)).length,
      invalid: results.filter(r => !r.isValid && (!r.isDraft || FLAGS.draft)).length,
      drafts: results.filter(r => r.isDraft).length,
      errors: results.reduce((sum, r) => sum + r.errors.length, 0),
      warnings: results.reduce((sum, r) => sum + r.warnings.length, 0),
      fixes: results.reduce((sum, r) => sum + r.fixes.length, 0),
    },
    duplicates,
    orphanOgImages: orphans,
    articles: results.map(r => ({
      slug: r.slug,
      valid: r.isValid,
      draft: r.isDraft,
      errors: r.errors,
      warnings: r.warnings,
      fixes: r.fixes,
    })),
  };
  
  // Save report
  const logsDir = resolvePath(CONFIG.paths.logs);
  await fs.mkdir(logsDir, { recursive: true });
  await fs.writeFile(
    path.join(logsDir, 'seo-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  // Output results
  if (FLAGS.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`\n\x1b[1m📊 Validation Summary\x1b[0m`);
    console.log(`  Total: ${report.summary.total}`);
    console.log(`  \x1b[32mValid: ${report.summary.valid}\x1b[0m`);
    console.log(`  \x1b[31mInvalid: ${report.summary.invalid}\x1b[0m`);
    console.log(`  Drafts: ${report.summary.drafts}`);
    console.log(`  Errors: ${report.summary.errors}`);
    console.log(`  Warnings: ${report.summary.warnings}`);
    if (FLAGS.fix) {
      console.log(`  \x1b[36mFixed: ${report.summary.fixes}\x1b[0m`);
    }
    
    if (duplicates.length > 0) {
      console.log(`\n\x1b[33m⚠ Duplicate slugs detected:\x1b[0m`);
      duplicates.forEach(d => console.log(`  - ${d.slug}`));
    }
    
    if (orphans.length > 0) {
      console.log(`\n\x1b[33m⚠ Orphan OG images (${orphans.length}):\x1b[0m`);
      orphans.forEach(o => console.log(`  - ${o}`));
    }
    
    // Show invalid articles
    const invalidArticles = results.filter(r => !r.isValid && (!r.isDraft || FLAGS.draft));
    if (invalidArticles.length > 0) {
      console.log(`\n\x1b[31m❌ Invalid articles:\x1b[0m`);
      invalidArticles.forEach(r => {
        console.log(`  \x1b[1m${r.slug}\x1b[0m${r.isDraft ? ' [DRAFT]' : ''}`);
        r.errors.forEach(err => {
          console.log(`    \x1b[31m✗\x1b[0m ${err.field}: ${err.message}`);
        });
        r.warnings.forEach(warn => {
          console.log(`    \x1b[33m⚠\x1b[0m ${warn.field}: ${warn.message}`);
        });
      });
    }
    
    // Show warnings
    const articlesWithWarnings = results.filter(r => r.warnings.length > 0 && r.isValid);
    if (articlesWithWarnings.length > 0) {
      console.log(`\n\x1b[33m⚠ Articles with warnings:\x1b[0m`);
      articlesWithWarnings.forEach(r => {
        console.log(`  \x1b[1m${r.slug}\x1b[0m`);
        r.warnings.forEach(warn => {
          console.log(`    \x1b[33m⚠\x1b[0m ${warn.field}: ${warn.message}`);
        });
      });
    }
  }
  
  // Exit code
  const hasErrors = report.summary.errors > 0;
  const hasWarnings = report.summary.warnings > 0;
  
  if (hasErrors || (FLAGS.strict && hasWarnings)) {
    console.log(`\n\x1b[31m❌ Validation failed\x1b[0m`);
    process.exit(1);
  } else {
    console.log(`\n\x1b[32m✅ Validation passed\x1b[0m`);
    process.exit(0);
  }
}

main().catch(err => {
  log.error(`Fatal error: ${err.message}`);
  console.error(err.stack);
  process.exit(1);
});