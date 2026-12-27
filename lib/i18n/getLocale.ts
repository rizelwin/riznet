// lib/i18n/getLocale.ts
import { headers } from 'next/headers'
import { cookies } from 'next/headers'

export const SUPPORTED_LOCALES = ['id', 'en', 'fr', 'es', 'ja', 'zh', 'ar'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export async function getLocale(): Promise<Locale> {
  const headersList = await headers()
  const headerLocale = headersList.get('x-locale') as Locale
  if (headerLocale && SUPPORTED_LOCALES.includes(headerLocale)) {
    return headerLocale
  }

  const cookieStore = await cookies()
  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value as Locale
  if (cookieLocale && SUPPORTED_LOCALES.includes(cookieLocale)) {
    return cookieLocale
  }

  return 'id'
}