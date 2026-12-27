"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Smartphone, Laptop, Wrench, Shield, Terminal, Code2,
  User, Zap, Clock, CheckCircle2, AlertCircle, Info,
  MessageSquare, Package, MapPin, Phone, Github,
  ChevronRight, Sparkles, Rocket, BookOpen, Key,
  FileText, Send, Eye, ThumbsUp, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const navigation = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Quick Start", href: "/docs/quick-start", active: true },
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
      { title: "Endpoints", href: "/docs/apis/endpoints" },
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
  { title: "Choose Your Path", id: "choose-path" },
  { title: "Customer Quick Start", id: "customer-path" },
  { title: "Developer Quick Start", id: "developer-path" },
  { title: "What's Next?", id: "whats-next" },
];
const customerSteps = [
  {
    number: "01",
    title: "Choose Your Service",
    description: "Select the type of device and issue you're experiencing. We handle smartphones, laptops, PCs, and data recovery.",
    icon: Smartphone,
    color: "from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30",
    details: [
      "Smartphone: Screen, battery, IC, charging port",
      "Laptop: Keyboard, thermal paste, SSD upgrade",
      "PC: Hardware diagnostics, OS installation",
      "Data Recovery: Corrupted drives, formatted devices",
    ],
  },
  {
    number: "02",
    title: "Book via WhatsApp",
    description: "Contact our 24/7 support team with your device details. Average response time: 8 minutes.",
    icon: MessageSquare,
    color: "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30",
    details: [
      "Send device model & issue description",
      "Receive initial diagnosis & price estimate",
      "Schedule workshop visit or on-site service",
      "Get booking confirmation via WhatsApp",
    ],
  },
  {
    number: "03",
    title: "Drop-off or On-site Visit",
    description: "Bring your device to our Jakarta workshop or request an on-site technician (transport fee applies).",
    icon: MapPin,
    color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    details: [
      "Workshop: Jl. Melati No.10, Jakarta Pusat",
      "On-site: Available in Jakarta & Depok (15km radius)",
      "Free basic data backup before repair",
      "Data stored on encrypted drives, deleted after 7 days",
    ],
  },
  {
    number: "04",
    title: "Track Your Repair",
    description: "Monitor repair progress in real-time via our tracking system or WhatsApp updates.",
    icon: Eye,
    color: "from-orange-500/20 to-red-500/20 text-orange-400 border-orange-500/30",
    details: [
      "Real-time status updates via WhatsApp",
      "Track via website with your email/booking ID",
      "90% of repairs completed in 1-2 hours",
      "Transparent pricing, no hidden fees",
    ],
  },
  {
    number: "05",
    title: "Pickup & Warranty",
    description: "Collect your repaired device with a 2-month hardware warranty and free post-service support.",
    icon: Package,
    color: "from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30",
    details: [
      "Quality testing before handover",
      "2-month hardware warranty coverage",
      "Free consultation for 30 days post-repair",
      "Payment via cash, transfer, or e-wallet",
    ],
  },
];

const developerSteps = [
  {
    number: "01",
    title: "Get Your API Key",
    description: "Sign up for a Riz.Net developer account and generate your API key from the dashboard.",
    icon: Key,
    color: "from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30",
    code: `# Sign up at https://riznet.id/developer
# Generate API key from dashboard
# Your API key will look like:
rnt_live_sk_1234567890abcdef`,
  },
  {
    number: "02",
    title: "Install SDK",
    description: "Install our official SDK for Node.js, Python, or use the REST API directly.",
    icon: Terminal,
    color: "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30",
    code: `# Using npm
pnpm add @riznet/sdk

# Or using Python
pip install riznet-sdk

# Or use REST API directly
# Base URL: https://api.riznet.id/v1`,
  },
  {
    number: "03",
    title: "Make Your First Request",
    description: "Test your integration by tracking a repair order or fetching service information.",
    icon: Code2,
    color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    code: `import { RizNet } from '@riznet/sdk';

const client = new RizNet({
  apiKey: process.env.RIZNET_API_KEY,
});

// Track a repair order
const order = await client.orders.track('ORD-12345');
console.log(order.status); // 'in_progress'`,
  },
  {
    number: "04",
    title: "Handle Webhooks",
    description: "Set up webhooks to receive real-time notifications when order status changes.",
    icon: Send,
    color: "from-orange-500/20 to-red-500/20 text-orange-400 border-orange-500/30",
    code: `// Webhook payload example
{
  "event": "order.status_changed",
  "data": {
    "order_id": "ORD-12345",
    "old_status": "diagnosing",
    "new_status": "in_progress",
    "timestamp": "2026-07-11T10:30:00Z"
  }
}`,
  },
];

export default function QuickStartClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePath, setActivePath] = useState<"customer" | "developer">("customer");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const currentSteps = activePath === "customer" ? customerSteps : developerSteps;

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
              <Link href="/docs/api" className="text-zinc-400 hover:text-white transition-colors">API Reference</Link>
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
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
              <Github className="w-5 h-5" />
            </Button>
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
                            ? "bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/20 font-medium"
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
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Quick Start</span>
            </nav>

            <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                  <Rocket className="w-3 h-3 mr-1" /> Quick Start
                </Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                  <Clock className="w-3 h-3 mr-1" /> 5 min read
                </Badge>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Quick Start Guide
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Get up and running with Riz.Net in minutes. Whether you're a customer booking a repair 
                or a developer integrating our API, we've got you covered.
              </p>
            </div>

            <section id="choose-path" className="mb-12 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-[#00d4aa]" />
                Choose Your Path
              </h2>

              <div className="grid grid-cols-2 gap-3 mb-8">
                <button
                  onClick={() => setActivePath("customer")}
                  className={cn(
                    "group relative p-5 rounded-xl border transition-all duration-300 text-left overflow-hidden",
                    activePath === "customer"
                      ? "bg-[#00d4aa]/10 border-[#00d4aa]/30"
                      : "bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700"
                  )}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <User className={cn("w-6 h-6 mb-3 relative z-10", activePath === "customer" ? "text-[#00d4aa]" : "text-zinc-400")} />
                  <h3 className={cn("text-base font-semibold mb-1 relative z-10", activePath === "customer" ? "text-[#00d4aa]" : "text-white")}>
                    For Customers
                  </h3>
                  <p className="text-xs text-zinc-500 relative z-10">
                    Book a repair service
                  </p>
                </button>

                <button
                  onClick={() => setActivePath("developer")}
                  className={cn(
                    "group relative p-5 rounded-xl border transition-all duration-300 text-left overflow-hidden",
                    activePath === "developer"
                      ? "bg-blue-500/10 border-blue-500/30"
                      : "bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700"
                  )}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Code2 className={cn("w-6 h-6 mb-3 relative z-10", activePath === "developer" ? "text-blue-400" : "text-zinc-400")} />
                  <h3 className={cn("text-base font-semibold mb-1 relative z-10", activePath === "developer" ? "text-blue-400" : "text-white")}>
                    For Developers
                  </h3>
                  <p className="text-xs text-zinc-500 relative z-10">
                    Integrate our API
                  </p>
                </button>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-blue-200 font-medium mb-1">
                    {activePath === "customer" ? "New to Riz.Net?" : "Building something cool?"}
                  </p>
                  <p className="text-blue-300/80">
                    {activePath === "customer"
                      ? "Follow these 5 simple steps to get your device repaired by our ATEI-Certified technicians with a 2-month warranty."
                      : "Integrate Riz.Net's repair tracking, booking, and service APIs into your application with just a few lines of code."}
                  </p>
                </div>
              </div>
            </section>

            <section id={activePath === "customer" ? "customer-path" : "developer-path"} className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                {activePath === "customer" ? (
                  <>
                    <Wrench className="w-6 h-6 text-[#00d4aa]" />
                    Customer Quick Start
                  </>
                ) : (
                  <>
                    <Terminal className="w-6 h-6 text-blue-400" />
                    Developer Quick Start
                  </>
                )}
              </h2>
              <p className="text-zinc-400 mb-8">
                {activePath === "customer"
                  ? "Follow these steps to get your device repaired quickly and professionally."
                  : "Set up your development environment and make your first API call."}
              </p>

              <div className="space-y-6">
                {currentSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.number}
                      className="group relative rounded-xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl overflow-hidden hover:border-zinc-700 transition-all duration-300"
                    >
                      <div className={cn("absolute top-0 left-0 w-1 h-full bg-gradient-to-b", step.color.split(" ").slice(0, 2).join(" "))} />

                      <div className="p-6 pl-8">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex-shrink-0">
                            <div className={cn("w-12 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center border", step.color)}>
                              <Icon className="w-6 h-6" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                              <span className="text-xs font-mono text-zinc-500">STEP {step.number}</span>
                            </div>
                            <h3 className="text-xl font-bold text-white group-hover:text-[#00d4aa] transition-colors">
                              {step.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-zinc-400 leading-relaxed mb-4">
                          {step.description}
                        </p>

                        {"details" in step && step.details && (
                          <ul className="space-y-2">
                            {step.details.map((detail, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                                <CheckCircle2 className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {"code" in step && step.code && (
                          <div className="rounded-lg border border-zinc-800/60 bg-zinc-950/80 overflow-hidden">
                            <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800/60 bg-zinc-900/50">
                              <div className="flex items-center gap-2">
                                <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                                <span className="text-xs font-mono text-zinc-400">
                                  {activePath === "developer" ? "code.ts" : "example.sh"}
                                </span>
                              </div>
                              <button
                                onClick={() => handleCopy(step.code!, idx)}
                                className="text-zinc-500 hover:text-white transition-colors"
                              >
                                {copiedIndex === idx ? (
                                  <Check className="w-4 h-4 text-[#00d4aa]" />
                                ) : (
                                  <Copy className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                            <pre className="p-4 text-sm overflow-x-auto">
                              <code className="text-zinc-300 font-mono whitespace-pre">{step.code}</code>
                            </pre>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="whats-next" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#00d4aa]" />
                What's Next?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activePath === "customer" ? (
                  <>
                    <Link href="/docs/booking" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-[#00d4aa]/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <MessageSquare className="w-5 h-5 text-[#00d4aa]" />
                        <h3 className="font-semibold text-white group-hover:text-[#00d4aa] transition-colors">Booking Guide</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Learn how to book a repair service in detail.</p>
                    </Link>
                    <Link href="/docs/warranty" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-purple-500/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">Warranty Policy</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Understand our 2-month hardware warranty.</p>
                    </Link>
                    <Link href="/docs/services" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-blue-500/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <Wrench className="w-5 h-5 text-blue-400" />
                        <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">All Services</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Explore our full range of repair services.</p>
                    </Link>
                    <Link href="/docs/support" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-orange-500/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <Phone className="w-5 h-5 text-orange-400" />
                        <h3 className="font-semibold text-white group-hover:text-orange-400 transition-colors">24/7 Support</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Contact us anytime via WhatsApp.</p>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/docs/api" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-blue-500/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <Code2 className="w-5 h-5 text-blue-400" />
                        <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">API Reference</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Complete API documentation with examples.</p>
                    </Link>
                    <Link href="/docs/api/auth" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-purple-500/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <Key className="w-5 h-5 text-purple-400" />
                        <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">Authentication</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Learn about API keys and OAuth flows.</p>
                    </Link>
                    <Link href="/docs/api/endpoints" className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-[#00d4aa]/30 transition-all">
                      <div className="flex items-center gap-3 mb-2">
                        <FileText className="w-5 h-5 text-[#00d4aa]" />
                        <h3 className="font-semibold text-white group-hover:text-[#00d4aa] transition-colors">Endpoints</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Explore all available API endpoints.</p>
                    </Link>
                    <a
                      href="https://github.com/rizelwinhaner"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-5 rounded-xl border border-zinc-800/60 bg-zinc-900/40 hover:border-orange-500/30 transition-all"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <Github className="w-5 h-5 text-orange-400" />
                        <h3 className="font-semibold text-white group-hover:text-orange-400 transition-colors">GitHub Repo</h3>
                      </div>
                      <p className="text-sm text-zinc-400">Check out our SDK source code.</p>
                    </a>
                  </>
                )}
              </div>
            </section>

<section className="mb-12">
  <div className="p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
    <h3 className="text-2xl font-bold text-white mb-3">
      {activePath === "customer" ? "Ready to Get Started?" : "Ready to Build?"}
    </h3>
    <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
      {activePath === "customer"
        ? "Contact our 24/7 support team now. Average response time: 8 minutes."
        : "Start integrating Riz.Net's powerful APIs into your application today."}
    </p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      {activePath === "customer" ? (
        <>
          <a
            href="https://wa.me/6282257660240"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#00d4aa] hover:bg-[#00b894] text-white font-medium transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Chat on WhatsApp
          </a>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
          >
            View Services <ArrowRight className="w-4 h-4" />
          </Link>
        </>
      ) : (
        <>
          <Link
            href="/docs/api"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors"
          >
            <Code2 className="w-4 h-4" />
            Explore API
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
        </>
      )}
    </div>
  </div>
</section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link 
                href="/docs" 
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Introduction</div>
                </div>
              </Link>

              <Link 
                href="/docs/booking" 
                className="flex items-center gap-2 text-[#00d4aa] hover:text-[#00b894] font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Booking a Service</div>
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
                <Star className="w-4 h-4 text-[#00d4aa] fill-[#00d4aa]" />
                <span className="text-sm font-semibold text-white">4.9/5 Rating</span>
              </div>
              <p className="text-xs text-zinc-500">Based on 87 customer reviews</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}