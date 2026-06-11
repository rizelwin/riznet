'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Terminal,
  Book,
  Lock,
  Zap,
  Code2,
  Shield,
  Database,
  Cpu,
  ChevronRight,
  Activity,
  FileCode,
  Globe,
  Key,
  Scale,
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  category: string;
}

const navItems: NavItem[] = [
  { id: 'overview', label: 'System Overview', icon: Terminal, category: 'INIT' },
  { id: 'authentication', label: 'Auth Protocol', icon: Key, category: 'INIT' },
  { id: 'security', label: 'Security Model', icon: Shield, category: 'INIT' },
  { id: 'rate-limiting', label: 'Rate Limits', icon: Activity, category: 'INIT' },
  { id: 'articles', label: '/api/articles', icon: FileCode, category: 'CORE' },
  { id: 'reviews', label: '/api/reviews', icon: Book, category: 'CORE' },
  { id: 'services', label: '/api/services', icon: Cpu, category: 'CORE' },
  { id: 'subscribers', label: '/api/subscribers', icon: Globe, category: 'CORE' },
  { id: 'ai-chat', label: '/api/ai-chat', icon: Zap, category: 'ADV' },
  { id: 'webhooks', label: 'Webhooks', icon: Database, category: 'ADV' },
  { id: 'errors', label: 'Error Codes', icon: Shield, category: 'ADV' },
  { id: 'sdks', label: 'SDKs & Tools', icon: Code2, category: 'RES' },
  { id: 'changelog', label: 'Changelog', icon: Activity, category: 'RES' },
  { id: 'support', label: 'Support', icon: Lock, category: 'RES' },
];

export default function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [mounted, setMounted] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = [
    { id: 'INIT', label: '[ INITIALIZATION ]', color: 'text-green-400' },
    { id: 'CORE', label: '[ CORE MODULES ]', color: 'text-cyan-400' },
    { id: 'ADV', label: '[ ADVANCED OPS ]', color: 'text-purple-400' },
    { id: 'RES', label: '[ RESOURCES ]', color: 'text-yellow-400' },
  ];

  if (!mounted) return null;

  return (
    <aside className="hidden lg:block w-72 border-r border-green-500/20 bg-black/95 backdrop-blur-xl sticky top-0 h-screen overflow-y-auto scrollbar-thin scrollbar-thumb-green-500/20">
      <div className="p-6 border-b border-green-500/20 bg-gradient-to-b from-green-500/5 to-transparent">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-3"
        >
          <div className="relative">
            <Terminal className="h-6 w-6 text-green-400" />
            <motion.div
              className="absolute inset-0 bg-green-400/20 rounded-full blur-xl"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div>
            <h2 className="text-sm font-bold text-green-400 font-mono tracking-wider">
              RIZNET_API_DOCS
            </h2>
            <p className="text-xs text-green-500/60 font-mono">v2.0.0 // SECURE</p>
          </div>
        </motion.div>

        <div className="flex items-center gap-2 mt-4 px-3 py-2 rounded bg-green-500/5 border border-green-500/20">
          <motion.div
            className="h-2 w-2 rounded-full bg-green-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs text-green-400 font-mono">SYSTEM ONLINE</span>
        </div>
      </div>

      <nav className="p-4 space-y-6">
        {categories.map((category) => {
          const categoryItems = navItems.filter(item => item.category === category.id);
          
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-3 px-2">
                <span className={`text-xs font-bold font-mono ${category.color} tracking-wider`}>
                  {category.label}
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-green-500/20 to-transparent" />
              </div>

              <div className="space-y-1">
                {categoryItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  const isHovered = hoveredItem === item.id;

                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => onSectionChange(item.id)}
                      onMouseEnter={() => setHoveredItem(item.id)}
                      onMouseLeave={() => setHoveredItem(null)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`w-full group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 ${
                        isActive
                          ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                          : 'hover:bg-green-500/5 border border-transparent text-gray-400 hover:text-green-400'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-green-400 rounded-r"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}

                      <div className={`relative ${isActive ? 'text-green-400' : 'text-gray-500 group-hover:text-green-400'}`}>
                        <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                        {isActive && (
                          <motion.div
                            className="absolute inset-0 bg-green-400/20 rounded-full blur-sm"
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>

                      <span className="text-sm font-mono flex-1 truncate">
                        {item.label}
                      </span>

                      <AnimatePresence>
                        {(isHovered || isActive) && (
                          <motion.div
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -5 }}
                          >
                            <ChevronRight className="h-3 w-3 text-green-400" />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {isHovered && !isActive && (
                        <motion.div
                          className="absolute inset-0 bg-green-500/5 rounded-lg"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-green-500/20 mt-6">
        <div className="px-3 py-2 rounded bg-black/50 border border-green-500/10 space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-green-500/60">
            <Shield className="h-3 w-3"/>
            <span>ENCRYPTED SESSION</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-green-500/40">
            <Lock className="h-3 w-3"/>
            <span>AES-256-GCM</span>
          </div>
          <div className="pt-1 border-t border-green-500/10">
            <Link 
              href="/copyright" 
              className="flex items-center gap-2 text-xs font-mono text-green-500/60 hover:text-green-400 transition-colors group"
            >
              <Scale className="h-3 w-3 group-hover:scale-110 transition-transform"/>
              <span>© 2021–2026 CV RIZELWINHANER TEKNOLOGI</span>
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}