'use client';

import { memo, useState, useCallback, useEffect } from 'react';
import { COMMENT_LIMITS } from './constants';
import { sanitizeHtml } from './utils';
import { Shield, AlertTriangle, Send, Loader2, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const TOXIC_PREVIEW_WORDS = ['anjing', 'babi', 'tolol', 'idiot', 'kontol', 'bangsat', 'goblok'];

interface ReplyFormProps {
  parentId: string;
  parentName: string;
  onSubmit: (parentId: string, content: string) => Promise<boolean>;
  onCancel: () => void;
  isLoading: boolean;
  isAdmin?: boolean;
  adminName?: string;
}

export const ReplyForm = memo(function ReplyForm({
  parentId,
  parentName,
  onSubmit,
  onCancel,
  isLoading,
  isAdmin = false,
  adminName = 'Admin',
}: ReplyFormProps) {
  const [content, setContent] = useState('');
  const [detectedToxic, setDetectedToxic] = useState<string[]>([]);
  const { user, profile } = useAuth();
  
  const charCount = content.length;
  const isValid = content.trim().length >= COMMENT_LIMITS.MIN_LENGTH && 
                  charCount <= COMMENT_LIMITS.MAX_LENGTH;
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
    
    if (!isValid || isLoading) return;

    const sanitizedContent = sanitizeHtml(content.trim());
    const success = await onSubmit(parentId, sanitizedContent);

    if (success) {
      setContent('');
      setDetectedToxic([]);
    }
  }, [content, parentId, isValid, isLoading, onSubmit]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && isValid) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  }, [isValid, handleSubmit]);

  const avatarUrl = isAdmin ? null : (profile?.avatar_url || profile?.provider_avatar_url || user?.user_metadata?.avatar_url);
  const displayName = isAdmin ? adminName : (profile?.full_name || user?.user_metadata?.full_name || 'User');
  const isOAuthUser = profile?.auth_provider && profile.auth_provider !== 'email';

  return (
    <div className="mt-3 pl-4 border-l-2 border-blue-200 dark:border-blue-800 animate-in slide-in-from-top-2 duration-200">
      <div className="mb-2 text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2">
        Membalas <span className="font-semibold text-gray-900 dark:text-white">{parentName}</span>
        {isAdmin && (
          <span className="px-1.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] rounded-full font-medium flex items-center gap-0.5">
            <Shield size={8} />
            Admin
          </span>
        )}
        {!isAdmin && isOAuthUser && (
          <span className="px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-[10px] rounded-full font-medium uppercase">
            {profile?.auth_provider}
          </span>
        )}
      </div>
      
      <div className="flex gap-2">
        <div 
          className={`
            w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 overflow-hidden shadow-sm
            ${isAdmin 
              ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white ring-1 ring-green-400/50' 
              : isOAuthUser
                ? 'bg-gradient-to-br from-orange-500 to-pink-600 text-white ring-1 ring-orange-400/50'
                : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
            }
          `}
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
            <Shield size={14} />
          ) : (
            displayName ? displayName.charAt(0).toUpperCase() : 'U'
          )}
        </div>
        
        <div className="flex-1">
          <textarea
            className={`
              w-full border rounded-lg px-3 py-2 text-xs min-h-[80px] dark:bg-gray-700 dark:text-white resize-none 
              focus:outline-none focus:ring-2 transition-all duration-200
              ${hasToxicWarning
                ? 'border-yellow-500 ring-2 ring-yellow-500/50'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500'
              }
            `}
            placeholder={`Tulis balasan untuk ${parentName}... (Ctrl+Enter untuk kirim)`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            maxLength={COMMENT_LIMITS.MAX_LENGTH}
            aria-label="Isi balasan"
            autoFocus
          />

          {hasToxicWarning && (
            <div className="mt-2 p-2 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg flex items-start gap-2">
              <AlertTriangle size={12} className="text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-[11px] text-yellow-800 dark:text-yellow-200 font-medium">
                  Terdeteksi kata yang mungkin tidak pantas
                </p>
                <p className="text-[10px] text-yellow-700 dark:text-yellow-300 mt-0.5">
                  Balasan Anda akan disembunyikan otomatis jika mengandung: {detectedToxic.join(', ')}
                </p>
              </div>
            </div>
          )}
          
          <div className="flex justify-between items-center mt-2">
            <span className={`text-[11px] ${charCount > COMMENT_LIMITS.MAX_LENGTH * 0.9 ? 'text-orange-500' : 'text-gray-500'}`}>
              {charCount}/{COMMENT_LIMITS.MAX_LENGTH}
            </span>
            
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all flex items-center gap-1"
                disabled={isLoading}
              >
                <X size={12} />
                Batal
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading || !isValid}
                className={`
                  text-xs text-white px-4 py-1.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed 
                  transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center gap-1.5
                  ${hasToxicWarning
                    ? 'bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700'
                    : isAdmin
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                  }
                `}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={12} className="animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    Kirim Balasan
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});