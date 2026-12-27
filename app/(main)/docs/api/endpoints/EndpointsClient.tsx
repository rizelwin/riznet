"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Code2, Terminal, ChevronRight, Star, Zap,
  MessageSquare, Server, Package, Shield, Wrench,
  User, Calendar, Filter, ExternalLink, BookOpen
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
      { title: "Authentication", href: "/docs/api/auth" },
      { title: "Endpoints", href: "/docs/api/endpoints", active: true },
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
  { title: "Services", id: "services" },
  { title: "Bookings", id: "bookings" },
  { title: "Tracking", id: "tracking" },
  { title: "Warranty", id: "warranty" },
  { title: "Rate Limits", id: "rate-limits" },
];

// Endpoint Data Structure
interface Endpoint {
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  path: string;
  description: string;
  params?: { name: string; type: string; required: boolean; desc: string }[];
  requestBody?: string;
  response: string;
}

const endpoints: Record<string, Endpoint[]> = {
  services: [
    {
      method: "GET",
      path: "/v1/services",
      description: "Retrieve a list of all available repair services with base pricing and estimated times.",
      params: [
        { name: "category", type: "string", required: false, desc: "Filter by category (smartphone, laptop, data-recovery)" },
        { name: "limit", type: "integer", required: false, desc: "Number of results per page (default: 20)" },
      ],
      response: `{
  "data": [
    {
      "id": "srv_001",
      "name": "Screen Replacement",
      "category": "smartphone",
      "base_price": 350000,
      "currency": "IDR",
      "estimated_time": "1-2 hours"
    }
  ],
  "meta": { "total": 24, "page": 1, "per_page": 20 }
}`,
    },
    {
      method: "GET",
      path: "/v1/services/:id",
      description: "Get detailed information about a specific service including compatible device models.",
      params: [
        { name: "id", type: "string", required: true, desc: "Service ID (e.g., srv_001)" },
      ],
      response: `{
  "id": "srv_001",
  "name": "Screen Replacement",
  "description": "Original LCD replacement with calibration",
  "compatible_models": ["iPhone 14", "Samsung S23"],
  "warranty_days": 60
}`,
    },
  ],
  bookings: [
    {
      method: "POST",
      path: "/v1/bookings",
      description: "Create a new service booking request. Returns a booking confirmation with tracking ID.",
      requestBody: `{
  "customer_name": "John Doe",
  "phone": "+6281234567890",
  "device_model": "iPhone 14 Pro",
  "service_id": "srv_001",
  "issue_description": "Cracked screen, touch not working",
  "preferred_date": "2026-07-15"
}`,
      response: `{
  "id": "ord_8x92k",
  "status": "pending_confirmation",
  "estimated_completion": "2026-07-15T14:00:00Z",
  "tracking_url": "https://riznet.id/track/ord_8x92k"
}`,
    },
    {
      method: "GET",
      path: "/v1/bookings",
      description: "List all bookings associated with your API key. Supports pagination and status filtering.",
      params: [
        { name: "status", type: "string", required: false, desc: "Filter by status (pending, in_progress, completed)" },
        { name: "page", type: "integer", required: false, desc: "Page number (default: 1)" },
      ],
      response: `{
  "data": [{ "id": "ord_8x92k", "status": "in_progress" }],
  "meta": { "total": 1, "page": 1 }
}`,
    },
  ],
  tracking: [
    {
      method: "GET",
      path: "/v1/track/:orderId",
      description: "Track the real-time status of a repair order. Includes technician notes and timeline updates.",
      params: [
        { name: "orderId", type: "string", required: true, desc: "Order/Booking ID (e.g., ord_8x92k)" },
      ],
      response: `{
  "order_id": "ord_8x92k",
  "status": "in_progress",
  "current_step": "Screen calibration",
  "technician": "Rizel",
  "updates": [
    { "time": "2026-07-15T10:00:00Z", "note": "Device received" },
    { "time": "2026-07-15T11:30:00Z", "note": "Screen replaced" }
  ]
}`,
    },
  ],
  warranty: [
    {
      method: "GET",
      path: "/v1/warranty/:deviceId",
      description: "Check active warranty status for a device using its serial number or IMEI.",
      params: [
        { name: "deviceId", type: "string", required: true, desc: "Serial Number or IMEI" },
      ],
      response: `{
  "active": true,
  "coverage_type": "hardware",
  "repair_date": "2026-05-15",
  "expires_at": "2026-07-14",
  "service_center": "Jakarta Pusat"
}`,
    },
  ],
};

export default function EndpointsClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET": return "bg-green-500/10 text-green-400 border-green-500/20";
      case "POST": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "PUT": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "DELETE": return "bg-red-500/10 text-red-400 border-red-500/20";
      default: return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    }
  };

  // Filter endpoints based on search
  const filteredSections = Object.entries(endpoints).reduce((acc, [section, eps]) => {
    const filtered = eps.filter(
      (ep) =>
        ep.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ep.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (filtered.length > 0) acc[section] = filtered;
    return acc;
  }, {} as Record<string, Endpoint[]>);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Top Header */}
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
                placeholder="Search endpoints..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
        {/* Left Sidebar */}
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

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-6 py-12 lg:px-12">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs/api" className="hover:text-white transition-colors">API</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Endpoints</span>
            </nav>

            {/* Hero Section */}
            <div className="mb-12">
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Server className="w-3 h-3 mr-1" /> REST API v1
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                API Endpoints Reference
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl mb-6">
                Complete reference for all available Riz.Net API endpoints. 
                Base URL: <code className="text-blue-400 bg-zinc-900 px-2 py-0.5 rounded text-sm">https://api.riznet.id/v1</code>
              </p>
              
              {/* Quick Stats */}
              <div className="flex flex-wrap gap-3">
                <Badge variant="outline" className="border-zinc-700 text-zinc-300 gap-1">
                  <BookOpen className="w-3 h-3" /> 8 Endpoints
                </Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300 gap-1">
                  <Shield className="w-3 h-3" /> Bearer Auth Required
                </Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300 gap-1">
                  <Zap className="w-3 h-3" /> JSON Responses
                </Badge>
              </div>
            </div>

            {/* Endpoints Sections */}
            {Object.keys(filteredSections).length === 0 ? (
              <div className="text-center py-16">
                <Search className="w-12 h-12 mx-auto mb-4 text-zinc-700" />
                <h3 className="text-xl font-semibold text-zinc-300 mb-2">No endpoints found</h3>
                <p className="text-zinc-500">Try adjusting your search query.</p>
              </div>
            ) : (
              <div className="space-y-16">
                {Object.entries(filteredSections).map(([section, eps]) => (
                  <section key={section} id={section} className="scroll-mt-24">
                    <h2 className="text-2xl font-bold text-white mb-6 capitalize flex items-center gap-2">
                      {section === "services" && <Wrench className="w-6 h-6 text-blue-400" />}
                      {section === "bookings" && <Package className="w-6 h-6 text-blue-400" />}
                      {section === "tracking" && <Filter className="w-6 h-6 text-blue-400" />}
                      {section === "warranty" && <Shield className="w-6 h-6 text-blue-400" />}
                      {section.charAt(0).toUpperCase() + section.slice(1)}
                    </h2>

                    <div className="space-y-6">
                      {eps.map((ep, idx) => {
                        const uniqueId = `${section}-${idx}`;
                        return (
                          <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60 overflow-hidden">
                            {/* Endpoint Header */}
                            <div className="p-5 border-b border-zinc-800/60 bg-zinc-900/60 flex flex-col sm:flex-row sm:items-center gap-3">
                              <Badge className={cn("font-mono text-xs w-16 justify-center flex-shrink-0", getMethodColor(ep.method))}>
                                {ep.method}
                              </Badge>
                              <code className="text-white font-mono text-sm break-all">{ep.path}</code>
                            </div>

                            <CardContent className="p-5 space-y-4">
                              <p className="text-zinc-300">{ep.description}</p>

                              {/* Parameters */}
                              {ep.params && ep.params.length > 0 && (
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Parameters</h4>
                                  <div className="rounded-lg border border-zinc-800/60 overflow-hidden">
                                    <table className="w-full text-sm">
                                      <thead className="bg-zinc-950/50">
                                        <tr>
                                          <th className="text-left p-3 font-medium text-zinc-400">Name</th>
                                          <th className="text-left p-3 font-medium text-zinc-400">Type</th>
                                          <th className="text-left p-3 font-medium text-zinc-400">Required</th>
                                          <th className="text-left p-3 font-medium text-zinc-400">Description</th>
                                        </tr>
                                      </thead>
                                      <tbody className="divide-y divide-zinc-800/60">
                                        {ep.params.map((param, pIdx) => (
                                          <tr key={pIdx}>
                                            <td className="p-3 font-mono text-blue-400">{param.name}</td>
                                            <td className="p-3 text-zinc-400">{param.type}</td>
                                            <td className="p-3">
                                              {param.required ? (
                                                <Badge className="bg-red-500/10 text-red-400 text-[10px]">Yes</Badge>
                                              ) : (
                                                <span className="text-zinc-600 text-xs">No</span>
                                              )}
                                            </td>
                                            <td className="p-3 text-zinc-400">{param.desc}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              )}

                              {/* Request Body */}
                              {ep.requestBody && (
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Request Body</h4>
                                  <div className="rounded-lg border border-zinc-800/60 bg-zinc-950/50 overflow-hidden">
                                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800/60 bg-zinc-900/50">
                                      <span className="text-[10px] font-mono text-zinc-500">application/json</span>
                                      <button
                                        onClick={() => handleCopy(ep.requestBody!, `${uniqueId}-req`)}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                      >
                                        {copiedId === `${uniqueId}-req` ? <Check className="w-3 h-3 text-[#00d4aa]" /> : <Copy className="w-3 h-3" />}
                                      </button>
                                    </div>
                                    <pre className="p-3 text-xs overflow-x-auto">
                                      <code className="text-zinc-300 font-mono whitespace-pre">{ep.requestBody}</code>
                                    </pre>
                                  </div>
                                </div>
                              )}

                              {/* Response */}
                              <div>
                                <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Response</h4>
                                <div className="rounded-lg border border-zinc-800/60 bg-zinc-950/50 overflow-hidden">
                                  <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800/60 bg-zinc-900/50">
                                    <span className="text-[10px] font-mono text-zinc-500">200 OK • application/json</span>
                                    <button
                                      onClick={() => handleCopy(ep.response, `${uniqueId}-res`)}
                                      className="text-zinc-500 hover:text-white transition-colors"
                                    >
                                      {copiedId === `${uniqueId}-res` ? <Check className="w-3 h-3 text-[#00d4aa]" /> : <Copy className="w-3 h-3" />}
                                    </button>
                                  </div>
                                  <pre className="p-3 text-xs overflow-x-auto">
                                    <code className="text-zinc-300 font-mono whitespace-pre">{ep.response}</code>
                                  </pre>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}

            {/* Rate Limits */}
            <section id="rate-limits" className="mt-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="w-6 h-6 text-orange-400" />
                Rate Limits
              </h2>
              <p className="text-zinc-400 mb-6">
                To ensure fair usage and system stability, all API endpoints are rate limited. 
                Limits are applied per API key.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { plan: "Free Tier", limit: "100 req/min", color: "text-zinc-400" },
                  { plan: "Pro Plan", limit: "1,000 req/min", color: "text-blue-400" },
                  { plan: "Enterprise", limit: "Unlimited", color: "text-[#00d4aa]" },
                ].map((tier, idx) => (
                  <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60">
                    <CardContent className="p-5 text-center">
                      <div className="text-sm text-zinc-500 mb-1">{tier.plan}</div>
                      <div className={cn("text-xl font-bold", tier.color)}>{tier.limit}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* CTA */}
            <section className="mt-16 mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-blue-500/10 to-[#00d4aa]/10 border border-blue-500/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Ready to Build?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Get your API key and start integrating Riz.Net services into your application today.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/docs/api/auth"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                    Get API Key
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

            {/* Footer Navigation */}
            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/api/auth"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Authentication</div>
                </div>
              </Link>
              <Link
                href="/docs/warranty"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Warranty Policy</div>
                </div>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </main>

        {/* Right Sidebar (Table of Contents) */}
        <aside className="hidden xl:block w-64 flex-shrink-0 py-12 pr-6">
          <div className="sticky top-24">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">On this page</h4>
            <nav className="space-y-2">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-sm text-zinc-400 hover:text-white transition-colors capitalize"
                >
                  {item.title}
                </a>
              ))}
            </nav>

            <div className="mt-8 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Server className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-semibold text-white">Base URL</span>
              </div>
              <code className="text-xs text-zinc-400 font-mono break-all">https://api.riznet.id/v1</code>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-blue-400 fill-blue-400" />
                <span className="text-sm font-semibold text-white">SDK Available</span>
              </div>
              <p className="text-xs text-zinc-500 mb-3">Official SDKs for Node.js and Python.</p>
              <Link
                href="/docs/quick-start"
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium transition-colors"
              >
                <Terminal className="w-3 h-3" />
                Install SDK
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}