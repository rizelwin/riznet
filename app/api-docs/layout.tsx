// app/api-docs/layout.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'API Documentation - Riz.Net Official',
  description: 'Complete API reference for Riz.Net Official services',
  robots: {
    index: false,
    follow: true,
  },
};

export default function ApiDocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  );
}