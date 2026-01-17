'use client'

import { usePathname } from 'next/navigation'

export default function SchemaGate({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  //ADMIN & DASHBOARD
  if (pathname.startsWith('/admin')) return null

  return <>{children}</>
}
