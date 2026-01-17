import { NextRequest } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  const baseUrl = 'https://riznet-official.vercel.app';
  const articlesDir = path.join(process.cwd(), 'content', 'articles');
  const files = fs.readdirSync(articlesDir);
  const articles = files
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const slug = f.replace(/\.md$/, '');
      const content = fs.readFileSync(path.join(articlesDir, f), 'utf8');
      const titleMatch = content.match(/title:\s*['"]?([^'"\n]+)/i);
      const title = titleMatch ? titleMatch[1] : slug;
      const pubMatch = content.match(/publishedAt:\s*['"]?([^'"\n]+)/i);
      const publishedAt = pubMatch ? pubMatch[1] : new Date().toISOString();
      return { slug, title, publishedAt };
    })
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Riz.Net – Tips Servis HP & Laptop</title>
    <link>${baseUrl}</link>
    <description>Oleh teknisi bersertifikat ATEI. Jakarta Pusat.</description>
    <language>id</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${articles.map(a => `
    <item>
      <title><![CDATA[${a.title}]]></title>
      <link>${baseUrl}/${a.slug}</link>
      <guid>${baseUrl}/${a.slug}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
    </item>`).join('')}
  </channel>
</rss>`;

  return new Response(rss.trim(), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  });
}