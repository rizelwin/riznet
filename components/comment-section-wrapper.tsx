// app/components/comment-section-wrapper.tsx
"use client";

import CommentSection from "./comment-section";
import { allowedCommentSlugs } from "@/lib/allowed-comment-slugs";

export interface CommentSectionWrapperProps {
  slug?: string;
}

export function CommentSectionWrapper({
  slug,
}: CommentSectionWrapperProps) {
  if (!slug || typeof slug !== 'string') {
    if (process.env.NODE_ENV === 'development') {
      console.warn("[CommentSectionWrapper] Dipanggil tanpa prop 'slug' yang valid:", { slug });
    }
    return null;
  }

  let cleanSlug = slug
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .split("/")[0]
    .replace(/\.(mdx?|html?)$/i, "");

  if (!cleanSlug) {
    if (process.env.NODE_ENV === 'development') {
      console.warn("[CommentSectionWrapper] Slug tidak valid setelah normalisasi:", slug);
    }
    return null;
  }

  if (!allowedCommentSlugs.has(cleanSlug)) {
    if (process.env.NODE_ENV === 'development') {
      console.info(`[CommentSectionWrapper] Komentar dinonaktifkan untuk slug: "${cleanSlug}"`);
    }
    return null;
  }

return <CommentSection slug={cleanSlug}/>;
}