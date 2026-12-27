import { createClient } from '@/lib/supabase/client';

const supabase = createClient();

export interface Discussion {
  id: string;
  title: string;
  content: string;
  author_id: string;
  category_id: string | null;
  tags: string[];
  views_count: number;
  likes_count: number;
  replies_count: number;
  is_pinned: boolean;
  is_locked: boolean;
  is_featured: boolean;
  last_reply_at: string | null;
  last_reply_by: string | null;
  created_at: string;
  updated_at: string;
  author?: {
    id: string;
    full_name: string;
    avatar_url: string | null;
    role: string;
  };
  category?: {
    id: string;
    name: string;
    slug: string;
    icon: string;
    color: string;
  };
  replies?: Reply[];
}

export interface Reply {
  id: string;
  discussion_id: string;
  author_id: string;
  content: string;
  parent_id: string | null;
  likes_count: number;
  is_accepted: boolean;
  created_at: string;
  updated_at: string;
  author?: {
    id: string;
    full_name: string;
    avatar_url: string | null;
    role: string;
  };
}

export interface ChatMessage {
  id: string;
  user_id: string;
  message: string;
  reply_to: string | null;
  reactions: Record<string, string[]>;
  is_edited: boolean;
  is_deleted: boolean;
  created_at: string;
  user?: {
    id: string;
    full_name: string;
    avatar_url: string | null;
    role: string;
  };
}

export interface CommunityStats {
  total_discussions: number;
  total_replies: number;
  total_members: number;
}

export async function fetchDiscussions(params: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
  sort?: string;
}) {
  const searchParams = new URLSearchParams();
  searchParams.set('action', 'list');
  if (params.category) searchParams.set('category', params.category);
  if (params.search) searchParams.set('search', params.search);
  if (params.page) searchParams.set('page', params.page.toString());
  if (params.limit) searchParams.set('limit', params.limit.toString());
  if (params.sort) searchParams.set('sort', params.sort);

  const { data, error } = await supabase.functions.invoke('community-discussions', {
    body: {},
  });

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-discussions?${searchParams}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch discussions');
  }

  return response.json();
}

export async function fetchDiscussion(id: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-discussions?action=get&id=${id}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch discussion');
  }

  return response.json();
}

export async function createDiscussion(data: {
  title: string;
  content: string;
  category_slug: string;
  tags: string[];
}) {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-discussions?action=create`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to create discussion');
  }

  return response.json();
}

export async function toggleDiscussionLike(discussionId: string) {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-discussions?action=like`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ discussion_id: discussionId }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to toggle like');
  }

  return response.json();
}

export async function fetchCommunityStats() {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-discussions?action=stats`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch stats');
  }

  return response.json();
}

export async function fetchChatMessages(limit = 100, before?: string) {
  const params = new URLSearchParams();
  params.set('action', 'messages');
  params.set('limit', limit.toString());
  if (before) params.set('before', before);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-chat?${params}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch messages');
  }

  return response.json();
}

export async function sendChatMessage(message: string, replyTo?: string) {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-chat?action=send`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ message, reply_to: replyTo }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to send message');
  }

  return response.json();
}

export async function toggleChatReaction(messageId: string, emoji: string) {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/community-chat?action=react`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ message_id: messageId, emoji }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to toggle reaction');
  }

  return response.json();
}

export async function fetchCategories() {
  const { data, error } = await supabase
    .from('community_categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function fetchTopContributors(limit = 5) {
  const { data, error } = await supabase
    .from('community_members')
    .select(`
      *,
      profile:profiles!user_id(id, full_name, avatar_url, role)
    `)
    .order('total_posts', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}