'use client';

import CommentSection from './comment-section';

interface CommentSectionWrapperProps {
  slug?: string;
}

export function CommentSectionWrapper({ slug }: CommentSectionWrapperProps) {
  if (!slug || typeof slug !== 'string') return null;

  const cleanedSlug = slug.trim().replace(/^\/+|\/+$/g, "").split("/")[0];
  if (!cleanedSlug) return null;

  return <CommentSection slug={cleanedSlug} />;
}