'use client';

import { memo, useState, useCallback } from 'react';
import { COMMENT_LIMITS } from './constants';
import { sanitizeHtml } from './utils';
import { Shield } from 'lucide-react';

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
  const charCount = content.length;
  const isValid = content.trim().length >= COMMENT_LIMITS.MIN_LENGTH && 
                  charCount <= COMMENT_LIMITS.MAX_LENGTH;

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isValid || isLoading) return;

    const sanitizedContent = sanitizeHtml(content.trim());
    const success = await onSubmit(parentId, sanitizedContent);

    if (success) {
      setContent('');
    }
  }, [content, parentId, isValid, isLoading, onSubmit]);

  return (
    <div className="mt-3 pl-4 border-l-2 border-blue-200 dark:border-blue-800">
      <div className="mb-2 text-xs text-gray-600 dark:text-gray-400 flex items-center gap-2">
        Membalas <span className="font-semibold">{parentName}</span>
        {isAdmin && (
          <span className="px-1.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] rounded-full font-medium flex items-center gap-0.5">
            <Shield size={8} />
            Admin
          </span>
        )}
      </div>
      
      <div className="flex gap-2">
        <div 
          className={`
            w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0
            ${isAdmin 
              ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white' 
              : 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
            }
          `}
        >
          {isAdmin ? 'ADM' : 'U'}
        </div>
        
        <div className="flex-1">
          <textarea
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-xs min-h-[80px] dark:bg-gray-700 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tulis balasan..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isLoading}
            maxLength={COMMENT_LIMITS.MAX_LENGTH}
            aria-label="Isi balasan"
          />
          
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">
              {charCount}/{COMMENT_LIMITS.MAX_LENGTH} karakter
            </span>
            
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
                disabled={isLoading}
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                disabled={isLoading || !isValid}
                className={`
                  text-xs text-white px-3 py-1 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-all
                  ${isAdmin
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-blue-600 hover:bg-blue-700'
                  }
                `}
              >
                {isLoading ? 'Mengirim...' : 'Kirim Balasan'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});