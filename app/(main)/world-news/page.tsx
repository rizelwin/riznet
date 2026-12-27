// app/(main)/world-news/page.tsx
import { Metadata } from 'next';
import WorldNewsClient from './WorldNewsClient';
import { worldNews } from './_data/news-data';

export const metadata: Metadata = {
  title: 'World News — Real-Time Global Updates from 195+ Countries | Riz.Net',
  description: 'Latest world news updates from the Americas, Europe, Asia, Middle East, Africa, and Oceania. Breaking news, in-depth analysis, and live reports from global correspondents.',
  keywords: ['world news', 'breaking news', 'international', 'global news', 'latest news', 'real-time updates'],
  alternates: {
    canonical: 'https://riznetofficial.com/world-news',
  },
  openGraph: {
    title: 'World News — Real-Time Global Updates | Riz.Net',
    description: 'Latest world news updates from 195+ countries. Breaking news and in-depth analysis.',
    type: 'website',
    url: 'https://riznetofficial.com/world-news',
    images: [{
      url: 'https://riznetofficial.com/og/default.webp',
      width: 1200,
      height: 630,
      alt: 'World News Riz.Net'
    }],
    siteName: 'Riz.Net Official',
    locale: 'en-US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'World News — Real-Time Global Updates',
    description: 'Latest world news updates from 195+ countries',
    images: ['https://riznetofficial.com/og/default.webp'],
  },
};

function generateNewsSchema() {
  const newsArticles = worldNews.slice(0, 5).map(article => ({
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.thumbnail.startsWith('http') 
      ? article.thumbnail 
      : `https://riznetofficial.com${article.thumbnail}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Riz.Net Official',
      logo: {
        '@type': 'ImageObject',
        url: 'https://riznetofficial.com/logo.webp',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://riznetofficial.com/world-news`,
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'World News - Global Real-Time Updates',
        description: 'Real-time world news from 195+ countries. Breaking news, in-depth analysis, and live reports.',
        url: 'https://riznetofficial.com/world-news',
      },
      ...newsArticles,
    ],
  };
}

export default function WorldNewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateNewsSchema(), null, 2),
        }}
      />
      <WorldNewsClient/>
    </>
  );
}