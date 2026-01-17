/* ======================================================
   COMMENT TYPES — FINAL (page_path based)
   Matches Supabase table: article_comments
====================================================== */

/**
 * 📤 Represents a comment as read from the database.
 */
export interface Comment {
  /** Unique identifier */
  id: string;

  /** Target path or article */
  page_path: string | null;
  article_id: string | null;

  /** Nesting structure */
  parent_id: string | null;

  /** Author & content */
  name: string;
  comment: string;

  /** Optional metadata */
  rating: number | null;
  user_email: string | null;
  media_url: string | null;

  /** Moderation flags */
  is_approved: boolean;
  is_admin: boolean;

  /** Engagement */
  likes: number;
  liked_by_user?: boolean;

  /** Timestamp (ISO string) */
  created_at: string;
}

/* ======================================================
   INSERT TYPE — for creating new comments or replies
====================================================== */

/**
 * 📥 Payload for inserting a new comment or reply via API.
 */
export interface CommentInsert {
  /** Target — at least one must be provided */
  page_path?: string;
  article_id?: string;

  /** Required content */
  name: string;
  comment: string;

  /** Optional fields */
  parent_id?: string | null;
  rating?: number | null;
  user_email?: string | null;
  media_url?: string | null;

  /** System flags (usually set by server) */
  is_approved?: boolean;
  is_admin?: boolean;
}