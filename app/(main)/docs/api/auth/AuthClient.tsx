"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Key, Shield, Lock, Code2, Terminal, AlertCircle, Info,
  ChevronRight, Star, Zap, CheckCircle2, XCircle,
  MessageSquare, Phone, ExternalLink, FileText, Server,
  Eye, EyeOff, RefreshCw, Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navigation = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Quick Start", href: "/docs/quick-start" },
      { title: "Booking a Service", href: "/docs/booking" },
    ],
  },
  {
    title: "Repair Services",
    items: [
      { title: "Smartphone Repair", href: "/docs/services/smartphone" },
      { title: "Laptop & PC", href: "/docs/services/laptop" },
      { title: "Data Recovery", href: "/docs/services/data-recovery" },
    ],
  },
  {
    title: "Developer API",
    items: [
      { title: "API Overview", href: "/docs/api" },
      { title: "Authentication", href: "/docs/api/auth", active: true },
      { title: "Endpoints", href: "/docs/api/endpoints" },
    ],
  },
  {
    title: "Support & Policy",
    items: [
      { title: "Warranty Policy", href: "/docs/warranty" },
      { title: "24/7 Support", href: "/docs/support" },
      { title: "Troubleshooting", href: "/docs/troubleshooting" },
    ],
  },
];

const tocItems = [
  { title: "Overview", id: "overview" },
  { title: "Generating API Keys", id: "generating-keys" },
  { title: "Making Requests", id: "making-requests" },
  { title: "Security Best Practices", id: "security" },
  { title: "Error Handling", id: "errors" },
];

const codeSnippets = {
  curl: `curl -X GET https://api.riznet.id/v1/services \\
  -H "Authorization: Bearer rnt_live_sk_1234567890abcdef" \\
  -H "Content-Type: application/json"`,
  node: `import { RizNet } from '@riznet/sdk';

const client = new RizNet({
  apiKey: process.env.RIZNET_API_KEY,
});

// Fetch all services
const services = await client.services.list();
console.log(services);`,
  python: `import requests

url = "https://api.riznet.id/v1/services"
headers = {
    "Authorization": "Bearer rnt_live_sk_1234567890abcdef",
    "Content-Type": "application/json"
}

response = requests.get(url, headers=headers)
print(response.json())`
};

export default function AuthClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden text-zinc-400 hover:text-white transition-colors"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link href="/" className="flex items-center gap-3">
              <img src="/assets/logo.png" alt="Riz.Net" className="h-8 w-8" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-none">Riz.Net</span>
                <span className="text-[10px] text-zinc-500 leading-none mt-0.5">Documentation</span>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/docs" className="text-zinc-400 hover:text-white transition-colors">Docs</Link>
              <Link href="/docs/api" className="text-white font-medium transition-colors">API</Link>
              <Link href="/docs/services" className="text-zinc-400 hover:text-white transition-colors">Services</Link>
              <Link href="/docs/support" className="text-zinc-400 hover:text-white transition-colors">Support</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search documentation..."
                className="pl-9 w-64 bg-zinc-900/50 border-zinc-800 h-9"
              />
            </div>
            <Badge variant="outline" className="border-zinc-700 text-zinc-400 font-mono text-xs">
              v0.6.4
            </Badge>
          </div>
        </div>
      </header>

      <div className="flex-1 flex container mx-auto">
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 w-72 transform border-r border-zinc-800/60 bg-zinc-950 pt-16 transition-transform duration-300 lg:relative lg:translate-x-0 lg:pt-0 lg:bg-transparent",
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="h-full py-8 px-4 overflow-y-auto">
            <nav className="space-y-8">
              {navigation.map((section) => (
                <div key={section.title}>
                  <h3 className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all",
                          item.active
                            ? "bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium"
                            : "text-zinc-400 hover:bg-zinc-900/50 hover:text-white"
                        )}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 min-w-0 px-6 py-12 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs/api" className="hover:text-white transition-colors">API</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Authentication</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Lock className="w-3 h-3 mr-1" /> Security
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                API Authentication
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Secure your integration with the Riz.Net API using Bearer tokens. 
                All API requests must be authenticated to access protected endpoints.
              </p>
            </div>

            <section id="overview" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-blue-400" />
                Overview
              </h2>
              <p className="text-zinc-300 leading-relaxed mb-6">
                The Riz.Net API uses <strong className="text-white">API Keys</strong> to authenticate requests. 
                You can view and manage your API keys in the <Link href="/dashboard" className="text-blue-400 hover:underline">Developer Dashboard</Link>. 
                API keys carry many privileges, so be sure to keep them secure.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Key className="w-5 h-5 text-[#00d4aa]" />
                      <h3 className="font-semibold text-white">Live Keys</h3>
                    </div>
                    <p className="text-sm text-zinc-400">
                      Used for production environments. These keys have access to real data and can perform write operations.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Settings className="w-5 h-5 text-purple-400" />
                      <h3 className="font-semibold text-white">Test Keys</h3>
                    </div>
                    <p className="text-sm text-zinc-400">
                      Used for development and testing. These keys interact with sandbox data and do not affect production.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section id="generating-keys" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Key className="w-6 h-6 text-blue-400" />
                Generating API Keys
              </h2>
              <p className="text-zinc-400 mb-6">
                To generate a new API key, navigate to your Dashboard Settings and select the "API Keys" tab. 
                You can generate keys with specific scopes (read-only, write, admin).
              </p>

              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden mb-6">
                <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/60 bg-zinc-900/80">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs font-mono text-zinc-400">rnt_live_sk_...</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowKey(!showKey)}
                      className="text-zinc-400 hover:text-white h-7"
                    >
                      {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy("rnt_live_sk_1234567890abcdef", "mock-key")}
                      className="text-zinc-400 hover:text-white h-7"
                    >
                      {copiedSnippet === "mock-key" ? <Check className="w-3.5 h-3.5 text-[#00d4aa]" /> : <Copy className="w-3.5 h-3.5" />}
                    </Button>
                  </div>
                </div>
                <div className="p-4 font-mono text-sm text-zinc-300 break-all">
                  {showKey ? "rnt_live_sk_1234567890abcdef" : "rnt_live_sk_••••••••••••••••••••"}
                </div>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-orange-200 font-medium mb-1">Keep Your Keys Secret</p>
                  <p className="text-sm text-orange-300/80">
                    Never expose your API keys in client-side code, public repositories, or browser requests. 
                    Always use environment variables.
                  </p>
                </div>
              </div>
            </section>

            <section id="making-requests" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Code2 className="w-6 h-6 text-blue-400" />
                Making Authenticated Requests
              </h2>
              <p className="text-zinc-400 mb-6">
                Pass your API key in the <code className="bg-zinc-900 px-1.5 py-0.5 rounded text-blue-400 text-sm">Authorization</code> header using the Bearer scheme.
              </p>

              <div className="space-y-4">
                {Object.entries(codeSnippets).map(([lang, code]) => (
                  <div key={lang} className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800/60 bg-zinc-900/80">
                      <div className="flex items-center gap-2">
                        <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                        <span className="text-xs font-mono text-zinc-400 uppercase">{lang}</span>
                      </div>
                      <button
                        onClick={() => handleCopy(code, lang)}
                        className="text-zinc-500 hover:text-white transition-colors flex items-center gap-1.5 text-xs"
                      >
                        {copiedSnippet === lang ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#00d4aa]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-sm overflow-x-auto">
                      <code className="text-zinc-300 font-mono whitespace-pre">{code}</code>
                    </pre>
                  </div>
                ))}
              </div>
            </section>

            <section id="security" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-[#00d4aa]" />
                Security Best Practices
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: Lock,
                    title: "Use Environment Variables",
                    desc: "Store your API keys in .env files and never commit them to version control. Use services like Vercel Environment Variables or AWS Secrets Manager.",
                    color: "text-[#00d4aa]"
                  },
                  {
                    icon: RefreshCw,
                    title: "Rotate Keys Regularly",
                    desc: "Rotate your API keys every 90 days. If you suspect a key has been compromised, revoke it immediately from the dashboard and generate a new one.",
                    color: "text-blue-400"
                  },
                  {
                    icon: FileText,
                    title: "Apply Principle of Least Privilege",
                    desc: "Only grant the permissions (scopes) that your application absolutely needs. Use read-only keys for public-facing data fetching.",
                    color: "text-purple-400"
                  },
                  {
                    icon: Server,
                    title: "Server-Side Only",
                    desc: "All API calls involving your secret keys must be made from your backend server, never directly from a browser or mobile client.",
                    color: "text-orange-400"
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60">
                    <div className={cn("w-10 h-10 rounded-lg bg-zinc-800/60 flex items-center justify-center flex-shrink-0", item.color)}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="errors" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-red-400" />
                Error Handling
              </h2>
              <p className="text-zinc-400 mb-6">
                If authentication fails, the API will return specific HTTP status codes. Handle these errors gracefully in your application.
              </p>

              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300 w-24">Status</th>
                      <th className="text-left p-4 font-semibold text-zinc-300 w-32">Error Code</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    <tr>
                      <td className="p-4"><Badge className="bg-red-500/10 text-red-400 border-red-500/20">401</Badge></td>
                      <td className="p-4 font-mono text-zinc-400">UNAUTHORIZED</td>
                      <td className="p-4 text-zinc-400">Missing or invalid API key. Check your Authorization header.</td>
                    </tr>
                    <tr>
                      <td className="p-4"><Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">403</Badge></td>
                      <td className="p-4 font-mono text-zinc-400">FORBIDDEN</td>
                      <td className="p-4 text-zinc-400">Valid key, but insufficient permissions for this endpoint.</td>
                    </tr>
                    <tr>
                      <td className="p-4"><Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">429</Badge></td>
                      <td className="p-4 font-mono text-zinc-400">RATE_LIMIT</td>
                      <td className="p-4 text-zinc-400">Too many requests. Slow down or upgrade your plan.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800/60 bg-zinc-900/80">
                  <span className="text-xs font-mono text-zinc-400">401 Unauthorized Response</span>
                </div>
                <pre className="p-4 text-sm overflow-x-auto">
                  <code className="text-zinc-300 font-mono">
{`{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or missing API key.",
    "doc_url": "https://docs.riznet.id/api/auth"
  }
}`}
                  </code>
                </pre>
              </div>
            </section>

            {/* CTA */}
            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-blue-500/10 to-[#00d4aa]/10 border border-blue-500/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Ready to Integrate?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Now that you understand authentication, explore our available API endpoints to start building.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/docs/api/endpoints"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                    View Endpoints
                  </Link>
                  <a
                    href="https://wa.me/6282257660240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/30 text-white font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Developer Support
                  </a>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/api"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">API Overview</div>
                </div>
              </Link>
              <Link
                href="/docs/api/endpoints"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">API Endpoints</div>
                </div>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </main>

        <aside className="hidden xl:block w-64 flex-shrink-0 py-12 pr-6">
          <div className="sticky top-24">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">On this page</h4>
            <nav className="space-y-2">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {item.title}
                </a>
              ))}
            </nav>

            <div className="mt-8 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-[#00d4aa]" />
                <span className="text-sm font-semibold text-white">API Status</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-zinc-400">All systems operational</span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-blue-400 fill-blue-400" />
                <span className="text-sm font-semibold text-white">Need Help?</span>
              </div>
              <p className="text-xs text-zinc-500 mb-3">Join our developer community or contact support.</p>
              <a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium transition-colors"
              >
                <MessageSquare className="w-3 h-3" />
                Chat Support
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}