'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, X, TrendingUp, Clock } from 'lucide-react';

interface SearchWithSuggestionsProps {
  trendingTags: string[];
}

export function SearchWithSuggestions({ trendingTags }: SearchWithSuggestionsProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    setIsOpen(value.length > 0);
    
    if (value.length > 2) {
      // Simulate suggestions (replace with actual API call)
      const filtered = trendingTags.filter(tag =>
        tag.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [trendingTags]);

  const selectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setIsOpen(false);
    router.push(`/artikel?search=${encodeURIComponent(suggestion)}`);
  };

  return (
    <div className="relative max-w-2xl">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search articles, tutorials, news..."
          className="w-full pl-12 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setIsOpen(false); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl z-50 overflow-hidden">
          {suggestions.map((suggestion, i) => (
            <button
              key={i}
              onClick={() => selectSuggestion(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-3 transition-colors"
            >
              <Search className="w-4 h-4 text-slate-400" />
              <span className="text-slate-900 dark:text-white">{suggestion}</span>
            </button>
          ))}
        </div>
      )}

      {/* Trending Tags */}
      {!query && (
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-red-500" />
            Trending:
          </span>
          {trendingTags.slice(0, 6).map((tag) => (
            <Link
              key={tag}
              href={`/artikel?tag=${tag}`}
              className="text-sm px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}