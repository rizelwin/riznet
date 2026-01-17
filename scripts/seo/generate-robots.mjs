// scripts/seo/generate-robots.mjs
import fs from 'fs/promises';
import path from 'path';

export async function generateRobots() {
  console.log('⚙️  Generating public/robots.txt (static fallback)...');

  const sitemapUrl = 'https://riznet-official.vercel.app/sitemap.xml';

  const robots = `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}

# Block sensitive & internal routes
Disallow: /dashboard/
Disallow: /login/
Disallow: /register/
Disallow: /auth/
Disallow: /api/
Disallow: /callback/
Disallow: /not-found/
Disallow: /offline/

# Optional: Crawl delay (ignored by Google, but safe for other bots)
Crawl-delay: 10
`;

  await fs.writeFile(
    path.join(process.cwd(), 'public', 'robots.txt'),
    robots.trim() + '\n',
    'utf8'
  );

  console.log('✅ public/robots.txt generated');
}