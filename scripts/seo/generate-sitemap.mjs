// scripts/seo/generate-sitemap.mjs
import fs from 'fs/promises';
import path from 'path';

export async function generateSitemap() {
  console.log('⚙️  Generating app/sitemap.ts...');

  const baseUrl = 'https://riznetofficial.com/';
  const staticPaths = [
  '/',
  '/id', 

  '/search',

  '/services',
  '/tracking',
  '/garansi',

  '/blog',
  '/artikel',
  '/update-news',
  '/reviews',
  '/testimoni',

  '/about',
  '/contact',
  '/faq',
  '/help',
  '/api-docs',

  '/privacy',
  '/terms',
  '/cookie',
  '/disclaimer',
  '/copyright',
  '/subscribe',
  '/sitemap-html',
  '/downloads',
  '/offline',
  '/not-found',
];

  const articlesDir = path.join(process.cwd(), 'content', 'articles');
  let articleSlugs = [];
  try {
    const files = await fs.readdir(articlesDir);
    articleSlugs = files
      .filter(f => f.endsWith('.md') || f.endsWith('.mdx'))
      .map(f => f.replace(/\.(md|mdx)$/, ''));
  } catch (err) {
    console.warn(' Tidak dapat membaca folder artikel, lewati...');
  }

  const allPaths = [...staticPaths, ...articleSlugs];

  const tsContent = `// Generated automatically by scripts/seo/generate-sitemap.mjs
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = '${baseUrl}';
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    ${staticPaths
      .filter(p => p !== '/')
      .map(
        p => `{
      url: \`\${baseUrl}${p}\`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    }`
      )
      .join(',\n    ')},
    ${articleSlugs
      .map(
        slug => `{
      url: \`\${baseUrl}/${slug}\`,
      lastModified: new Date(), // idealnya ambil dari frontmatter.publishedAt
      changeFrequency: 'monthly',
      priority: 0.9,
    }`
      )
      .join(',\n    ')}
  ];
}
`;

  await fs.writeFile(path.join(process.cwd(), 'app', 'sitemap.ts'), tsContent);
  console.log(`app/sitemap.ts generated with ${articleSlugs.length} articles`);
}