export interface Comment {
  id: string;
  page_path: string;
  article_id: string | null;
  parent_id: string | null;
  user_id: string | null;
  user_name: string;
  user_email: string | null;
  user_avatar: string | null;
  content: string;
  mentions: string[];
  likes_count: number;
  replies_count: number;
  is_edited: boolean;
  is_pinned: boolean;
  is_highlighted: boolean;
  is_spam: boolean;
  is_deleted: boolean;
  deleted_at: string | null;
  edited_at: string | null;
  created_at: string;
  updated_at: string;
  user_has_liked?: boolean;
  replies?: Comment[];
}

export interface CommentLike {
  id: string;
  comment_id: string;
  user_id: string | null;
  ip_hash: string | null;
  created_at: string;
}

export interface CommentReport {
  id: string;
  comment_id: string;
  user_id: string | null;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved';
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
}

export type CommentSortOption = 'newest' | 'oldest' | 'most_liked';

export interface CommentFilters {
  sort: CommentSortOption;
  showDeleted?: boolean;
  showSpam?: boolean;
  pinnedOnly?: boolean;
}