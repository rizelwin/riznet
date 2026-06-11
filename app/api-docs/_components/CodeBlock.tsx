// app/api-docs/_components/CodeBlock.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Terminal, ChevronRight } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  animate?: boolean;
}

export default function CodeBlock({
  code,
  language = 'bash',
  title,
  showLineNumbers = true,
  animate = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [displayedCode, setDisplayedCode] = useState(animate ? '' : code);
  const [isTyping, setIsTyping] = useState(animate);

  // Typing animation effect
  useEffect(() => {
    if (!animate) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < code.length) {
        setDisplayedCode(code.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 10); // Typing speed

    return () => clearInterval(interval);
  }, [code, animate]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = displayedCode.split('\n');

  // Syntax highlighting (simple version)
  const highlightSyntax = (line: string) => {
    // Keywords
    line = line.replace(
      /\b(curl|fetch|POST|GET|PUT|DELETE|PATCH|const|let|var|function|return|import|from|export|async|await)\b/g,
      '<span class="text-purple-400">$1</span>'
    );

    // Strings
    line = line.replace(
      /(["'`])(.*?)\1/g,
      '<span class="text-green-400">$1$2$1</span>'
    );

    // Comments
    line = line.replace(
      /(\/\/.*$|#.*$)/g,
      '<span class="text-gray-500 italic">$1</span>'
    );

    // URLs
    line = line.replace(
      /(https?:\/\/[^\s]+)/g,
      '<span class="text-cyan-400 underline">$1</span>'
    );

    // Numbers
    line = line.replace(
      /\b(\d+)\b/g,
      '<span class="text-yellow-400">$1</span>'
    );

    // JSON keys
    line = line.replace(
      /"([^"]+)":/g,
      '<span class="text-cyan-400">"$1"</span>:'
    );

    return line;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group rounded-lg overflow-hidden border border-green-500/20 bg-black/95 backdrop-blur-xl"
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-green-500/10 to-transparent border-b border-green-500/20">
        <div className="flex items-center gap-3">
          {/* Traffic Lights */}
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors" />
            <div className="h-3 w-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors" />
          </div>

          {/* Title */}
          <div className="flex items-center gap-2 ml-2">
            <Terminal className="h-3.5 w-3.5 text-green-400" />
            <span className="text-xs font-mono text-green-400">
              {title || language.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Copy Button */}
        <motion.button
          onClick={handleCopy}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-3 py-1 rounded text-xs font-mono transition-all ${
            copied
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-green-500/5 text-green-400/60 border border-green-500/10 hover:bg-green-500/10 hover:text-green-400'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" />
              <span>COPIED</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>COPY</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Code Content */}
      <div className="relative overflow-x-auto">
        <pre className="p-4 text-sm font-mono leading-relaxed">
          <code>
            {lines.map((line, idx) => (
              <motion.div
                key={idx}
                initial={animate ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.02 }}
                className="flex hover:bg-green-500/5 transition-colors"
              >
                {/* Line Number */}
                {showLineNumbers && (
                  <span className="select-none text-green-500/30 pr-4 text-right min-w-[3rem] border-r border-green-500/10 mr-4">
                    {idx + 1}
                  </span>
                )}

                {/* Prompt Symbol */}
                {language === 'bash' && (
                  <ChevronRight className="h-4 w-4 text-green-400 mr-2 flex-shrink-0 mt-0.5" />
                )}

                {/* Code Line */}
                <span
                  className="flex-1 text-gray-300"
                  dangerouslySetInnerHTML={{ __html: highlightSyntax(line) }}
                />
              </motion.div>
            ))}

            {/* Typing Cursor */}
            {isTyping && (
              <motion.span
                className="inline-block w-2 h-4 bg-green-400 ml-1"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            )}
          </code>
        </pre>
      </div>

      {/* Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              rgba(0, 255, 0, 0.1),
              rgba(0, 255, 0, 0.1) 1px,
              transparent 1px,
              transparent 2px
            )`,
          }}
        />
      </div>

      {/* Glow Effect on Hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.05), transparent 70%)',
        }}
      />
    </motion.div>
  );
}