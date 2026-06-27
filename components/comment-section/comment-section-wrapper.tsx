'use client';

import { memo } from 'react';
import CommentSection from './comment-section';
import { cleanSlug } from './utils';

interface CommentSectionWrapperProps {
  slug?: string;
  isAdmin?: boolean;
  currentUserId?: string | null;
}

export function CommentSectionWrapper({
  slug,
  isAdmin = false,
  currentUserId = null,
}: CommentSectionWrapperProps) {

  if (!slug || typeof slug !== 'string') {
    return null;
  }

  let cleanSlug = slug
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .split("/")[0]
    .replace(/\.(mdx?|html?)$/i, "");

  if (!cleanSlug) {
    return null;
  }

  return (
    <CommentSection 
      slug={cleanSlug}
      isAdmin={isAdmin}
      currentUserId={currentUserId}
    />
  );
}