"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Smartphone, Monitor, Battery, Cpu, Droplets, Shield,
  AlertCircle, Info, ChevronRight, Sparkles, BookOpen, Star,
  Zap, CheckCircle2, XCircle, Clock, MapPin, MessageSquare,
  Phone, ExternalLink, Wrench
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
      { title: "Smartphone Repair", href: "/docs/services/smartphone", active: true },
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
  { title: "Available Repairs", id: "available-repairs" },
  { title: "Micro-Soldering", id: "micro-soldering" },
  { title: "Supported Brands", id: "brands" },
  { title: "Pricing Guide", id: "pricing" },
  { title: "FAQ", id: "faq" },
];

export default function SmartphoneClient() {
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
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs/services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Smartphone</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-500/20">
                <Smartphone className="w-3 h-3 mr-1" /> Hardware Specialist
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Smartphone Repair Services
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Expert micro-soldering and component-level repair for all major brands. 
                We fix what others can't, using OEM-grade parts and ESD-safe workstations.
              </p>
            </div>

            <section id="available-repairs" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Available Repairs</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { 
                    title: "Screen & LCD Replacement", 
                    desc: "Original and high-quality aftermarket screens. Includes calibration and water-resistance seal restoration.", 
                    price: "Rp 350K - 2.5M", 
                    time: "1-2 Hours" 
                  },
                  { 
                    title: "Battery Replacement", 
                    desc: "Fix swelling, rapid drain, and shutdown issues. We use cells with 100% health capacity and proper BMS transfer.", 
                    price: "Rp 150K - 450K", 
                    time: "45 Mins" 
                  },
                  { 
                    title: "IC & Motherboard Repair", 
                    desc: "Advanced micro-soldering for dead phones, no-charge, no-signal, and baseband IC issues. Requires 2-3 days.", 
                    price: "Rp 500K - 1.5M", 
                    time: "2-3 Days" 
                  },
                  { 
                    title: "Water Damage Recovery", 
                    desc: "Ultrasonic cleaning and component replacement. Success rate depends on corrosion level. Free diagnosis.", 
                    price: "Rp 200K+", 
                    time: "1-3 Days" 
                  },
                ].map((service, idx) => (
                  <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60 hover:border-[#00d4aa]/30 transition-all group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-lg bg-[#00d4aa]/10 flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-[#00d4aa]" />
                        </div>
                        <Badge variant="outline" className="border-zinc-700 text-xs">{service.time}</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00d4aa] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mb-4 leading-relaxed">{service.desc}</p>
                      <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                        <span className="text-xs text-zinc-500">Starting from</span>
                        <span className="text-[#00d4aa] font-bold">{service.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="micro-soldering" className="mb-16 scroll-mt-24">
              <div className="flex gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-8">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-200 font-medium mb-1">Micro-Soldering Capability</p>
                  <p className="text-sm text-blue-300/80">
                    Our workshop is equipped with JBC soldering stations, microscope setups, and DC power supplies 
                    for precise component-level diagnostics and repair.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Wrench, title: "ESD-Safe Workstation", desc: "Anti-static mats and wrist straps to protect sensitive components" },
                  { icon: Monitor, title: "Microscope Inspection", desc: "10x-40x magnification for precise soldering work" },
                  { icon: Zap, title: "Advanced Diagnostics", desc: "Thermal cameras and multimeters for accurate fault finding" },
                ].map((item, idx) => (
                  <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60">
                    <CardContent className="p-5">
                      <item.icon className="w-8 h-8 text-[#00d4aa] mb-3" />
                      <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-zinc-400">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="brands" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Supported Brands</h2>
              <div className="flex flex-wrap gap-2">
                {["iPhone", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme", "OnePlus", "Google Pixel", "ASUS", "Huawei"].map((brand) => (
                  <Badge key={brand} variant="outline" className="border-zinc-700 text-zinc-300 px-4 py-2">
                    {brand}
                  </Badge>
                ))}
              </div>
            </section>

            <section id="pricing" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Pricing Guide</h2>
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300">Service Type</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Price Range</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Warranty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    <tr>
                      <td className="p-4 text-zinc-400">Screen Replacement</td>
                      <td className="p-4 text-[#00d4aa]">Rp 350K - 2.5M</td>
                      <td className="p-4 text-zinc-400">60 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Battery Replacement</td>
                      <td className="p-4 text-[#00d4aa]">Rp 150K - 450K</td>
                      <td className="p-4 text-zinc-400">60 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Charging Port</td>
                      <td className="p-4 text-[#00d4aa]">Rp 200K - 600K</td>
                      <td className="p-4 text-zinc-400">60 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">IC Repair</td>
                      <td className="p-4 text-[#00d4aa]">Rp 500K - 1.5M</td>
                      <td className="p-4 text-zinc-400">90 days</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="faq" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {[
                  { q: "How long does screen replacement take?", a: "Most screen replacements are completed within 1-2 hours. We keep common models in stock for immediate service." },
                  { q: "Will I lose my data during repair?", a: "For screen and battery replacements, your data remains safe. For motherboard repairs, we recommend backup. We offer free basic data backup service." },
                  { q: "Do you use original parts?", a: "We use OEM-grade parts that match original specifications. For some models, we offer both original and high-quality aftermarket options." },
                  { q: "What if the issue persists after repair?", a: "All repairs come with warranty. If the same issue occurs within the warranty period, we'll fix it for free." },
                ].map((faq, idx) => (
                  <div key={idx} className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 overflow-hidden">
                    <div className="p-5 border-b border-zinc-800/60 bg-zinc-900/60">
                      <h3 className="font-semibold text-white flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-[#00d4aa]" /> {faq.q}
                      </h3>
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Need Smartphone Repair?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Contact our technicians now for free consultation. Average diagnosis time: 15 minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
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
                    href="/docs/booking"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/services"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">All Services</div>
                </div>
              </Link>
              <Link
                href="/docs/services/laptop"
                className="flex items-center gap-2 text-[#00d4aa] hover:text-[#00b894] font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Laptop & PC Repair</div>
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

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">24/7 Support</span>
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