// app/api-docs/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Terminal,
  Book,
  Lock,
  Zap,
  Code2,
  Shield,
  Database,
  Cpu,
  Activity,
  FileCode,
  Globe,
  Key,
  MessageSquare,
  Users,
  Rss,
  Map,
  RefreshCw,
} from 'lucide-react';
import Sidebar from './_components/Sidebar';
import SearchBar from './_components/SearchBar';
import EndpointCard from './_components/EndpointCard';
import CodeBlock from './_components/CodeBlock';
import BootSequence from './_components/BootSequence';

export default function ApiDocsPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [bootComplete, setBootComplete] = useState(false);

  // Search results
  const searchResults = [
    { id: 'articles', title: 'Articles API', description: 'Get all published articles', category: 'CORE', method: 'GET', path: '/api/articles' },
    { id: 'article-single', title: 'Single Article', description: 'Get article by slug', category: 'CORE', method: 'GET', path: '/api/articles/[slug]' },
    { id: 'interactions', title: 'Interactions API', description: 'Submit reviews, comments, votes', category: 'CORE', method: 'POST', path: '/api/interactions' },
    { id: 'services', title: 'Services API', description: 'Get all services', category: 'CORE', method: 'GET', path: '/api/services' },
    { id: 'service-single', title: 'Single Service', description: 'Get service by ID', category: 'CORE', method: 'GET', path: '/api/services/[id]' },
    { id: 'subscribers', title: 'Subscribers API', description: 'Subscribe to newsletter', category: 'CORE', method: 'POST', path: '/api/subscribers' },
    { id: 'ai-chat', title: 'AI Support Chat', description: 'AI-powered support', category: 'ADV', method: 'POST', path: '/api/support/ai-chat' },
    { id: 'revalidate', title: 'Revalidate Cache', description: 'Revalidate ISR cache', category: 'ADV', method: 'POST', path: '/api/revalidate' },
    { id: 'rss', title: 'RSS Feed', description: 'RSS 2.0 feed', category: 'FEEDS', method: 'GET', path: '/rss.xml' },
    { id: 'atom', title: 'Atom Feed', description: 'Atom 1.0 feed', category: 'FEEDS', method: 'GET', path: '/atom.xml' },
    { id: 'sitemap', title: 'Sitemap', description: 'XML sitemap', category: 'SEO', method: 'GET', path: '/sitemap.xml' },
    { id: 'robots', title: 'Robots.txt', description: 'Robots.txt file', category: 'SEO', method: 'GET', path: '/robots.txt' },
  ];

  if (!bootComplete) {
    return <BootSequence onComplete={() => setBootComplete(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header with Logo */}
        <div className="sticky top-0 z-40 border-b border-green-500/20 bg-black/95 backdrop-blur-xl">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Logo */}
                <div className="relative">
                  <Image
                    src="/assets/logo.png"
                    alt="Riz.Net Official"
                    width={48}
                    height={48}
                    className="rounded-lg"
                  />
                  <motion.div
                    className="absolute inset-0 bg-green-500/20 rounded-lg blur-xl"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-green-400 font-mono">
                    RIZ.NET OFFICIAL
                  </h1>
                  <p className="text-xs text-green-500/60 font-mono">
                    API DOCUMENTATION SYSTEM v2.0.0
                  </p>
                </div>
              </div>

              {/* Search Bar */}
              <div className="flex-1 max-w-2xl mx-8">
                <SearchBar results={searchResults} onSelect={(r) => setActiveSection(r.id)} />
              </div>

              {/* Status */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-green-500/5 border border-green-500/20">
                  <motion.div
                    className="h-2 w-2 rounded-full bg-green-400"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-xs font-mono text-green-400">ONLINE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 max-w-5xl mx-auto">
          {/* Overview Section */}
          {activeSection === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Hero */}
              <div className="relative overflow-hidden rounded-lg border border-green-500/20 bg-gradient-to-br from-green-500/5 to-cyan-500/5 p-8">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Terminal className="h-8 w-8 text-green-400" />
                    <h2 className="text-3xl font-bold text-white font-mono">
                      System Overview
                    </h2>
                  </div>
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    The Riz.Net Official API provides secure, scalable access to our electronic repair services, 
                    tech blog, and customer review system. Built with enterprise-grade security and compliance.
                  </p>

                  {/* Company Info */}
                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <div className="p-4 rounded-lg bg-black/50 border border-green-500/10">
                      <h3 className="text-sm font-bold text-green-400 font-mono mb-2">BUILT BY</h3>
                      <p className="text-white font-semibold">Rizelwinhaner</p>
                      <p className="text-xs text-gray-400 mt-1">ATEI-Certified Electronics Technician</p>
                    </div>
                    <div className="p-4 rounded-lg bg-black/50 border border-green-500/10">
                      <h3 className="text-sm font-bold text-green-400 font-mono mb-2">LOCATION</h3>
                      <p className="text-white text-sm">Jl. Melati No.10, Jakarta Pusat</p>
                      <p className="text-xs text-gray-400 mt-1">DKI Jakarta, 10110, Indonesia</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-lg bg-black/50 border border-green-500/10">
                      <Shield className="h-6 w-6 text-green-400 mb-2" />
                      <h4 className="font-semibold text-white mb-1">GDPR Compliant</h4>
                      <p className="text-xs text-gray-400">UU PDP & GDPR data protection</p>
                    </div>
                    <div className="p-4 rounded-lg bg-black/50 border border-green-500/10">
                      <Lock className="h-6 w-6 text-green-400 mb-2" />
                      <h4 className="font-semibold text-white mb-1">Encrypted</h4>
                      <p className="text-xs text-gray-400">AES-256-GCM encryption</p>
                    </div>
                    <div className="p-4 rounded-lg bg-black/50 border border-green-500/10">
                      <Zap className="h-6 w-6 text-green-400 mb-2" />
                      <h4 className="font-semibold text-white mb-1">Fast & Reliable</h4>
                      <p className="text-xs text-gray-400">99.9% uptime SLA</p>
                    </div>
                  </div>
                </div>

                {/* Background Effect */}
                <div className="absolute inset-0 opacity-[0.02]">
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

              {/* Base URL */}
              <div>
                <h3 className="text-lg font-bold text-green-400 font-mono mb-3 flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  BASE URL
                </h3>
                <CodeBlock
                  code="https://riznetofficial.com/api"
                  language="bash"
                  title="api-endpoint"
                  animate={false}
                />
              </div>

              {/* Quick Start */}
              <div>
                <h3 className="text-lg font-bold text-green-400 font-mono mb-3 flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  QUICK START
                </h3>
                <CodeBlock
                  code={`# Get all articles
curl https://riznetofficial.com/api/articles

# Submit a review
curl -X POST https://riznetofficial.com/api/interactions \\
  -H "Content-Type: application/json" \\
  -d '{
    "action": "create_review",
    "payload": {
      "rating": 5,
      "comment": "Excellent service!"
    }
  }'`}
                  language="bash"
                  title="terminal"
                  animate={false}
                />
              </div>
            </motion.div>
          )}

          {/* Articles Section */}
          {activeSection === 'articles' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="GET"
                path="/api/articles"
                title="Get All Articles"
                description="Retrieve all published articles with pagination and filtering"
                auth="none"
                rateLimit="100 req/min"
                parameters={[
                  { name: 'page', type: 'number', required: false, description: 'Page number', example: '1' },
                  { name: 'limit', type: 'number', required: false, description: 'Items per page (max: 50)', example: '10' },
                  { name: 'category', type: 'string', required: false, description: 'Filter by category', example: 'tips' },
                  { name: 'tag', type: 'string', required: false, description: 'Filter by tag', example: 'laptop' },
                ]}
                exampleRequest={`curl 'https://riznetofficial.com/api/articles?page=1&limit=10&category=tips'`}
                responseBody={`{
  "data": [
    {
      "id": "uuid-here",
      "slug": "cara-merawat-laptop",
      "title": "Cara Merawat Laptop Agar Awet",
      "excerpt": "Tips dan trik merawat laptop...",
      "category": "tips",
      "tags": ["laptop", "maintenance"],
      "views": 1250,
      "published_at": "2026-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "total_pages": 5
  }
}`}
              />

              <EndpointCard
                method="GET"
                path="/api/articles/[slug]"
                title="Get Single Article"
                description="Retrieve a single article by its slug"
                auth="none"
                rateLimit="100 req/min"
                parameters={[
                  { name: 'slug', type: 'string', required: true, description: 'Article slug', example: 'cara-merawat-laptop' },
                ]}
                exampleRequest={`curl https://riznetofficial.com/api/articles/cara-merawat-laptop`}
                responseBody={`{
  "id": "uuid-here",
  "slug": "cara-merawat-laptop",
  "title": "Cara Merawat Laptop Agar Awet",
  "excerpt": "Tips dan trik merawat laptop...",
  "content": "Full article content in markdown...",
  "content_html": "<p>Full article content in HTML...</p>",
  "category": "tips",
  "tags": ["laptop", "maintenance"],
  "thumbnail": "/og/cara-merawat-laptop.jpg",
  "author": {
    "name": "Rizelwinhaner",
    "avatar": "/profile.jpg"
  },
  "views": 1250,
  "likes_count": 45,
  "comments_count": 12,
  "published_at": "2026-01-15T10:30:00Z"
}`}
              />
            </motion.div>
          )}

          {/* Interactions Section */}
          {activeSection === 'interactions' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="POST"
                path="/api/interactions"
                title="Submit Interaction"
                description="Submit reviews, comments, or votes (unified endpoint)"
                auth="optional"
                rateLimit="10 req/min"
                requestBody={`{
  "action": "create_review",
  "payload": {
    "rating": 5,
    "comment": "Excellent service! Very professional.",
    "user_name": "John Doe",
    "user_email": "john@example.com",
    "device_type": "laptop",
    "page_path": "/reviews"
  }
}`}
                exampleRequest={`curl -X POST https://riznetofficial.com/api/interactions \\
  -H "Content-Type: application/json" \\
  -d '{
    "action": "create_review",
    "payload": {
      "rating": 5,
      "comment": "Excellent service!"
    }
  }'`}
                responseBody={`{
  "success": true,
  "data": {
    "id": "uuid-here",
    "rating": 5,
    "comment": "Excellent service! Very professional.",
    "user_name": "John Doe",
    "is_verified": true,
    "created_at": "2026-06-11T10:30:00Z"
  }
}`}
              />

              <div className="p-6 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                <h4 className="text-sm font-bold text-yellow-400 font-mono mb-3 flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  AVAILABLE ACTIONS
                </h4>
                <div className="space-y-2 text-sm font-mono">
                  <div className="flex items-center gap-3 text-gray-300">
                    <code className="text-cyan-400">create_review</code>
                    <span className="text-gray-500">→</span>
                    <span>Submit a customer review</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <code className="text-cyan-400">create_comment</code>
                    <span className="text-gray-500">→</span>
                    <span>Post a comment on article</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <code className="text-cyan-400">like_comment</code>
                    <span className="text-gray-500">→</span>
                    <span>Like a comment</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <code className="text-cyan-400">vote_comment</code>
                    <span className="text-gray-500">→</span>
                    <span>Upvote/downvote a comment</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <code className="text-cyan-400">get_public_reviews</code>
                    <span className="text-gray-500">→</span>
                    <span>Fetch verified reviews</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Services Section */}
          {activeSection === 'services' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="GET"
                path="/api/services"
                title="Get All Services"
                description="Retrieve all available electronic repair services"
                auth="none"
                rateLimit="100 req/min"
                exampleRequest={`curl https://riznetofficial.com/api/services`}
                responseBody={`{
  "data": [
    {
      "id": "uuid-here",
      "name": "Servis Laptop",
      "slug": "servis-laptop",
      "description": "Perbaikan laptop semua merek",
      "price_min": 150000,
      "price_max": 1500000,
      "currency": "IDR",
      "category": "laptop_repair",
      "warranty_days": 60,
      "is_active": true
    }
  ]
}`}
              />
            </motion.div>
          )}

          {/* AI Chat Section */}
          {activeSection === 'ai-chat' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="POST"
                path="/api/support/ai-chat"
                title="AI Support Chat"
                description="Send message to AI-powered support chatbot"
                auth="none"
                rateLimit="5 req/min"
                requestBody={`{
  "message": "How to fix laptop overheating?",
  "conversationId": "optional-conversation-id"
}`}
                exampleRequest={`curl -X POST https://riznetofficial.com/api/support/ai-chat \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "How to fix laptop overheating?"
  }'`}
                responseBody={`{
  "success": true,
  "response": "To fix laptop overheating, try these steps: 1) Clean the fans and vents, 2) Apply new thermal paste, 3) Use a cooling pad...",
  "conversationId": "conv-uuid-here",
  "timestamp": "2026-06-11T10:30:00Z"
}`}
              />
            </motion.div>
          )}

          {/* Subscribers Section */}
          {activeSection === 'subscribers' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="POST"
                path="/api/subscribers"
                title="Subscribe to Newsletter"
                description="Subscribe email to newsletter"
                auth="none"
                rateLimit="10 req/min"
                requestBody={`{
  "email": "user@example.com",
  "name": "John Doe"
}`}
                exampleRequest={`curl -X POST https://riznetofficial.com/api/subscribers \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "user@example.com",
    "name": "John Doe"
  }'`}
                responseBody={`{
  "success": true,
  "message": "Successfully subscribed to newsletter"
}`}
              />
            </motion.div>
          )}

          {/* Feeds Section */}
          {activeSection === 'feeds' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="GET"
                path="/rss.xml"
                title="RSS Feed"
                description="RSS 2.0 feed for articles"
                auth="none"
                rateLimit="100 req/min"
                exampleRequest={`curl https://riznetofficial.com/rss.xml`}
                responseBody={`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Riz.Net Official Blog</title>
    <link>https://riznetofficial.com</link>
    <description>Tech articles and tutorials</description>
    <item>
      <title>Cara Merawat Laptop</title>
      <link>https://riznetofficial.com/cara-merawat-laptop</link>
      <description>Tips dan trik merawat laptop...</description>
      <pubDate>Wed, 15 Jan 2026 10:30:00 GMT</pubDate>
    </item>
  </channel>
</rss>`}
              />

              <EndpointCard
                method="GET"
                path="/atom.xml"
                title="Atom Feed"
                description="Atom 1.0 feed for articles"
                auth="none"
                rateLimit="100 req/min"
                exampleRequest={`curl https://riznetofficial.com/atom.xml`}
              />
            </motion.div>
          )}

          {/* SEO Section */}
          {activeSection === 'seo' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <EndpointCard
                method="GET"
                path="/sitemap.xml"
                title="XML Sitemap"
                description="XML sitemap for search engines"
                auth="none"
                rateLimit="100 req/min"
                exampleRequest={`curl https://riznetofficial.com/sitemap.xml`}
              />

              <EndpointCard
                method="GET"
                path="/robots.txt"
                title="Robots.txt"
                description="Robots.txt file for crawlers"
                auth="none"
                rateLimit="100 req/min"
                exampleRequest={`curl https://riznetofficial.com/robots.txt`}
                responseBody={`User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: https://riznetofficial.com/sitemap.xml`}
              />
            </motion.div>
          )}

          {/* Authentication Section */}
          {activeSection === 'authentication' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-lg bg-black/50 border border-green-500/20">
                <h3 className="text-lg font-bold text-green-400 font-mono mb-4 flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  AUTHENTICATION PROTOCOL
                </h3>
                <p className="text-gray-300 mb-4">
                  Most API endpoints are public and don't require authentication. For authenticated actions 
                  (like posting reviews with your account), use Supabase Auth tokens.
                </p>

                <CodeBlock
                  code={`// Get token from Supabase
const { data: { session } } = await supabase.auth.getSession();
const token = session?.access_token;

// Use in API request
fetch('https://riznetofficial.com/api/interactions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': \`Bearer \${token}\`
  },
  body: JSON.stringify({
    action: 'create_review',
    payload: { rating: 5, comment: 'Great!' }
  })
})`}
                  language="javascript"
                  title="auth-example.js"
                  animate={false}
                />
              </div>
            </motion.div>
          )}

          {/* Security Section */}
          {activeSection === 'security' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-lg bg-black/50 border border-green-500/20">
                <h3 className="text-lg font-bold text-green-400 font-mono mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  SECURITY MODEL
                </h3>
                <div className="space-y-4 text-gray-300">
                  <div>
                    <h4 className="font-semibold text-white mb-2">Encryption</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• All data encrypted in transit (TLS 1.3)</li>
                      <li>• Sensitive data encrypted at rest (AES-256-GCM)</li>
                      <li>• IP addresses hashed with SHA-256</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Access Control</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Row Level Security (RLS) on all tables</li>
                      <li>• JWT-based authentication</li>
                      <li>• Role-based access control (RBAC)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">Compliance</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• GDPR compliant (EU users)</li>
                      <li>• UU PDP compliant (Indonesian users)</li>
                      <li>• UU ITE compliant</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Rate Limiting Section */}
          {activeSection === 'rate-limiting' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-lg bg-black/50 border border-green-500/20">
                <h3 className="text-lg font-bold text-green-400 font-mono mb-4 flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  RATE LIMITS
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-green-500/20">
                        <th className="text-left py-2 text-green-400 font-mono">Endpoint Type</th>
                        <th className="text-left py-2 text-green-400 font-mono">Limit</th>
                        <th className="text-left py-2 text-green-400 font-mono">Window</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-green-500/10">
                      <tr>
                        <td className="py-2 text-gray-300">Public GET</td>
                        <td className="py-2 text-white font-mono">100</td>
                        <td className="py-2 text-gray-400">per minute</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-gray-300">POST (reviews, comments)</td>
                        <td className="py-2 text-white font-mono">10</td>
                        <td className="py-2 text-gray-400">per minute</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-gray-300">AI Chat</td>
                        <td className="py-2 text-white font-mono">5</td>
                        <td className="py-2 text-gray-400">per minute</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Error Codes Section */}
          {activeSection === 'errors' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-lg bg-black/50 border border-green-500/20">
                <h3 className="text-lg font-bold text-green-400 font-mono mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  ERROR CODES
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-green-500/20">
                        <th className="text-left py-2 text-green-400 font-mono">Code</th>
                        <th className="text-left py-2 text-green-400 font-mono">Status</th>
                        <th className="text-left py-2 text-green-400 font-mono">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-green-500/10">
                      <tr>
                        <td className="py-2 text-green-400 font-mono">200</td>
                        <td className="py-2 text-white">OK</td>
                        <td className="py-2 text-gray-400">Success</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-green-400 font-mono">201</td>
                        <td className="py-2 text-white">Created</td>
                        <td className="py-2 text-gray-400">Resource created</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-yellow-400 font-mono">400</td>
                        <td className="py-2 text-white">Bad Request</td>
                        <td className="py-2 text-gray-400">Invalid parameters</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-yellow-400 font-mono">401</td>
                        <td className="py-2 text-white">Unauthorized</td>
                        <td className="py-2 text-gray-400">Auth required</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-red-400 font-mono">404</td>
                        <td className="py-2 text-white">Not Found</td>
                        <td className="py-2 text-gray-400">Resource not found</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-red-400 font-mono">429</td>
                        <td className="py-2 text-white">Too Many Requests</td>
                        <td className="py-2 text-gray-400">Rate limit exceeded</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-red-400 font-mono">500</td>
                        <td className="py-2 text-white">Internal Error</td>
                        <td className="py-2 text-gray-400">Server error</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Support Section */}
          {activeSection === 'support' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <a
                  href="https://wa.me/6282257660240"
                  className="p-6 rounded-lg bg-black/50 border border-green-500/20 hover:border-green-500/50 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-green-500/10">
                      <MessageSquare className="h-5 w-5 text-green-400" />
                    </div>
                    <h3 className="font-bold text-white group-hover:text-green-400 transition-colors">
                      WhatsApp Support
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400">24/7 support via WhatsApp</p>
                  <p className="text-xs text-green-400 font-mono mt-2">+62 822-5766-0240</p>
                </a>

                <a
                  href="mailto:rizelwinhaner@gmail.com"
                  className="p-6 rounded-lg bg-black/50 border border-green-500/20 hover:border-green-500/50 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                      <Users className="h-5 w-5 text-blue-400" />
                    </div>
                    <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">
                      Email Support
                    </h3>
                  </div>
                  <p className="text-sm text-gray-400">Contact us via email</p>
                  <p className="text-xs text-blue-400 font-mono mt-2">rizelwinhaner@gmail.com</p>
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}