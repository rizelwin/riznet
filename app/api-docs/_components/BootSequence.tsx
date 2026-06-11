// app/api-docs/_components/BootSequence.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Terminal, CheckCircle2 } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

const bootLines = [
  { text: 'BIOS POST Check... OK', delay: 0, type: 'info' },
  { text: 'Initializing RIZ.NET API DOCS v2.0.0', delay: 200, type: 'success' },
  { text: 'Loading kernel modules...', delay: 400, type: 'info' },
  { text: '  ✓ crypto.ko (AES-256-GCM)', delay: 600, type: 'success' },
  { text: '  ✓ auth.ko (OAuth 2.0 + PKCE)', delay: 800, type: 'success' },
  { text: '  ✓ rate_limit.ko (Token Bucket)', delay: 1000, type: 'success' },
  { text: '  ✓ rls_policy.ko (Row Level Security)', delay: 1200, type: 'success' },
  { text: 'Mounting filesystem /api...', delay: 1400, type: 'info' },
  { text: 'Starting Supabase client...', delay: 1600, type: 'info' },
  { text: '  → Connected to PostgreSQL 15+', delay: 1800, type: 'success' },
  { text: '  → RLS policies loaded: 47', delay: 2000, type: 'success' },
  { text: 'Verifying SSL certificates...', delay: 2200, type: 'info' },
  { text: '  ✓ Certificate: Valid (DigiCert)', delay: 2400, type: 'success' },
  { text: '  ✓ Protocol: TLS 1.3', delay: 2500, type: 'success' },
  { text: 'Loading API endpoints...', delay: 2700, type: 'info' },
  { text: '  → /api/articles [GET]', delay: 2900, type: 'endpoint' },
  { text: '  → /api/interactions [POST]', delay: 3000, type: 'endpoint' },
  { text: '  → /api/services [GET]', delay: 3100, type: 'endpoint' },
  { text: '  → /api/subscribers [POST]', delay: 3200, type: 'endpoint' },
  { text: '  → /api/support/ai-chat [POST]', delay: 3300, type: 'endpoint' },
  { text: 'Initializing security protocols...', delay: 3500, type: 'info' },
  { text: '  ✓ GDPR Compliance: ACTIVE', delay: 3700, type: 'success' },
  { text: '  ✓ UU PDP Compliance: ACTIVE', delay: 3800, type: 'success' },
  { text: '  ✓ Rate Limiting: ENABLED', delay: 3900, type: 'success' },
  { text: '  ✓ IP Hashing: SHA-256', delay: 4000, type: 'success' },
  { text: 'System ready. Welcome, authorized user.', delay: 4200, type: 'final' },
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    bootLines.forEach((line, idx) => {
      const timer = setTimeout(() => {
        setVisibleLines(idx + 1);
      }, line.delay);
      timers.push(timer);
    });

    // Complete animation
    const completeTimer = setTimeout(() => {
      setIsComplete(true);
      setTimeout(onComplete, 800);
    }, 4500);
    timers.push(completeTimer);

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const getLineColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-green-400';
      case 'info':
        return 'text-cyan-400';
      case 'endpoint':
        return 'text-purple-400';
      case 'final':
        return 'text-yellow-400 font-bold';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          {/* Background Grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />

          {/* Terminal Window */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-3xl mx-4 rounded-lg border border-green-500/30 bg-black/95 backdrop-blur-xl shadow-2xl shadow-green-500/20 overflow-hidden"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-green-500/10 to-transparent border-b border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-2 ml-2">
                  <Terminal className="h-4 w-4 text-green-400" />
                  <span className="text-sm font-mono text-green-400">
                    riznet@api-docs:~$
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-green-500/60">
                <Shield className="h-3 w-3" />
                <span>SECURE SESSION</span>
              </div>
            </div>

            {/* Terminal Content */}
            <div className="p-6 font-mono text-sm leading-relaxed min-h-[500px]">
              {/* ASCII Art Logo */}
              <motion.pre
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-green-400 text-xs mb-6 leading-tight"
              >
{`
 ██████╗ ██╗███████╗███╗   ██╗███████╗████████╗
 ██╔══██╗██║██╔════╝████╗  ██║██╔════╝╚══██╔══╝
 ██████╔╝██║█████╗  ██╔██╗ ██║███████╗   ██║   
 ██╔══██╗██║██╔══╝  ██║╚██╗██║╚════██║   ██║   
 ██║  ██║██║███████╗██║ ╚████║███████║   ██║   
 ╚═╝  ╚═╝╚═╝╚══════╝╚═╝  ╚═══╝╚══════╝   ╚═╝   
          API DOCUMENTATION SYSTEM v2.0.0
`}
              </motion.pre>

              {/* Boot Lines */}
              <div className="space-y-1">
                {bootLines.slice(0, visibleLines).map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-green-500/40 select-none">
                      [{String(idx).padStart(2, '0')}]
                    </span>
                    {line.type === 'success' && (
                      <CheckCircle2 className="h-4 w-4 text-green-400 flex-shrink-0 mt-0.5" />
                    )}
                    {line.type === 'info' && (
                      <span className="text-cyan-400 flex-shrink-0 mt-0.5">→</span>
                    )}
                    {line.type === 'endpoint' && (
                      <Lock className="h-4 w-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={getLineColor(line.type)}>
                      {line.text}
                    </span>
                  </motion.div>
                ))}

                {/* Blinking Cursor */}
                {visibleLines < bootLines.length && (
                  <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-green-400 ml-1"
                  />
                )}
              </div>

              {/* Progress Bar */}
              <div className="mt-6 pt-4 border-t border-green-500/10">
                <div className="flex items-center justify-between text-xs font-mono text-green-500/60 mb-2">
                  <span>BOOT PROGRESS</span>
                  <span>{Math.round((visibleLines / bootLines.length) * 100)}%</span>
                </div>
                <div className="h-1 bg-green-500/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-500 to-cyan-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(visibleLines / bootLines.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>

            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
              <div
                className="absolute inset-0"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}