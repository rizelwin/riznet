
import type { ReactNode } from 'react';

import type { Metadata } from 'next';

import '../globals.css';

import MainLayoutClient from './MainLayoutClient';

export const metadata: Metadata = {

  robots: {
    index: true,
    follow: true,
  },
};

export default function MainLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <MainLayoutClient>
      {children}
    </MainLayoutClient>
  );
}
