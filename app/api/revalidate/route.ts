// app/api/revalidate/route.ts
import { revalidatePath } from 'next/cache'

export async function POST(request: Request) {
  const paths = [
    '/',
    '/articles',
    '/kb',
    '/services',
    '/faq',
    '/profile',
    '/reviews',
    '/contact',
    '/about'
  ]

  paths.forEach(path => {
    revalidatePath(path)
  })

  return Response.json({
    success: true,
    revalidated: paths.length,
    timestamp: new Date().toISOString()
  })
}