'use client';

import { memo } from 'react';
import { ArrowDownUp, Clock, ThumbsUp } from 'lucide-react';
import { SORT_OPTIONS } from './constants';

type SortType = 'newest' | 'oldest' | 'most_liked';

interface SortButtonsProps {
  currentSort: SortType;
  onSortChange: (sort: SortType) => void;
}

const sortIcons: Record<SortType, React.ReactNode> = {
  newest: <Clock size={12} />,
  oldest: <Clock size={12} className="rotate-180" />,
  most_liked: <ThumbsUp size={12} />,
};

export const SortButtons = memo(function SortButtons({
  currentSort,
  onSortChange,
}: SortButtonsProps) {
  return (
    <div className="flex items-center gap-2 mb-4 flex-wrap">
      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium flex items-center gap-1">
        <ArrowDownUp size={12} />
        Urutkan:
      </span>
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
        {SORT_OPTIONS.map((option) => {
          const isActive = currentSort === option.value;
          return (
            <button
              key={option.value}
              onClick={() => onSortChange(option.value as SortType)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-blue-500/50
                ${
                  isActive
                    ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50'
                }
              `}
              aria-pressed={isActive}
            >
              {sortIcons[option.value as SortType]}
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
});