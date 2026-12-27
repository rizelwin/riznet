import { headers } from 'next/headers';

export async function getLocaleServer() {
  const headersList = await headers();
  return headersList.get('x-locale') || 'id';
}