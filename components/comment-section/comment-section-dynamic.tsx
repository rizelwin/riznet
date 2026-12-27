'use client';

import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { CommentSectionWrapper } from './comment-section-wrapper';

export function CommentSectionDynamic() {
  const pathname = usePathname();
  const { loading } = useAuth();

  if (!pathname || pathname === '/') return null;
  
  const slug = pathname.split('/').filter(Boolean).pop();
  if (!slug) return null;
  
  if (loading) {
    return (
      <div className="mt-12 container mx-auto px-4">
        <div className="flex items-center justify-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 container mx-auto px-4">
      <CommentSectionWrapper slug={slug} />
    </div>
  );
}