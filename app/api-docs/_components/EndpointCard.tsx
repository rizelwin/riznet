// app/api-docs/_components/EndpointCard.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Globe,
  Shield,
  ChevronDown,
  ChevronRight,
  Terminal,
  Zap,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import CodeBlock from './CodeBlock';

interface Parameter {
  name: string;
  type: string;
  required: boolean;
  description: string;
  example?: string;
}

interface EndpointCardProps {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  title: string;
  description: string;
  auth?: 'none' | 'optional' | 'required';
  parameters?: Parameter[];
  requestBody?: string;
  responseBody?: string;
  exampleRequest?: string;
  rateLimit?: string;
}

const methodConfig = {
  GET: {
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    textColor: 'text-green-400',
    icon: Globe,
  },
  POST: {
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    textColor: 'text-blue-400',
    icon: Zap,
  },
  PUT: {
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    textColor: 'text-yellow-400',
    icon: Shield,
  },
  DELETE: {
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    textColor: 'text-red-400',
    icon: AlertCircle,
  },
  PATCH: {
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    textColor: 'text-purple-400',
    icon: CheckCircle2,
  },
};

export default function EndpointCard({
  method,
  path,
  title,
  description,
  auth = 'none',
  parameters = [],
  requestBody,
  responseBody,
  exampleRequest,
  rateLimit,
}: EndpointCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const config = methodConfig[method];
  const MethodIcon = config.icon;

  const authConfig = {
    none: { label: 'PUBLIC', color: 'text-green-400', bgColor: 'bg-green-500/10', icon: Globe },
    optional: { label: 'OPTIONAL', color: 'text-yellow-400', bgColor: 'bg-yellow-500/10', icon: Shield },
    required: { label: 'REQUIRED', color: 'text-red-400', bgColor: 'bg-red-500/10', icon: Lock },
  };

  const authInfo = authConfig[auth];
  const AuthIcon = authInfo.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="group relative"
    >
      {/* Glow Effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${config.color} rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

      {/* Card */}
      <div className={`relative rounded-lg border ${config.borderColor} bg-black/95 backdrop-blur-xl overflow-hidden`}>
        {/* Header */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-6 text-left hover:bg-white/[0.02] transition-colors"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
              {/* Method & Path */}
              <div className="flex items-center gap-3 flex-wrap">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className={`px-3 py-1 text-xs font-bold font-mono rounded border ${config.bgColor} ${config.textColor} ${config.borderColor}`}
                >
                  {method}
                </motion.span>

                <code className="text-sm font-mono text-gray-300 bg-black/50 px-3 py-1 rounded border border-green-500/10">
                  {path}
                </code>

                {/* Auth Badge */}
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono ${authInfo.bgColor} ${authInfo.color}`}>
                  <AuthIcon className="h-3 w-3" />
                  <span>{authInfo.label}</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
                  <MethodIcon className={`h-5 w-5 ${config.textColor}`} />
                  {title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Rate Limit */}
              {rateLimit && (
                <div className="flex items-center gap-2 text-xs font-mono text-yellow-400/80">
                  <Zap className="h-3 w-3" />
                  <span>Rate Limit: {rateLimit}</span>
                </div>
              )}
            </div>

            {/* Expand Icon */}
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="flex-shrink-0"
            >
              <ChevronDown className={`h-5 w-5 ${config.textColor}`} />
            </motion.div>
          </div>
        </button>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6 space-y-6 border-t border-green-500/10 pt-6">
                {/* Parameters */}
                {parameters.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold text-green-400 font-mono mb-3 flex items-center gap-2">
                      <Terminal className="h-4 w-4" />
                      PARAMETERS
                    </h4>
                    <div className="space-y-2">
                      {parameters.map((param, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-start gap-3 p-3 rounded bg-black/50 border border-green-500/10 hover:border-green-500/20 transition-colors"
                        >
                          <code className="text-sm font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                            {param.name}
                          </code>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2 text-xs font-mono">
                              <span className="text-purple-400">{param.type}</span>
                              {param.required && (
                                <span className="text-red-400">REQUIRED</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-400">{param.description}</p>
                            {param.example && (
                              <p className="text-xs font-mono text-green-400/60">
                                Example: <span className="text-green-400">{param.example}</span>
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Request Body */}
                {requestBody && (
                  <div>
                    <h4 className="text-sm font-bold text-green-400 font-mono mb-3 flex items-center gap-2">
                      <Terminal className="h-4 w-4" />
                      REQUEST BODY
                    </h4>
                    <CodeBlock code={requestBody} language="json" title="request.json" />
                  </div>
                )}

                {/* Example Request */}
                {exampleRequest && (
                  <div>
                    <h4 className="text-sm font-bold text-green-400 font-mono mb-3 flex items-center gap-2">
                      <Terminal className="h-4 w-4" />
                      EXAMPLE REQUEST
                    </h4>
                    <CodeBlock code={exampleRequest} language="bash" title="terminal" />
                  </div>
                )}

                {/* Response Body */}
                {responseBody && (
                  <div>
                    <h4 className="text-sm font-bold text-green-400 font-mono mb-3 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      RESPONSE (200 OK)
                    </h4>
                    <CodeBlock code={responseBody} language="json" title="response.json" />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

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
      </div>
    </motion.div>
  );
}