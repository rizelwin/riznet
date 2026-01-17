// app/layout.tsx
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

export const locales = ['en', 'id'] as const;
export const defaultLocale = 'en';

export default async function RootLayout({
  children,
  params: { lng }
}: {
  children: React.ReactNode;
  params: { lng: string };
}) {
  if (!locales.includes(lng as any)) notFound();

  const messages = await getMessages({ locale: lng });

  return (
    <html lang={lng}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}