"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Laptop, Monitor, Cpu, Thermometer, HardDrive, MemoryStick,
  Keyboard, Settings, Shield, AlertCircle, Info, ChevronRight,
  Sparkles, Star, Zap, CheckCircle2, XCircle, Clock,
  MessageSquare, Phone, ExternalLink, Wrench, Power, Wifi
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
      { title: "Laptop & PC", href: "/docs/services/laptop", active: true },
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
  { title: "Core Services", id: "core-services" },
  { title: "Thermal Solutions", id: "thermal" },
  { title: "Hardware Upgrades", id: "upgrades" },
  { title: "Software Services", id: "software" },
  { title: "Supported Brands", id: "brands" },
  { title: "Pricing", id: "pricing" },
];

export default function LaptopClient() {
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
              <Link href="/docs/services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Laptop & PC</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                <Laptop className="w-3 h-3 mr-1" /> Computer Specialist
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Laptop & PC Repair Services
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                From thermal throttling fixes to complete hardware upgrades. We service all brands 
                including MacBook, ASUS ROG, Lenovo Legion, and custom builds.
              </p>
            </div>

            <section id="core-services" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Core Services</h2>
              <div className="space-y-4">
                {[
                  {
                    icon: Thermometer,
                    title: "Thermal Paste & Cooling System",
                    desc: "Repasting with Honeywell PTM7950 or Thermal Grizzly Kryonaut. Includes fan cleaning and heatsink maintenance. Perfect for gaming laptops experiencing thermal throttling.",
                    price: "Rp 200K - 350K",
                    time: "1-2 Hours",
                    color: "text-orange-400"
                  },
                  {
                    icon: HardDrive,
                    title: "SSD & RAM Upgrades",
                    desc: "Boost your system speed. We supply Samsung, WD, and Crucial components with cloning service to migrate your OS seamlessly. Free data transfer included.",
                    price: "Rp 150K + Parts",
                    time: "2-3 Hours",
                    color: "text-purple-400"
                  },
                  {
                    icon: Keyboard,
                    title: "Keyboard & Hinge Replacement",
                    desc: "Fix broken keys, unresponsive trackpads, and loose screens. We source original OEM parts for major brands. Backlight keyboard available.",
                    price: "Rp 300K - 800K",
                    time: "1-3 Days",
                    color: "text-green-400"
                  },
                  {
                    icon: Settings,
                    title: "OS Installation & Optimization",
                    desc: "Clean install of Windows 11, Linux (Ubuntu/BlackArch), or macOS. Includes driver setup, bloatware removal, and performance optimization.",
                    price: "Rp 150K",
                    time: "2-4 Hours",
                    color: "text-blue-400"
                  },
                ].map((service, idx) => (
                  <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60 hover:border-blue-500/30 transition-all group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={cn("w-12 h-12 rounded-lg bg-zinc-800/60 flex items-center justify-center flex-shrink-0", service.color)}>
                          <service.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                              {service.title}
                            </h3>
                            <Badge variant="outline" className="border-zinc-700 text-xs flex-shrink-0 ml-2">
                              <Clock className="w-3 h-3 mr-1" />
                              {service.time}
                            </Badge>
                          </div>
                          <p className="text-sm text-zinc-400 mb-3 leading-relaxed">{service.desc}</p>
                          <div className="flex items-center justify-between pt-3 border-t border-zinc-800/60">
                            <span className="text-xs text-zinc-500">Service Fee</span>
                            <span className="text-blue-400 font-bold">{service.price}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="thermal" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Thermometer className="w-6 h-6 text-orange-400" />
                Thermal Solutions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white mb-3">Standard Repasting</h3>
                    <ul className="space-y-2 mb-4">
                      {[
                        "Arctic MX-4 or MX-6",
                        "Fan cleaning",
                        "Heatsink maintenance",
                        "Thermal pad replacement",
                      ].map((item, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-zinc-600 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="text-blue-400 font-bold">Rp 200K</div>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                      Premium Repasting
                      <Badge className="bg-orange-500/10 text-orange-400 text-xs">Best</Badge>
                    </h3>
                    <ul className="space-y-2 mb-4">
                      {[
                        "Honeywell PTM7950 / Kryonaut",
                        "Deep cleaning (full disassembly)",
                        "Fan lubrication",
                        "Temperature testing",
                      ].map((item, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="text-blue-400 font-bold">Rp 350K</div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <Info className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-orange-200 font-medium mb-1">Why Repasting Matters</p>
                  <p className="text-sm text-orange-300/80">
                    Factory thermal paste degrades over 1-2 years. Repasting can reduce temperatures by 10-20°C, 
                    preventing thermal throttling and extending your laptop's lifespan.
                  </p>
                </div>
              </div>
            </section>

            <section id="upgrades" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Cpu className="w-6 h-6 text-purple-400" />
                Hardware Upgrades
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: HardDrive,
                    title: "SSD Upgrade",
                    desc: "Upgrade from HDD to SSD or expand storage. We offer NVMe and SATA options from 256GB to 2TB.",
                    brands: ["Samsung 980/990 Pro", "WD Black SN850X", "Crucial P5 Plus", "Kingston KC3000"],
                    price: "From Rp 500K"
                  },
                  {
                    icon: MemoryStick,
                    title: "RAM Upgrade",
                    desc: "Increase multitasking performance. DDR4 and DDR5 options available. Dual-channel configuration recommended.",
                    brands: ["Corsair Vengeance", "G.Skill Ripjaws", "Kingston Fury", "Crucial Ballistix"],
                    price: "From Rp 400K"
                  },
                  {
                    icon: Power,
                    title: "Battery Replacement",
                    desc: "Original and high-quality replacement batteries. Includes calibration and health optimization.",
                    brands: ["OEM Original", "Green Cell", "J031 Compatible"],
                    price: "From Rp 350K"
                  },
                ].map((upgrade, idx) => (
                  <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                          <upgrade.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-1">{upgrade.title}</h3>
                          <p className="text-sm text-zinc-400">{upgrade.desc}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {upgrade.brands.map((brand, i) => (
                          <Badge key={i} variant="outline" className="border-zinc-700 text-xs">
                            {brand}
                          </Badge>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-zinc-800/60">
                        <span className="text-sm text-purple-400 font-semibold">{upgrade.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            <section id="software" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Settings className="w-6 h-6 text-blue-400" />
                Software Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Windows Installation", desc: "Clean install Windows 10/11 with drivers", price: "Rp 150K" },
                  { title: "Linux Installation", desc: "Ubuntu, Fedora, BlackArch, or custom distro", price: "Rp 150K" },
                  { title: "macOS Installation", desc: "Hackintosh setup for compatible hardware", price: "Rp 300K" },
                  { title: "Dual Boot Setup", desc: "Windows + Linux configuration", price: "Rp 250K" },
                  { title: "Virus Removal", desc: "Malware cleanup and system optimization", price: "Rp 200K" },
                  { title: "Data Migration", desc: "Transfer from old to new drive", price: "Rp 100K" },
                ].map((service, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60 flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-white text-sm mb-1">{service.title}</h4>
                      <p className="text-xs text-zinc-500">{service.desc}</p>
                    </div>
                    <span className="text-blue-400 font-semibold text-sm">{service.price}</span>
                  </div>
                ))}
              </div>
            </section>

            <section id="brands" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Supported Brands</h2>
              <div className="flex flex-wrap gap-2">
                {["ASUS", "ASUS ROG", "Lenovo", "Lenovo Legion", "HP", "Dell", "Acer", "MSI", "Apple MacBook", "Microsoft Surface", "Razer", "Alienware"].map((brand) => (
                  <Badge key={brand} variant="outline" className="border-zinc-700 text-zinc-300 px-4 py-2">
                    {brand}
                  </Badge>
                ))}
              </div>
            </section>

            <section id="pricing" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Service Pricing</h2>
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300">Service</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Price</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Warranty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    <tr>
                      <td className="p-4 text-zinc-400">Thermal Repasting</td>
                      <td className="p-4 text-blue-400">Rp 200K - 350K</td>
                      <td className="p-4 text-zinc-400">30 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">OS Installation</td>
                      <td className="p-4 text-blue-400">Rp 150K</td>
                      <td className="p-4 text-zinc-400">7 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Keyboard Replacement</td>
                      <td className="p-4 text-blue-400">Rp 300K - 800K</td>
                      <td className="p-4 text-zinc-400">60 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">SSD/RAM Installation</td>
                      <td className="p-4 text-blue-400">Rp 150K (labor)</td>
                      <td className="p-4 text-zinc-400">30 days</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Hardware Diagnostics</td>
                      <td className="p-4 text-blue-400">Rp 100K</td>
                      <td className="p-4 text-zinc-400">N/A</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Need Laptop Repair?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Get professional service for your laptop or PC. Free diagnosis and consultation.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://wa.me/6282257660240"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                  <Link
                    href="/docs/booking"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-blue-500/30 text-white font-medium transition-colors"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/services/smartphone"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Smartphone Repair</div>
                </div>
              </Link>
              <Link
                href="/docs/services/data-recovery"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Data Recovery</div>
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
                <Star className="w-4 h-4 text-blue-400 fill-blue-400" />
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