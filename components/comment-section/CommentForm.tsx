'use client';

import { memo, useState, useCallback } from 'react';
import { COMMENT_LIMITS } from './constants';
import { sanitizeHtml } from './utils';
import type { UserInfo } from './types';

interface CommentFormProps {
  onSubmit: (content: string, userName?: string) => Promise<boolean>;
  isSubmitting: boolean;
  user: UserInfo | null;
  isAdmin: boolean;
  adminName?: string;
}

export const CommentForm = memo(function CommentForm({
  onSubmit,
  isSubmitting,
  user,
  isAdmin,
  adminName = 'Admin',
}: CommentFormProps) {
  const [content, setContent] = useState('');
  const [guestName, setGuestName] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const displayName = isAdmin ? adminName : (user?.name || '');
  const charCount = content.length;
  const isOverLimit = charCount > COMMENT_LIMITS.MAX_LENGTH;
  const isValid = content.trim().length >= COMMENT_LIMITS.MIN_LENGTH && !isOverLimit;

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValid || isSubmitting) return;

    const sanitizedContent = sanitizeHtml(content.trim());
    
    let userName: string | undefined;
    
    if (isAdmin) {
      userName = adminName;
    } else if (user) {
      userName = user.name || user.email;
    } else {
      userName = guestName.trim() || undefined;
    }
    
    const success = await onSubmit(sanitizedContent, userName);

    if (success) {
      setContent('');
      setGuestName('');
    }
  }, [content, guestName, user, isAdmin, adminName, isValid, isSubmitting, onSubmit]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && isValid) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  }, [isValid, handleSubmit]);

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <div 
        className={`
          w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-md
          ${isAdmin 
            ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white' 
            : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
          }
        `}
        aria-hidden="true"
      >
        {user?.avatar && !isAdmin ? (
          <img src={user.avatar} alt="" className="w-full h-full rounded-full object-cover" />
        ) : isAdmin ? (
          'ADM'
        ) : (
          displayName ? displayName.charAt(0).toUpperCase() : 'U'
        )}
      </div>

      <div className="flex-1">
        {!isAdmin && !user && (
          <input
            type="text"
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white transition-all"
            placeholder="Nama Anda (opsional)"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            disabled={isSubmitting}
            maxLength={COMMENT_LIMITS.MAX_NAME_LENGTH}
            aria-label="Nama Anda"
          />
        )}

        {user && !isAdmin && (
          <div className="mb-2 text-sm text-gray-600 dark:text-gray-400 italic">
            Posting sebagai{' '}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {displayName}
            </span>
          </div>
        )}

        {isAdmin && (
          <div className="mb-2 text-sm text-gray-600 dark:text-gray-400 italic flex items-center gap-2">
            Posting sebagai{' '}
            <span className="font-semibold text-green-600 dark:text-green-400">
              {adminName}
            </span>
            <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full font-medium">
              Admin
            </span>
          </div>
        )}

        <textarea
          className={`
            w-full border rounded-lg px-3 py-2 text-sm min-h-[100px]
            focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-white resize-none
            transition-all duration-200
            ${isFocused 
              ? 'border-blue-500 ring-2 ring-blue-500' 
              : 'border-gray-300 dark:border-gray-600'
            }
            ${isOverLimit ? 'border-red-500 ring-2 ring-red-500' : ''}
          `}
          placeholder="Tulis komentar Anda... (Ctrl+Enter untuk kirim)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={isSubmitting}
          maxLength={COMMENT_LIMITS.MAX_LENGTH + 100}
          aria-label="Isi komentar"
          aria-invalid={isOverLimit}
          aria-describedby="char-count"
        />

        <div className="flex justify-between items-center mt-2">
          <span 
            id="char-count"
            className={`text-xs ${
              isOverLimit 
                ? 'text-red-500 font-semibold' 
                : charCount > COMMENT_LIMITS.MAX_LENGTH * 0.9 
                  ? 'text-orange-500' 
                  : 'text-gray-500'
            }`}
          >
            {charCount}/{COMMENT_LIMITS.MAX_LENGTH} karakter
          </span>
          
          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            className={`
              text-white text-sm px-6 py-2 rounded-lg
              disabled:opacity-50 disabled:cursor-not-allowed 
              transition-all duration-200 font-medium shadow-md
              focus:outline-none focus:ring-2 focus:ring-offset-2
              dark:focus:ring-offset-gray-900
              hover:shadow-lg active:scale-95
              ${isAdmin
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:ring-green-500'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:ring-blue-500'
              }
            `}
            aria-label="Kirim komentar"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Mengirim...
              </span>
            ) : (
              'Kirim Komentar'
            )}
          </button>
        </div>
      </div>
    </form>
  );
});