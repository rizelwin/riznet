// app/robots.ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/artikel/',
          '/artikel/page/',
          '/blog/',
          '/about/',
          '/contact/',
          '/cookie/',
          '/disclaimer/',
          '/faq/',
          '/garansi/',
          '/help/',
          '/id/',
          '/privacy/',
          '/reviews/',
          '/services/',
          '/sitemap-html/',
          '/subscribe/',
          '/terms/',
          '/testimoni/',
          '/tracking/',
          '/update-news/',
          '/og/',
          '/assets/',
          '/images/',
          '/icons/',
          '/fonts/',
        ],
        disallow: [
          '/api/',
          '/auth/',
          '/login/',
          '/signup/',
          '/callback/',
          '/admin/',
          '/dashboard/',
          '/offline/',
          '/not-found/',
          '/search/',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: [
          '/',
          '/artikel/',
          '/og/',
          '/assets/',
          '/images/',
          '/icons/',
          '/fonts/',
        ],
        disallow: [
          '/api/',
          '/admin/',
          '/auth/',
          '/login/',
          '/signup/',
          '/dashboard/',
          '/search/',
        ],
      },
      {
        userAgent: 'GPTBot',
        disallow: ['/'],
      },
      {
        userAgent: 'CCBot',
        disallow: ['/'],
      },
    ],
    sitemap: 'https://riznetofficial.com/sitemap.xml',
  };
}