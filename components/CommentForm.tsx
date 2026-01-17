'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { createClient } from '@/lib/supabase/client';

interface CommentFormProps {
  name: string;
  onNameChange: (name: string) => void;
  comment: string;
  onCommentChange: (comment: string) => void;
  rating: number | null;
  onRatingChange: (rating: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
  message?: string;
}

export default function CommentForm({
  name,
  onNameChange,
  comment,
  onCommentChange,
  rating,
  onRatingChange,
  onSubmit,
  isSubmitting,
  message,
}: CommentFormProps) {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const supabase = createClient();

  // Cek apakah user saat ini adalah admin
  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single();
        setIsAdmin(profile?.role === 'admin');
        if (profile?.role === 'admin') {
          onNameChange('Rizelwinhaner'); // Set nama admin otomatis
        }
      } else {
        setIsAdmin(false);
      }
    };

    checkAdmin();
  }, [supabase, onNameChange]);

  if (isAdmin === null) {
    return (
      <div className="border border-border/50 rounded-xl p-4 bg-background/70 backdrop-blur-sm">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
          <div className="space-y-3 flex-1">
            <div className="h-4 bg-muted rounded w-1/3 animate-pulse" />
            <div className="h-10 bg-muted rounded animate-pulse" />
            <div className="h-9 bg-primary/20 rounded animate-pulse w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-border/50 rounded-xl p-4 bg-background/70 backdrop-blur-sm">
      <div className="flex items-start gap-3">
        <img
          src="https://riznet-official.vercel.app/assets/logo.png"
          alt="Riz.Net"
          className="w-8 h-8 rounded-full object-cover"
        />

        <form onSubmit={onSubmit} className="flex-1 space-y-3">
          {isAdmin ? (
            <div className="text-sm text-muted-foreground italic">
              Posting as <span className="font-semibold text-green-600">Rizelwinhaner (Admin)</span>
            </div>
          ) : (
            <Input
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Your Name"
              required
              maxLength={50}
              className="bg-background border-border/50 text-foreground placeholder:text-muted-foreground text-sm"
            />
          )}

          {!isAdmin && (
            <div>
              <label className="block mb-2 text-xs font-medium text-foreground">
                Rating (optional)
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => onRatingChange(star)}
                    className={`text-lg transition-transform hover:scale-110 ${
                      star <= (rating ?? 0)
                        ? 'text-yellow-500'
                        : 'text-muted-foreground'
                    }`}
                    aria-label={`Rate ${star} out of 5 stars`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          )}

          <Textarea
            value={comment}
            onChange={(e) => onCommentChange(e.target.value)}
            placeholder={
              isAdmin
                ? "Add an official response or update..."
                : "Write your comment... (e.g., 'My laptop overheats during gaming')"
            }
            required
            minLength={10}
            maxLength={500}
            rows={3}
            className="bg-background border-border/50 text-foreground placeholder:text-muted-foreground text-sm"
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-9 text-sm bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isSubmitting ? 'Posting...' : 'Post Comment'}
          </Button>

          {message && (
            <p
              className={`text-xs mt-1 ${
                message.toLowerCase().includes('success') ||
                message.toLowerCase().includes('awaiting')
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}