// scripts/seo/generate-og-mapping.mjs
import fs from 'fs/promises';
import path from 'path';

export async function generateOgMapping() {
  console.log('Generating OG image mapping from valid articles...');

  const cwd = process.cwd();
  const ogDir = path.join(cwd, 'public', 'og');
  const articlesDir = path.join(cwd, 'content', 'articles');

  let articleFiles = [];
  try {
    articleFiles = await fs.readdir(articlesDir);
  } catch (err) {
    console.warn('Folder artikel tidak ditemukan, lewati OG mapping.');
    return;
  }

  const validSlugs = new Set(
    articleFiles
      .filter(f => f.endsWith('.md'))
      .map(f => f.replace(/\.md$/, ''))
  );

  let ogFiles = [];
  try {
    ogFiles = await fs.readdir(ogDir);
  } catch (err) {
    console.warn(' Folder public/og tidak ditemukan.');
    return;
  }

  const ogImageSet = new Set(
    ogFiles.filter(f => /\.(jpg|png|jpeg|webp)$/i.test(f))
  );

  const mapping = {};

  for (const slug of validSlugs) {
    const extensions = ['.jpg', '.png', '.jpeg', '.webp'];
    let matchedFile = null;

    for (const ext of extensions) {
      const filename = slug + ext;
      if (ogImageSet.has(filename)) {
        matchedFile = `/og/${filename}`;
        break;
      }
    }

    mapping[slug] = matchedFile || '/og/default.jpg';
  }

  mapping['fallback'] = '/og/default.webp';

  const outputDir = path.join(cwd, 'lib', 'seo');
  await fs.mkdir(outputDir, { recursive: true });

  await fs.writeFile(
    path.join(outputDir, 'og-mapping.json'),
    JSON.stringify(mapping, null, 2)
  );

  console.log(` OG mapping generated for ${validSlugs.size} articles`);
  console.log(`   • Fallback: /og/default.webp`);
}