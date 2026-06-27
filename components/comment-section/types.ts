export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration: number;
}

export interface ActionState {
  isLoading: boolean;
  error?: string;
}

export interface CommentActionStates {
  like?: ActionState;
  delete?: ActionState;
  pin?: ActionState;
  highlight?: ActionState;
  report?: ActionState;
  reply?: ActionState;
}

export interface CommentActionsState {
  [commentId: string]: CommentActionStates;
}

export type ActionType = keyof CommentActionStates;

export type CommentSort = 'newest' | 'oldest' | 'most_liked';

export interface Comment {
  id: string;
  page_path: string;
  parent_id: string | null;
  user_id: string | null;
  user_name: string;
  user_email: string | null;
  user_avatar: string | null;
  content: string;
  mentions: string[];
  likes_count: number;
  has_liked: boolean;
  is_pinned: boolean;
  is_highlighted: boolean;
  is_edited: boolean;
  is_deleted: boolean;
  is_spam: boolean;
  is_admin: boolean;
  created_at: string;
  edited_at: string | null;
  deleted_at: string | null;
  replies?: Comment[];
}

export interface UserInfo {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}