// app/components/comment-section/CommentSection.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Comment } from '@/types/comment';
import CommentList from './CommentList';
import SubscribeSection from '@/components/SubscribeSection';
import { hashIP } from '@/lib/utils/ip-hash';

// 👇 Tambahkan slug ke props
interface CommentSectionProps {
  slug: string; // ✅ wajib ada
  initialComments?: Comment[];
}

export default function CommentSection({ slug, initialComments = [] }: CommentSectionProps) {
  // Gunakan slug sebagai identifier utama, bukan pathname
  const pagePath = `/${slug}`; // sesuaikan format path jika perlu

  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loadingUser, setLoadingUser] = useState<boolean>(true);

  const supabase = createClient();

  useEffect(() => {
    const fetchUserAndRole = async () => {
      const { data: session } = await supabase.auth.getSession();

      if (session?.session?.user) {
        const authUser = session.session.user;

        if (authUser && authUser.id && authUser.email) {
          setUser({ id: authUser.id, email: authUser.email });

          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', authUser.id)
            .single();

          if (profile?.role === 'admin') {
            setIsAdmin(true);
            setName('Rizelwinhaner');
          }
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }

      setLoadingUser(false);
    };

    fetchUserAndRole();
  }, [supabase]);

  const generateTempId = () => {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return 'temp-' + Date.now() + '-' + Math.random().toString(36).substring(2, 10);
  };

  const fetchComments = useCallback(async () => {
    if (!pagePath) return;
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'get_comments',
          payload: { page_path: pagePath },
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setComments(data.data || []);
      } else {
        console.error('Failed to fetch comments:', data);
      }
    } catch (err) {
      console.error('Failed to fetch comments:', err);
    }
  }, [pagePath]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');

    const finalName = isAdmin ? 'Rizelwinhaner' : (name || '').trim();
    if (!finalName || !comment.trim()) {
      setMessage('Name and comment are required.');
      return;
    }

    let ipHash = 'anonymous-ip-hash';
    try {
      ipHash = hashIP('127.0.0.1');
    } catch (err) {
      console.warn('Could not hash IP, using fallback');
    }

    setIsSubmitting(true);

    const optimistic: Comment = {
      id: generateTempId(),
      page_path: pagePath,
      article_id: null,
      name: finalName,
      comment: comment.trim(),
      created_at: new Date().toISOString(),
      likes: 0,
      rating: null,
      user_email: user?.email ?? null,
      parent_id: null,
      media_url: null,
      is_approved: true,
      is_admin: isAdmin,
    };

    setComments((prev) => [optimistic, ...prev]);

    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_comment',
          payload: {
            page_path: pagePath,
            name: finalName,
            comment: comment.trim(),
            ip_hash: ipHash,
          },
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData?.error || 'Failed to submit comment');
      }

      setComment('');
      setMessage('');
      await fetchComments();
    } catch (err: any) {
      console.error('Submit comment error:', err);
      setMessage(err.message || 'Something went wrong');
      setComments((prev) => prev.filter((c) => c.id !== optimistic.id));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loadingUser) {
    return <div className="mt-10">Loading...</div>;
  }

  return (
    <section className="mt-10">
      <div className="mt-6 flex justify-between items-center">
        <h3 className="text-lg font-medium">Top comments ({comments.length})</h3>
        <SubscribeSection />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
        <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">
          {isAdmin ? 'ADM' : 'DEV'}
        </div>

        <div className="flex-1">
          {!isAdmin ? (
            <input
              className="w-full border rounded-md px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
            />
          ) : (
            <div className="mb-2 text-sm text-gray-600 italic">
              Posting as <span className="font-semibold text-green-600">Rizelwinhaner (Admin)</span>
            </div>
          )}

          <textarea
            className="w-full border rounded-md px-3 py-2 text-sm min-h-[80px] focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="Add to the discussion"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={isSubmitting}
          />
          <div className="flex justify-end mt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white text-sm px-4 py-1.5 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Posting…' : 'Post'}
            </button>
          </div>
        </div>
      </form>

      {message && <p className="text-sm text-red-500 mb-4">{message}</p>}

      <CommentList comments={comments} onCommentAdded={fetchComments} />

      <footer className="mt-8 text-xs text-gray-500 text-center">
        Some comments may only be visible to logged-in visitors.{' '}
        <a href="/login" className="text-blue-600 hover:underline">
          Sign in
        </a>
      </footer>
    </section>
  );
}