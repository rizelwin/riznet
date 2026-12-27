"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, Wrench, Shield, Code2, LifeBuoy,
  ChevronRight, Copy, Check, Home, Terminal,
  ArrowRight, Sparkles, AlertCircle, Info, Smartphone,
  Laptop, Database, Github, MapPin, Phone, Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navigation = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs", active: true },
      { title: "Quick Start", href: "/docs/quick-start" },
      { title: "Booking a Service", href: "/doc/booking" },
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
  { title: "Welcome to Riz.Net", id: "welcome" },
  { title: "Our Core Services", id: "services" },
  { title: "Developer API", id: "api" },
  { title: "Warranty & Guarantee", id: "warranty" },
  { title: "Contact & Support", id: "contact" },
];

export default function DocClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
              <Link href="/docs" className="text-white font-medium">Docs</Link>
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
          <ScrollArea className="h-full py-8 px-4">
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
          </ScrollArea>
        </aside>

        <main className="flex-1 min-w-0 px-6 py-12 lg:px-12">
          <div className="max-w-3xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Documentation</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                <Sparkles className="w-3 h-3 mr-1" /> Enterprise Grade
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Welcome to Riz.Net Docs
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Comprehensive documentation for our professional repair services, developer API, and technical guides. 
                Built by <span className="text-white font-medium">Rizelwinhaner</span>, ATEI-Certified Electronics Technician.
              </p>
              
              <div className="flex items-center gap-4 mt-6">
                <Badge variant="outline" className="border-zinc-700 text-zinc-300 gap-1">
                  <Star className="w-3 h-3 fill-[#00d4aa] text-[#00d4aa]" /> 4.9/5 (87 Reviews)
                </Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">
                  Professional • Trusted • 24/7
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
              <Link href="/docs/services" className="group relative p-6 rounded-xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl hover:border-[#00d4aa]/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00d4aa]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Wrench className="w-8 h-8 text-[#00d4aa] mb-4 relative z-10" />
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00d4aa] transition-colors relative z-10">Our Services</h3>
                <p className="text-sm text-zinc-400 relative z-10">Smartphone, Laptop, and PC repair with 2-month warranty.</p>
              </Link>
              <Link href="/docs/api" className="group relative p-6 rounded-xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Code2 className="w-8 h-8 text-blue-400 mb-4 relative z-10" />
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors relative z-10">API Reference</h3>
                <p className="text-sm text-zinc-400 relative z-10">Integrate with our tracking and booking systems.</p>
              </Link>
              <Link href="/docs/warranty" className="group relative p-6 rounded-xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Shield className="w-8 h-8 text-purple-400 mb-4 relative z-10" />
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors relative z-10">Warranty Policy</h3>
                <p className="text-sm text-zinc-400 relative z-10">Learn about our 2-month hardware warranty and data privacy.</p>
              </Link>
              <Link href="/docs/support" className="group relative p-6 rounded-xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <LifeBuoy className="w-8 h-8 text-orange-400 mb-4 relative z-10" />
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors relative z-10">24/7 Support</h3>
                <p className="text-sm text-zinc-400 relative z-10">Get instant help via WhatsApp or book an on-site visit.</p>
              </Link>
            </div>

            <article className="prose prose-invert max-w-none">
              <section id="welcome" className="mb-16 scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Home className="w-6 h-6 text-[#00d4aa]" /> About Riz.Net
                </h2>
                <p className="text-zinc-300 leading-relaxed mb-4">
                  Riz.Net (CV Rizelwinhaner Teknologi) is a certified technical service provider specializing in 
                  electronics repair, data recovery, and AI support. We serve Jakarta and Depok with a 15km radius, 
                  offering both workshop and on-site services.
                </p>
                
                <div className="flex gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 my-6">
                  <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-200 font-medium mb-1">Free Data Backup</p>
                    <p className="text-sm text-blue-300/80">
                      All repairs include free basic data backup. Your data is stored on encrypted drives and automatically deleted after 7 days for your privacy.
                    </p>
                  </div>
                </div>
              </section>

              <section id="services" className="mb-16 scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Wrench className="w-6 h-6 text-[#00d4aa]" /> Core Services
                </h2>
                <p className="text-zinc-300 leading-relaxed mb-6">
                  We provide 24-hour electronic repair services with an average response time of 8 minutes via WhatsApp. 
                  90% of cases are completed within 1-2 hours.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800/60">
                    <Smartphone className="w-6 h-6 text-green-400 mb-2" />
                    <h4 className="font-semibold text-white text-sm">Smartphone</h4>
                    <p className="text-xs text-zinc-500 mt-1">Screen, battery, IC, and motherboard repair.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800/60">
                    <Laptop className="w-6 h-6 text-blue-400 mb-2" />
                    <h4 className="font-semibold text-white text-sm">Laptop & PC</h4>
                    <p className="text-xs text-zinc-500 mt-1">Thermal paste, keyboard, SSD upgrades, and OS issues.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800/60">
                    <Database className="w-6 h-6 text-purple-400 mb-2" />
                    <h4 className="font-semibold text-white text-sm">Data Recovery</h4>
                    <p className="text-xs text-zinc-500 mt-1">Recover lost data from corrupted drives or formatted devices.</p>
                  </div>
                </div>
              </section>

              <section id="api" className="mb-16 scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Code2 className="w-6 h-6 text-[#00d4aa]" /> Developer API
                </h2>
                <p className="text-zinc-300 leading-relaxed mb-6">
                  Track your repair status or integrate our services into your own applications using the Riz.Net API.
                </p>
                
                <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden my-6 shadow-2xl shadow-black/20">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800/60 bg-zinc-900/80">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-zinc-500" />
                      <span className="text-xs font-mono text-zinc-400">track-repair.ts</span>
                    </div>
                    <button 
                      onClick={() => handleCopy("curl -X GET https://api.riznet.id/v1/track/12345")}
                      className="text-zinc-500 hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#00d4aa]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <pre className="p-4 text-sm overflow-x-auto">
                    <code className="text-zinc-300 font-mono">
                      <span className="text-purple-400">curl</span> -X GET \<br/>
                      &nbsp;&nbsp;<span className="text-green-400">"https://api.riznet.id/v1/track/12345"</span> \<br/>
                      &nbsp;&nbsp;-H <span className="text-green-400">"Authorization: Bearer YOUR_API_KEY"</span>
                    </code>
                  </pre>
                </div>
              </section>

              <section id="warranty" className="mb-16 scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-[#00d4aa]" /> Warranty & Guarantee
                </h2>
                
                <div className="flex gap-3 p-4 rounded-lg bg-[#00d4aa]/10 border border-[#00d4aa]/20 my-6">
                  <Check className="w-5 h-5 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-[#00d4aa] font-medium mb-1">2-Month Hardware Warranty</p>
                    <p className="text-sm text-zinc-300/80">
                      We guarantee our repair work. If the same issue occurs within 60 days, we will fix it for free.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20 my-6">
                  <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-orange-200 font-medium mb-1">On-Site Service Fees</p>
                    <p className="text-sm text-orange-300/80">
                      On-site service is available in Jakarta and Depok. Please note that transport fees apply for visits outside our workshop.
                    </p>
                  </div>
                </div>
              </section>

              <section id="contact" className="mb-16 scroll-mt-24">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <LifeBuoy className="w-6 h-6 text-[#00d4aa]" /> Contact & Support
                </h2>
                <p className="text-zinc-300 leading-relaxed mb-6">
                  Our team is available 24/7 to assist you. Reach out via WhatsApp for instant consultation.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800/60 flex items-start gap-3">
                    <Phone className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white">WhatsApp 24/7</p>
                      <a href="https://wa.me/6282257660240" className="text-sm text-[#00d4aa] hover:underline">
                        +62 822-5766-0240
                      </a>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800/60 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-red-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white">Workshop Address</p>
                      <p className="text-sm text-zinc-400">Jl. Melati No.10, Jakarta Pusat, 10110</p>
                    </div>
                  </div>
                </div>
              </section>
            </article>

            <div className="mt-16 pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <div></div>
              <Link href="/docs/quick-start" className="flex items-center gap-2 text-[#00d4aa] hover:underline font-medium">
                Next: Quick Start Guide <ArrowRight className="w-4 h-4" />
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
            
            <Separator className="my-6 bg-zinc-800/60" />
            
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Resources</h4>
              <a href="https://github.com/rizelwinhaner" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://wa.me/6282257660240" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" /> WhatsApp Support
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}