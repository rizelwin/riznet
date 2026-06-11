// app/api-docs/_components/SearchBar.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Terminal, ChevronRight, Zap } from 'lucide-react';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  method?: string;
  path?: string;
}

interface SearchBarProps {
  results: SearchResult[];
  onSelect: (result: SearchResult) => void;
}

export default function SearchBar({ results, onSelect }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredResults = query.trim()
    ? results.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.description.toLowerCase().includes(query.toLowerCase()) ||
          r.path?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, filteredResults.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredResults[selectedIndex]) {
            onSelect(filteredResults[selectedIndex]);
            setIsOpen(false);
            setQuery('');
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setQuery('');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredResults, onSelect]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const methodColors: Record<string, string> = {
    GET: 'text-green-400 bg-green-500/10 border-green-500/30',
    POST: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    PUT: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
    DELETE: 'text-red-400 bg-red-500/10 border-red-500/30',
    PATCH: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
  };

  return (
    <div className="relative w-full max-w-2xl">
      {/* Search Input */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div className="relative group">
          {/* Glow Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-cyan-500 rounded-lg blur opacity-0 group-focus-within:opacity-20 transition-opacity duration-500" />

          {/* Input Container */}
          <div className="relative flex items-center bg-black/95 backdrop-blur-xl rounded-lg border border-green-500/20 focus-within:border-green-500/50 transition-colors">
            {/* Search Icon */}
            <div className="pl-4">
              <Search className="h-5 w-5 text-green-400" />
            </div>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              placeholder="$ search_api --query 'endpoint_name'"
              className="flex-1 bg-transparent px-4 py-3 text-sm font-mono text-green-400 placeholder:text-green-500/30 focus:outline-none"
            />

            {query && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="pr-4 text-green-400/60 hover:text-green-400 transition-colors"
              >
                <X className="h-4 w-4" />
              </motion.button>
            )}

            {!query && (
              <div className="pr-4 flex items-center gap-1 text-xs font-mono text-green-500/40">
                <kbd className="px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20">⌘</kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20">K</kbd>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && query && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-black/95 backdrop-blur-xl rounded-lg border border-green-500/20 overflow-hidden z-50 shadow-2xl shadow-green-500/10"
          >
            <div className="px-4 py-2 border-b border-green-500/10 bg-green-500/5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-green-400">
                  {filteredResults.length} RESULT{filteredResults.length !== 1 ? 'S' : ''} FOUND
                </span>
                <div className="flex items-center gap-2 text-xs font-mono text-green-500/40">
                  <kbd className="px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20">↑↓</kbd>
                  <span>navigate</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-green-500/10 border border-green-500/20">↵</kbd>
                  <span>select</span>
                </div>
              </div>
            </div>

            <div className="max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-green-500/20">
              {filteredResults.length > 0 ? (
                <div className="p-2">
                  {filteredResults.map((result, idx) => (
                    <motion.button
                      key={result.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      onClick={() => {
                        onSelect(result);
                        setIsOpen(false);
                        setQuery('');
                      }}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedIndex === idx
                          ? 'bg-green-500/10 border border-green-500/30'
                          : 'hover:bg-green-500/5 border border-transparent'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          {result.method ? (
                            <span className={`px-2 py-0.5 text-xs font-bold font-mono rounded border ${methodColors[result.method]}`}>
                              {result.method}
                            </span>
                          ) : (
                            <Terminal className="h-4 w-4 text-green-400" />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-white truncate">
                              {result.title}
                            </h4>
                            {result.path && (
                              <code className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                                {result.path}
                              </code>
                            )}
                          </div>
                          <p className="text-xs text-gray-400 line-clamp-1">
                            {result.description}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-mono text-green-500/60">
                              [{result.category}]
                            </span>
                          </div>
                        </div>

                        {/* Arrow */}
                        {selectedIndex === idx && (
                          <motion.div
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                          >
                            <ChevronRight className="h-4 w-4 text-green-400" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 mb-3">
                    <X className="h-6 w-6 text-red-400" />
                  </div>
                  <p className="text-sm font-mono text-red-400 mb-1">NO RESULTS FOUND</p>
                  <p className="text-xs text-gray-500">
                    Try different keywords or check spelling
                  </p>
                </div>
              )}
            </div>

            <div className="px-4 py-2 border-t border-green-500/10 bg-green-500/5">
              <div className="flex items-center justify-between text-xs font-mono text-green-500/40">
                <div className="flex items-center gap-2">
                  <Zap className="h-3 w-3" />
                  <span>POWERED BY RIZNET SEARCH ENGINE</span>
                </div>
                <span>ESC to close</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && query && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
}