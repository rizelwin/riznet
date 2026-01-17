// scripts/seo/validate-frontmatter.mjs
import fs from 'fs/promises';
import path from 'path';
import grayMatter from 'gray-matter';

export async function validateFrontmatter() {
  console.log('Validating article frontmatter...');

  const articlesDir = path.join(process.cwd(), 'content', 'articles');
  const publicDir = path.join(process.cwd(), 'public');
  const files = await fs.readdir(articlesDir);
  const report = { valid: [], invalid: [] };

  for (const file of files) {
    if (!file.endsWith('.md') && !file.endsWith('.mdx')) continue;

    const slug = file.replace(/\.(md|mdx)$/, '');
    const fullPath = path.join(articlesDir, file);
    const content = await fs.readFile(fullPath, 'utf-8');
    const { data: fm } = grayMatter(content);

    const errors = [];

    if (!fm.title || typeof fm.title !== 'string' || fm.title.trim() === '') {
      errors.push('missing or invalid title');
    }


    if (!fm.date) {
      errors.push('missing date');
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.date)) {
      errors.push('invalid date format (expected YYYY-MM-DD)');
    }


    if (!fm.category || typeof fm.category !== 'string') {
      errors.push('missing or invalid category');
    }

 
    if (!fm.excerpt || typeof fm.excerpt !== 'string' || fm.excerpt.trim() === '') {
      errors.push('missing excerpt');
    } else if (fm.excerpt.length > 160) {
      errors.push('excerpt too long (>160 chars)');
    }

 
    if (!fm.og_image || typeof fm.og_image !== 'string') {
      errors.push('missing og_image');
    } else {
      if (!fm.og_image.startsWith('/og/')) {
        errors.push('og_image must start with /og/ (e.g., /og/article-slug.jpg)');
      } else {
        const ogFilePath = path.join(publicDir, fm.og_image);
        try {
          await fs.access(ogFilePath);
        } catch {
          errors.push(`og_image file not found: ${ogFilePath}`);
        }
      }
    }

    if (fm.author && fm.author !== 'Rizelwinhaner') {
      errors.push('author should be "Rizelwinhaner"');
    }


    if (fm.canonical_url) {
      if (typeof fm.canonical_url !== 'string') {
        errors.push('canonical_url must be a string');
      } else {
        const expectedUrl = `https://riznet-official.vercel.app/${slug}`;
        if (fm.canonical_url.trim() !== expectedUrl) {
          errors.push(`canonical_url should be "${expectedUrl}"`);
        }
      }
    }

    if (errors.length > 0) {
      report.invalid.push({ slug, errors });
    } else {
      report.valid.push(slug);
    }
  }


  await fs.mkdir(path.join(process.cwd(), 'logs'), { recursive: true });

  await fs.writeFile(
    path.join(process.cwd(), 'logs', 'seo-report.json'),
    JSON.stringify(report, null, 2)
  );

  console.log(`${report.valid.length} valid, ${report.invalid.length} invalid`);

  if (report.invalid.length > 0) {
    console.warn('\nInvalid articles:');
    report.invalid.forEach(item => {
      console.warn(`  - ${item.slug}:`);
      item.errors.forEach(err => console.warn(`      • ${err}`));
    });
  }
}