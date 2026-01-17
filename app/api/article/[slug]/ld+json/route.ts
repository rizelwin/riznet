import { NextRequest } from 'next/server';
import { getArticleBySlug } from '@/lib/articles';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  const article = await getArticleBySlug(slug);
  if (!article) {
    return new Response('Not found', { status: 404 });
  }

  const baseUrl = 'https://riznet-official.vercel.app';
  const articleUrl = `${baseUrl}/artikel/${slug}`;

  const techArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.excerpt || '',
    datePublished: article.date,
    dateModified: article.date,
    author: {
      '@type': 'Person',
      name: article.author || 'Rizel Winhaner',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Riz.Net Official',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/assets/logo.png`,
      },
    },
    image: `${baseUrl}${article.thumbnail || `/og/${slug}.jpg`}`,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    articleSection: 'Artikel',
  };

  return new Response(JSON.stringify(techArticle, null, 2), {
    headers: {
      'Content-Type': 'application/ld+json; charset=utf-8',
    },
  });
}