"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Smartphone, Laptop, Wifi, Battery, Thermometer, Zap,
  AlertTriangle, AlertCircle, Info, ChevronRight, ChevronDown,
  Sparkles, Star, Wrench, Shield, CheckCircle2, XCircle,
  MessageSquare, Phone, ExternalLink, Power, MonitorSpeaker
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
      { title: "Endpoints", href: "/docs/api/endpoints" },
    ],
  },
  {
    title: "Support & Policy",
    items: [
      { title: "Warranty Policy", href: "/docs/warranty" },
      { title: "24/7 Support", href: "/docs/support" },
      { title: "Troubleshooting", href: "/docs/troubleshooting", active: true },
    ],
  },
];

const tocItems = [
  { title: "Device Diagnostics", id: "diagnostics" },
  { title: "Smartphone Issues", id: "smartphone" },
  { title: "Laptop Issues", id: "laptop" },
  { title: "Network Issues", id: "network" },
  { title: "When to Seek Help", id: "professional-help" },
];

const issuesData = {
  smartphone: [
    {
      id: "s1",
      title: "Device won't turn on / Stuck on logo",
      severity: "high",
      cause: "System crash, depleted battery, or failed OS update.",
      solution: [
        "Perform a Force Restart: Hold Power + Volume Down for 10-15 seconds.",
        "Charge the device for at least 30 minutes using a known working cable.",
        "Boot into Recovery Mode and wipe cache partition (Android) or restore via iTunes (iPhone).",
      ],
    },
    {
      id: "s2",
      title: "Battery drains extremely fast",
      severity: "medium",
      cause: "Degraded battery health, rogue background apps, or poor signal.",
      solution: [
        "Check Battery Health in settings. If below 80%, schedule a battery replacement.",
        "Disable Background App Refresh for unused apps.",
        "Reduce screen brightness and turn off 5G if signal is weak.",
      ],
    },
    {
      id: "s3",
      title: "Overheating during use or charging",
      severity: "medium",
      cause: "Heavy gaming, thick case trapping heat, or fast charging.",
      solution: [
        "Remove the phone case while charging.",
        "Avoid using the device while fast-charging.",
        "Close heavy background apps. If persistent, thermal pads inside may need replacement.",
      ],
    },
  ],
  laptop: [
    {
      id: "l1",
      title: "Laptop is slow / Freezing",
      severity: "medium",
      cause: "High RAM usage, HDD bottleneck, or malware.",
      solution: [
        "Check Task Manager (Ctrl+Shift+Esc) for high CPU/RAM usage.",
        "Disable startup apps that you don't need.",
        "If using an HDD, upgrade to an SSD for a massive performance boost.",
      ],
    },
    {
      id: "l2",
      title: "Overheating & Loud Fan Noise",
      severity: "high",
      cause: "Dust accumulation, dried thermal paste, or blocked vents.",
      solution: [
        "Clean the air vents with compressed air.",
        "Use a laptop cooling pad.",
        "If temps exceed 90°C under load, the thermal paste needs to be repasted (Professional service recommended).",
      ],
    },
    {
      id: "l3",
      title: "Blue Screen of Death (BSOD)",
      severity: "critical",
      cause: "Driver conflict, RAM failure, or corrupted system files.",
      solution: [
        "Note the error code (e.g., CRITICAL_PROCESS_DIED).",
        "Run Windows Memory Diagnostic and `sfc /scannow` in CMD.",
        "Update or rollback recent drivers. If persistent, backup data and reinstall OS.",
      ],
    },
  ],
  network: [
    {
      id: "n1",
      title: "WiFi connected but no internet",
      severity: "medium",
      cause: "DNS issue, router glitch, or ISP outage.",
      solution: [
        "Restart your router and modem (unplug for 30 seconds).",
        "Change DNS to Cloudflare (1.1.1.1) or Google (8.8.8.8).",
        "Run Network Troubleshooter in Windows Settings.",
      ],
    },
    {
      id: "n2",
      title: "Slow internet speed",
      severity: "low",
      cause: "Congested channel, distance from router, or background downloads.",
      solution: [
        "Move closer to the router or use a 5GHz band.",
        "Pause background downloads/updates.",
        "Use an Ethernet cable for a stable, high-speed connection.",
      ],
    },
  ],
};

export default function TroubleshootingClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"smartphone" | "laptop" | "network">("smartphone");
  const [openIssue, setOpenIssue] = useState<string | null>("s1");

  const currentIssues = issuesData[activeCategory];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "high": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "medium": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default: return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    }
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
              <Link href="/docs/api" className="text-zinc-400 hover:text-white transition-colors">API</Link>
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
                            ? "bg-orange-500/10 text-orange-400 border border-orange-500/20 font-medium"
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
              <span className="text-zinc-300">Troubleshooting</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-orange-500/10 text-orange-400 border-orange-500/20">
                <Wrench className="w-3 h-3 mr-1"/> DIY Fixes
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Troubleshooting Guide
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Try these quick diagnostic steps before booking a service. Many common issues 
                can be resolved in minutes without professional help.
              </p>
            </div>

            <section id="diagnostics" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MonitorSpeaker className="w-6 h-6 text-orange-400" />
                Select Your Device
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { id: "smartphone", icon: Smartphone, label: "Smartphone", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/30" },
                  { id: "laptop", icon: Laptop, label: "Laptop & PC", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/30" },
                  { id: "network", icon: Wifi, label: "Network / WiFi", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/30" },
                ].map((device) => (
                  <button
                    key={device.id}
                    onClick={() => { setActiveCategory(device.id as any); setOpenIssue(null); }}
                    className={cn(
                      "p-5 rounded-xl border backdrop-blur-xl transition-all duration-300 flex flex-col items-center gap-3 text-center",
                      activeCategory === device.id
                        ? `${device.bg} ${device.border} scale-[1.02]`
                        : "bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700"
                    )}
                  >
                    <device.icon className={cn("w-8 h-8", activeCategory === device.id ? device.color : "text-zinc-500")} />
                    <span className={cn("font-semibold", activeCategory === device.id ? "text-white" : "text-zinc-400")}>
                      {device.label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {currentIssues.map((issue) => {
                  const isOpen = openIssue === issue.id;
                  return (
                    <div 
                      key={issue.id} 
                      className={cn(
                        "rounded-xl border overflow-hidden transition-all duration-300",
                        isOpen ? "border-zinc-700 bg-zinc-900/60" : "border-zinc-800/60 bg-zinc-900/40"
                      )}
                    >
                      <button
                        onClick={() => setOpenIssue(isOpen ? null : issue.id)}
                        className="w-full flex items-center justify-between p-5 text-left"
                      >
                        <div className="flex items-center gap-4">
                          <Badge className={cn("text-xs border", getSeverityColor(issue.severity))}>
                            {issue.severity.toUpperCase()}
                          </Badge>
                          <span className="font-semibold text-white">{issue.title}</span>
                        </div>
                        <ChevronDown className={cn("w-5 h-5 text-zinc-500 transition-transform duration-300", isOpen && "rotate-180")} />
                      </button>
                      
                      {isOpen && (
                        <div className="px-5 pb-5 pt-0 border-t border-zinc-800/60">
                          <div className="mt-4 mb-4">
                            <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Root Cause</div>
                            <p className="text-sm text-zinc-400 bg-zinc-950/50 p-3 rounded-lg border border-zinc-800/60">
                              {issue.cause}
                            </p>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#00d4aa] uppercase tracking-wider mb-2 flex items-center gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Recommended Solutions
                            </div>
                            <ul className="space-y-2">
                              {issue.solution.map((sol, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#00d4aa]/10 text-[#00d4aa] flex items-center justify-center text-xs font-bold mt-0.5">
                                    {idx + 1}
                                  </span>
                                  <span>{sol}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="professional-help" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                When to Seek Professional Help
              </h2>
              
              <div className="p-6 rounded-xl bg-red-500/5 border border-red-500/20 mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">Stop DIY Immediately If:</h3>
                    <p className="text-sm text-zinc-400">
                      Attempting to fix these issues yourself can cause permanent damage, void warranties, or pose safety risks.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { icon: Battery, text: "Swollen or leaking battery (Fire hazard)" },
                    { icon: Zap, text: "Water or liquid damage (Short circuit risk)" },
                    { icon: Thermometer, text: "Device burning hot or smelling like smoke" },
                    { icon: MonitorSpeaker, text: "Cracked screen with glass shards" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 rounded-lg bg-zinc-950/50 border border-zinc-800/60">
                      <item.icon className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <span className="text-sm text-zinc-300">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">DIY Didn't Work?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  If your issue persists after trying these steps, our ATEI-Certified technicians are ready to help. 
                  Free diagnosis and consultation included.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://wa.me/6282257660240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#00d4aa] hover:bg-[#00b894] text-white font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chat with Technician
                  </a>
                  <Link
                    href="/docs/booking"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
                  >
                    Book Repair <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/warranty"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Warranty Policy</div>
                </div>
              </Link>
              <Link
                href="/docs/api"
                className="flex items-center gap-2 text-orange-400 hover:text-orange-300 font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">API Overview</div>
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
                <Shield className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-semibold text-white">Safety First</span>
              </div>
              <p className="text-xs text-zinc-500">
                Always power off devices before attempting physical inspections.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">Need Expert Help?</span>
              </div>
              <p className="text-xs text-zinc-500 mb-2">+62 822-5766-0240</p>
              <a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#00d4aa] hover:bg-[#00b894] text-white text-xs font-medium transition-colors"
              >
                <MessageSquare className="w-3 h-3" />
                Chat Now
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}