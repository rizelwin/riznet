'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { hashIP } from '@/lib/utils/ip-hash';

interface ReplyFormProps {
  articleId: string;
  parentId: string;
  parentName: string;
  onSubmitted: () => void;
}

export default function ReplyForm({
  articleId,
  parentId,
  parentName,
  onSubmitted,
}: ReplyFormProps) {
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const supabase = createClient();

  // Cek apakah user adalah admin
  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        const isAdminUser = profile?.role === 'admin';
        setIsAdmin(isAdminUser);
        if (isAdminUser) {
          setName('Rizelwinhaner');
        }
      } else {
        setIsAdmin(false);
      }
    };
    checkAdmin();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const finalName = isAdmin ? 'Rizelwinhaner' : name.trim();
    if (!finalName) {
      setError('Name is required.');
      return;
    }
    if (comment.trim().length < 3) {
      setError('Reply must be at least 3 characters.');
      return;
    }

    let ipHash = 'anonymous-ip-hash';
    try {
      // Di production, ganti dengan IP asli via middleware
      ipHash = hashIP('127.0.0.1');
    } catch (err) {
      console.warn('Could not hash IP, using fallback');
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'reply_comment',
          payload: {
            parent_id: parentId,
            page_path: articleId.startsWith('/') ? articleId : `/${articleId}`,
            name: finalName,
            comment: comment.trim(),
            ip_hash: ipHash,
          },
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.error || 'Failed to send reply');
        return;
      }

      setComment('');
      onSubmitted();
    } catch (err) {
      setError('Network error. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isAdmin === null) {
    return (
      <div className="mt-3 ml-4 p-3 border rounded-lg bg-background/60 animate-pulse">
        <div className="h-4 bg-muted rounded w-1/3 mb-2" />
        <div className="space-y-2">
          <div className="h-6 bg-muted rounded" />
          <div className="h-10 bg-muted rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 ml-4 p-3 border rounded-lg bg-background/60 animate-fade-in">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs text-muted-foreground">
          Replying to {parentName}
        </span>
        <button onClick={onSubmitted} className="text-muted-foreground hover:text-foreground">
          <X size={14} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        {!isAdmin && (
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3 py-1.5 text-sm border rounded-md bg-background border-border/50 focus:outline-none focus:ring-1 focus:ring-primary"
            required
          />
        )}

        {isAdmin && (
          <div className="text-xs text-muted-foreground italic">
            Posting as <span className="font-semibold text-green-600">Rizelwinhaner (Admin)</span>
          </div>
        )}

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={isAdmin ? "Add an official reply..." : "Write a reply..."}
          rows={2}
          className="w-full px-3 py-1.5 text-sm border rounded-md bg-background border-border/50 focus:outline-none focus:ring-1 focus:ring-primary"
          required
        />

        {error && <p className="text-xs text-red-500">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-3 py-1.5 text-xs bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            {isSubmitting ? 'Sending…' : 'Send'}
          </button>

          <button
            type="button"
            onClick={onSubmitted}
            className="px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}