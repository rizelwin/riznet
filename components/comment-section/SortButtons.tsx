'use client';

import { memo } from 'react';
import { SORT_OPTIONS } from './constants';

type SortType = 'newest' | 'oldest' | 'most_liked';

interface SortButtonsProps {
  currentSort: SortType;
  onSortChange: (sort: SortType) => void;
}

export const SortButtons = memo(function SortButtons({
  currentSort,
  onSortChange,
}: SortButtonsProps) {
  return (
    <div className="flex items-center gap-2 mb-4 flex-wrap">
      <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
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
                px-3 py-1.5 text-xs font-medium rounded-md transition-all
                focus:outline-none focus:ring-2 focus:ring-blue-500
                ${
                  isActive
                    ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
              aria-pressed={isActive}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
});