"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, Copy, Check,
  Smartphone, Laptop, Wifi, Battery, Thermometer, Zap,
  AlertTriangle, AlertCircle, Info, ChevronDown,
  Sparkles, Wrench, Shield, CheckCircle2, XCircle,
  MessageSquare, Phone, ExternalLink, Power, MonitorSpeaker,
  HardDrive, Cpu, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const issuesData = [
  {
    category: "smartphone",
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
    category: "smartphone",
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
    category: "smartphone",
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
  {
    category: "laptop",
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
    category: "laptop",
    id: "l2",
    title: "Overheating & Loud Fan Noise",
    severity: "high",
    cause: "Dust accumulation, dried thermal paste, or blocked vents.",
    solution: [
      "Clean the air vents with compressed air.",
      "Use a laptop cooling pad.",
      "If temps exceed 90°C under load, the thermal paste needs to be repasted.",
    ],
  },
  {
    category: "laptop",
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
  {
    category: "network",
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
    category: "network",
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
];

const categories = [
  { id: "all", label: "All Issues", icon: Search },
  { id: "smartphone", label: "Smartphone", icon: Smartphone },
  { id: "laptop", label: "Laptop & PC", icon: Laptop },
  { id: "network", label: "Network", icon: Wifi },
];

export default function TroubleshootingClient() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIssue, setOpenIssue] = useState<string | null>(null);

  const filteredIssues = useMemo(() => {
    return issuesData.filter((issue) => {
      const matchesCategory = activeCategory === "all" || issue.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.cause.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "high": return "bg-orange-500/10 text-orange-400 border-orange-500/20";
      case "medium": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default: return "bg-zinc-500/10 text-zinc-400 border-zinc-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">

      <section className="relative py-20 overflow-hidden border-b border-zinc-800/60">
        <div className="absolute inset-0 bg-gradient-to-b from-[#00d4aa]/5 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d4aa]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent leading-tight">
            Troubleshooting Center
          </h1>
          
          <p className="text-xl text-zinc-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Solve common tech issues in minutes. Search for your problem below or browse by category.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <Input
              placeholder="What issue are you experiencing? (e.g., 'overheating', 'no internet')"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 bg-zinc-900/50 border-zinc-800 text-lg rounded-xl focus:ring-2 focus:ring-[#00d4aa]/50"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all border",
                    activeCategory === cat.id
                      ? "bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/30"
                      : "bg-zinc-900/40 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="flex-1 py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">
              {searchQuery ? `Results for "${searchQuery}"` : "Common Issues"}
            </h2>
            <span className="text-sm text-zinc-500">
              {filteredIssues.length} {filteredIssues.length === 1 ? "issue" : "issues"} found
            </span>
          </div>

          {filteredIssues.length > 0 ? (
            <div className="space-y-4">
              {filteredIssues.map((issue) => {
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
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <Badge className={cn("text-xs border flex-shrink-0", getSeverityStyle(issue.severity))}>
                          {issue.severity.toUpperCase()}
                        </Badge>
                        <span className="font-semibold text-white truncate">{issue.title}</span>
                      </div>
                      <ChevronDown className={cn("w-5 h-5 text-zinc-500 transition-transform duration-300 flex-shrink-0 ml-4", isOpen && "rotate-180")} />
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
          ) : (
            <div className="text-center py-16">
              <Search className="w-12 h-12 mx-auto mb-4 text-zinc-700" />
              <h3 className="text-xl font-semibold text-zinc-300 mb-2">No issues found</h3>
              <p className="text-zinc-500 mb-6">Try adjusting your search or category filter.</p>
              <Button onClick={() => { setSearchQuery(""); setActiveCategory("all"); }} variant="outline" className="border-zinc-700">
                <RefreshCw className="w-4 h-4 mr-2" /> Reset Filters
              </Button>
            </div>
          )}

          <section className="mt-20 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-400" />
              When to Stop DIY & Call a Pro
            </h2>
            
            <div className="p-6 rounded-xl bg-red-500/5 border border-red-500/20 mb-6">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Stop Immediately If:</h3>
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
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
                >
                  View Repair Services <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}