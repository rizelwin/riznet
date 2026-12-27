'use client';

import { memo, useState, useCallback, useEffect } from 'react';
import { COMMENT_LIMITS } from './constants';
import { sanitizeHtml } from './utils';
import type { UserInfo } from './types';
import { AlertTriangle, Shield, Send, Loader2 } from 'lucide-react';

interface CommentFormProps {
  onSubmit: (content: string, userName?: string) => Promise<boolean>;
  isSubmitting: boolean;
  user: UserInfo | null;
  isAdmin: boolean;
  adminName?: string;
}

const TOXIC_PREVIEW_WORDS = ['anjing', 'babi', 'tolol', 'idiot', 'kontol', 'bangsat', 'goblok'];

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
  const [detectedToxic, setDetectedToxic] = useState<string[]>([]);

  const displayName = isAdmin ? adminName : (user?.name || '');
  const charCount = content.length;
  const isOverLimit = charCount > COMMENT_LIMITS.MAX_LENGTH;
  const isValid = content.trim().length >= COMMENT_LIMITS.MIN_LENGTH && !isOverLimit;
  const hasToxicWarning = detectedToxic.length > 0;

  useEffect(() => {
    const lowerContent = content.toLowerCase();
    const found = TOXIC_PREVIEW_WORDS.filter(word => 
      new RegExp(`\\b${word}\\b`, 'i').test(lowerContent)
    );
    setDetectedToxic(found);
  }, [content]);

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
      setDetectedToxic([]);
    }
  }, [content, guestName, user, isAdmin, adminName, isValid, isSubmitting, onSubmit]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && isValid) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  }, [isValid, handleSubmit]);

  const avatarUrl = user?.avatar || user?.provider_avatar_url;
  const isOAuthUser = user?.auth_provider && user.auth_provider !== 'email';

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <div 
        className={`
          w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-md overflow-hidden
          ${isAdmin 
            ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white ring-2 ring-green-400/50' 
            : isOAuthUser
              ? 'bg-gradient-to-br from-orange-500 to-pink-600 text-white ring-2 ring-orange-400/50'
              : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
          }
        `}
        aria-hidden="true"
      >
        {avatarUrl && !isAdmin ? (
          <img 
            src={avatarUrl} 
            alt="" 
            className="w-full h-full rounded-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : isAdmin ? (
          <Shield size={16} />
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
          <div className="mb-2 text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
            <span>Posting sebagai</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {displayName}
            </span>
            {isOAuthUser && (
              <span className="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-[10px] rounded-full font-medium uppercase">
                {user.auth_provider}
              </span>
            )}
          </div>
        )}

        {isAdmin && (
          <div className="mb-2 text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
            <span>Posting sebagai</span>
            <span className="font-semibold text-green-600 dark:text-green-400">
              {adminName}
            </span>
            <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] rounded-full font-medium flex items-center gap-1">
              <Shield size={10} />
              Admin
            </span>
          </div>
        )}

        <textarea
          className={`
            w-full border rounded-lg px-3 py-2 text-sm min-h-[100px]
            focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-white resize-none
            transition-all duration-200
            ${hasToxicWarning
              ? 'border-yellow-500 ring-2 ring-yellow-500/50'
              : isFocused 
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

        {hasToxicWarning && (
          <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start gap-2">
            <AlertTriangle size={14} className="text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-xs text-yellow-800 dark:text-yellow-200 font-medium">
                Terdeteksi kata yang mungkin tidak pantas
              </p>
              <p className="text-[11px] text-yellow-700 dark:text-yellow-300 mt-0.5">
                Komentar Anda akan disembunyikan otomatis jika mengandung: {detectedToxic.join(', ')}
              </p>
            </div>
          </div>
        )}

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
              hover:shadow-lg active:scale-95 flex items-center gap-2
              ${hasToxicWarning
                ? 'bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 focus:ring-yellow-500'
                : isAdmin
                  ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:ring-green-500'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:ring-blue-500'
              }
            `}
            aria-label="Kirim komentar"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Mengirim...
              </>
            ) : (
              <>
                <Send size={14} />
                Kirim Komentar
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
});