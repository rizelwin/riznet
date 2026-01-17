// app/robots.ts
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/auth/',
        '/login/',
        '/register/',
        '/dashboard/',
        '/offline/',
        '/not-found/',
      ],
    },
    sitemap: 'https://riznet-official.vercel.app/sitemap.xml',
    host: 'https://riznet-official.vercel.app',
  };
}