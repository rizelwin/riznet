import { createClient } from '@/lib/supabase/client';

const ANON_TOKEN_KEY = 'anon_comment_session_token';

const getAnonToken = () => {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(ANON_TOKEN_KEY);
  } catch {
    return null;
  }
};

export interface CommentPayload {
  page_path: string;
  content: string;
  user_name?: string;
  parent_id?: string;
}

export interface CommentActionResult {
  success: boolean;
  data?: any;
  error?: string;
  hasMore?: boolean;
  moderation?: {
    status: string;
    isToxic: boolean;
    matches: any[];
  };
}

async function makeRequest(url: string, method: string, body?: any) {
  const supabase = createClient();
  
  const { data: { session } } = await supabase.auth.getSession();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  };

  if (session?.access_token) {
    headers['Authorization'] = `Bearer ${session.access_token}`;
  }

  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    headers['x-development-admin'] = 'true';
  }

  const anonToken = getAnonToken();
  if (anonToken) {
    headers['x-session-token'] = anonToken;
  }

  const response = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json();
  
  return { response, data };
}

export const commentActions = {
  async getComments(
    pagePath: string,
    sort: string = 'newest',
    limit: number = 50,
    offset: number = 0
  ): Promise<CommentActionResult> {
    try {
      const params = new URLSearchParams({
        page_path: pagePath,
        sort,
        limit: String(limit),
        offset: String(offset),
      });
      
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments?${params.toString()}`,
        'GET'
      );
      
      if (!response.ok) throw new Error(data.error || 'Failed to fetch comments');
      
      return { success: true, data: data.data, hasMore: data.hasMore };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to fetch comments' };
    }
  },

  async createComment(payload: CommentPayload): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments`,
        'POST',
        payload
      );
      
      const newToken = response.headers.get('x-set-session-token');
      if (newToken && typeof window !== 'undefined') {
        localStorage.setItem(ANON_TOKEN_KEY, newToken);
      }

      if (!response.ok) throw new Error(data.error || 'Failed to create comment');
      
      return {
        success: true,
        data: data.data,
        moderation: data.moderation,
      };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to create comment' };
    }
  },

  async likeComment(commentId: string): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'like' }
      );

      if (!response.ok) throw new Error(data.error || 'Failed to like comment');

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to like comment' };
    }
  },

  async deleteComment(commentId: string, hardDelete: boolean = false): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'delete', hard_delete: hardDelete }
      );

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete comment');
      }

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to delete comment' };
    }
  },

  async pinComment(commentId: string, pinned: boolean): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'pin', value: pinned }
      );

      if (!response.ok) throw new Error(data.error || 'Failed to pin comment');

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to pin comment' };
    }
  },

  async highlightComment(commentId: string, highlighted: boolean): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'highlight', value: highlighted }
      );

      if (!response.ok) throw new Error(data.error || 'Failed to highlight comment');

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to highlight comment' };
    }
  },

  async approveComment(commentId: string): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'approve' }
      );

      if (!response.ok) throw new Error(data.error || 'Failed to approve comment');

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to approve comment' };
    }
  },

  async rejectComment(commentId: string, reason?: string): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'reject', reason }
      );

      if (!response.ok) throw new Error(data.error || 'Failed to reject comment');

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to reject comment' };
    }
  },

  async reportComment(commentId: string, reason: string): Promise<CommentActionResult> {
    try {
      const { response, data } = await makeRequest(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comments/${commentId}`,
        'PATCH',
        { action: 'report', reason }
      );

      if (!response.ok) throw new Error(data.error || 'Failed to report comment');

      return { success: true, data: data.data };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to report comment' };
    }
  },

  async isCommentsEnabled(): Promise<boolean> {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'comments_enabled')
        .single();
      
      if (error) return true;
      return (data.value as { enabled: boolean }).enabled ?? true;
    } catch {
      return true;
    }
  },

  async updateCommentsEnabled(enabled: boolean): Promise<CommentActionResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('site_settings')
        .upsert(
          { 
            key: 'comments_enabled',
            value: { enabled },
            updated_at: new Date().toISOString()
          }, 
          { onConflict: 'key' }
        );
      
      if (error) throw new Error(error.message);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message || 'Failed to update settings' };
    }
  },
};