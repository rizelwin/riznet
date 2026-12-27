"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  HardDrive, Shield, Lock, FileSearch, Smartphone, Database,
  AlertCircle, Info, ChevronRight, Sparkles, Star,
  Zap, CheckCircle2, XCircle, Clock, MessageSquare, Phone,
  ExternalLink, Cpu, Usb, Disc, Server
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
      { title: "Data Recovery", href: "/docs/services/data-recovery", active: true },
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
  { title: "Recovery Types", id: "recovery-types" },
  { title: "Privacy & Security", id: "privacy" },
  { title: "Supported Media", id: "media" },
  { title: "Recovery Process", id: "process" },
  { title: "Pricing Policy", id: "pricing" },
];

export default function DataRecoveryClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText("+6282257660240");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
                            ? "bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium"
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
              <Link href="/docs/services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Data Recovery</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-purple-500/10 text-purple-400 border-purple-500/20">
                <Shield className="w-3 h-3 mr-1" /> High Security & Confidential
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Professional Data Recovery
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Recover lost photos, documents, and databases from damaged drives, formatted devices, 
                and dead smartphones. Your privacy is guaranteed with our encrypted, isolated recovery environment.
              </p>
            </div>

            <section id="recovery-types" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Recovery Types</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    icon: FileSearch,
                    title: "Logical Recovery",
                    desc: "Deleted files, formatted partitions, corrupted file systems, and accidental OS overwrites.",
                    success: "95% Success Rate",
                    time: "2-6 Hours"
                  },
                  {
                    icon: HardDrive,
                    title: "Physical Recovery",
                    desc: "Dead drives, clicking sounds, water damage, and PCB failures. Requires cleanroom extraction.",
                    success: "60-80% Success Rate",
                    time: "3-7 Days"
                  },
                  {
                    icon: Smartphone,
                    title: "Mobile Data Recovery",
                    desc: "WhatsApp chats, deleted photos, contacts, and messages from dead or broken smartphones.",
                    success: "85% Success Rate",
                    time: "1-3 Days"
                  },
                  {
                    icon: Database,
                    title: "Database & Server",
                    desc: "SQL database corruption, RAID array failures, and enterprise server data extraction.",
                    success: "Custom Evaluation",
                    time: "5-14 Days"
                  },
                ].map((service, idx) => (
                  <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60 hover:border-purple-500/30 transition-all group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                          <service.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        <Badge variant="outline" className="border-zinc-700 text-xs">{service.time}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{service.desc}</p>
                      <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                        <span className="text-xs text-zinc-500">Success Rate</span>
                        <span className="text-purple-400 font-bold text-sm">{service.success}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="privacy" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Lock className="w-6 h-6 text-purple-400" />
                Privacy & Security Guarantee
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Card className="bg-purple-500/5 border-purple-500/20">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-purple-400" /> Our Privacy Protocol
                    </h3>
                    <ul className="space-y-2">
                      {[
                        "Isolated offline recovery network (no internet)",
                        "AES-256 encrypted storage for recovered data",
                        "Automatic data wiping 7 days after handover",
                        "Strict NDA available for corporate clients",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" /> {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-orange-500/5 border-orange-500/20">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-orange-400" /> No Fix, No Fee
                    </h3>
                    <p className="text-sm text-zinc-400 mb-3">
                      If we cannot recover your data, <strong className="text-white">you don't pay a single rupiah</strong>. 
                      We provide a free diagnostic report first.
                    </p>
                    <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                      <p className="text-xs text-orange-200">
                        <strong>Note:</strong> Physically damaged drives (clicking sounds) require cleanroom extraction and may incur a small evaluation fee.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section id="media" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Supported Media</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { icon: HardDrive, name: "HDD / SATA" },
                  { icon: Cpu, name: "NVMe / SSD" },
                  { icon: Usb, name: "Flash Drives" },
                  { icon: Disc, name: "SD / MicroSD" },
                  { icon: Smartphone, name: "iPhone / Android" },
                  { icon: Server, name: "RAID Arrays" },
                  { icon: Database, name: "SQL Databases" },
                  { icon: FileSearch, name: "Virtual Disks" },
                ].map((media, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 hover:border-purple-500/30 transition-all text-center">
                    <media.icon className="w-6 h-6 text-purple-400 mb-2" />
                    <span className="text-xs font-medium text-zinc-300">{media.name}</span>
                  </div>
                ))}
              </div>
            </section>

            <section id="process" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Recovery Process</h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-[#00d4aa]" />
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Free Diagnostic", desc: "We evaluate the media and determine the exact cause of data loss.", time: "2-4 Hours" },
                    { step: "2", title: "Quote & Approval", desc: "We provide a transparent quote. You only pay if we recover the data.", time: "Immediate" },
                    { step: "3", title: "Recovery Execution", desc: "Data is extracted in our isolated, secure environment.", time: "Varies" },
                    { step: "4", title: "Verification", desc: "You verify the recovered files before making any payment.", time: "30 Mins" },
                    { step: "5", title: "Secure Handover", desc: "Data is transferred to your new drive via encrypted connection.", time: "1 Hour" },
                  ].map((item, idx) => (
                    <div key={idx} className="relative pl-12">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-purple-500 border-4 border-zinc-950 flex items-center justify-center text-xs font-bold text-white">
                        {item.step}
                      </div>
                      <div className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-white">{item.title}</h3>
                          <Badge variant="outline" className="border-zinc-700 text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {item.time}
                          </Badge>
                        </div>
                        <p className="text-sm text-zinc-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="pricing" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Pricing Policy</h2>
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300">Service Type</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Starting Price</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Condition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    <tr>
                      <td className="p-4 text-zinc-400">Logical Recovery</td>
                      <td className="p-4 text-purple-400">Rp 300K</td>
                      <td className="p-4 text-zinc-400">Formatted / Deleted</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Mobile Data Recovery</td>
                      <td className="p-4 text-purple-400">Rp 400K</td>
                      <td className="p-4 text-zinc-400">Dead / Broken Phone</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Physical Recovery</td>
                      <td className="p-4 text-purple-400">Rp 1.5M</td>
                      <td className="p-4 text-zinc-400">Clicking / Not Detected</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">RAID / Server Recovery</td>
                      <td className="p-4 text-purple-400">Rp 3.0M</td>
                      <td className="p-4 text-zinc-400">Custom Evaluation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Lost Important Data?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Don't attempt DIY fixes on physically damaged drives. Contact our specialists now for a free diagnostic evaluation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://wa.me/6282257660240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#00d4aa] hover:bg-[#00b894] text-white font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Free Diagnostic
                  </a>
                  <Link
                    href="/docs/booking"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/30 text-white font-medium transition-colors"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/services/laptop"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Laptop & PC Repair</div>
                </div>
              </Link>
              <Link
                href="/docs/api"
                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium text-right group"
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
                <Shield className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-semibold text-white">NDA Available</span>
              </div>
              <p className="text-xs text-zinc-500">For corporate and sensitive data recovery requests.</p>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">Urgent Recovery?</span>
              </div>
              <p className="text-xs text-zinc-500 mb-2">+62 822-5766-0240</p>
              <Button
                onClick={handleCopyNumber}
                variant="outline"
                size="sm"
                className="w-full border-zinc-700 text-zinc-400 hover:text-white"
              >
                {copied ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                {copied ? "Copied" : "Copy Number"}
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}