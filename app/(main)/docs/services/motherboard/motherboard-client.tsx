
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Cpu, CircuitBoard, Zap, Activity, Microscope, Wrench,
  Shield, AlertCircle, Info, ChevronRight, Sparkles, Star,
  Clock, MessageSquare, Phone, CheckCircle2, Power,
  Thermometer, HardDrive, Settings, Battery, Monitor,
  ShieldCheck, Bug, Cable, RefreshCw
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
      { title: "Motherboard Repair", href: "/docs/services/motherboard", active: true },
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
  { title: "Board Diagnostics", id: "diagnostics" },
  { title: "Component Repair", id: "components" },
  { title: "BIOS & Firmware", id: "firmware" },
  { title: "Supported Devices", id: "devices" },
  { title: "Repair Process", id: "process" },
  { title: "Pricing & Warranty", id: "pricing" },
];

const services = [
  {
    icon: Activity,
    title: "Motherboard Diagnostics",
    desc: "Comprehensive motherboard inspection using professional diagnostic tools. We identify short circuits, power rail failures, damaged components, and abnormal current consumption.",
    price: "Rp 100K - 150K",
    time: "1-3 Hours",
    color: "text-blue-400",
  },
  {
    icon: Microscope,
    title: "Microsoldering & IC Repair",
    desc: "Precision component-level repair for damaged ICs, MOSFETs, capacitors, resistors, and SMD components using professional soldering and hot-air equipment.",
    price: "Rp 250K - 800K",
    time: "1-3 Days",
    color: "text-purple-400",
  },
  {
    icon: Power,
    title: "Power Circuit Repair",
    desc: "Repair charging circuits, power management ICs, voltage regulators, DC input circuits, and motherboard power delivery problems.",
    price: "Rp 250K - 700K",
    time: "1-3 Days",
    color: "text-orange-400",
  },
  {
    icon: Settings,
    title: "BIOS & EC Firmware Repair",
    desc: "BIOS reprogramming, corrupted firmware recovery, EC firmware restoration, and compatible chip replacement when required.",
    price: "Rp 200K - 500K",
    time: "2-6 Hours",
    color: "text-green-400",
  },
  {
    icon: Thermometer,
    title: "Overheating & Short Circuit",
    desc: "Investigate overheating, abnormal power consumption, thermal damage, and shorted motherboard power rails.",
    price: "Rp 250K - 600K",
    time: "1-3 Days",
    color: "text-red-400",
  },
  {
    icon: Cable,
    title: "Port & Connector Repair",
    desc: "Repair or replace damaged DC jacks, USB ports, HDMI connectors, display connectors, and other motherboard connections.",
    price: "Rp 200K - 500K",
    time: "1-2 Days",
    color: "text-cyan-400",
  },
];

const componentRepairs = [
  {
    icon: Zap,
    title: "MOSFET & Power IC",
    desc: "Repair failed switching circuits, power regulators, and motherboard voltage delivery.",
    price: "From Rp 250K",
  },
  {
    icon: Cpu,
    title: "Chipset & Controller",
    desc: "Diagnose and repair compatible controller ICs, charging ICs, audio ICs, and related circuits.",
    price: "From Rp 350K",
  },
  {
    icon: Battery,
    title: "Charging Circuit",
    desc: "Fix charging failures, battery detection problems, and damaged charging controllers.",
    price: "From Rp 250K",
  },
  {
    icon: Monitor,
    title: "Display Circuit",
    desc: "Troubleshoot display output, backlight circuits, eDP connectors, and related components.",
    price: "From Rp 250K",
  },
  {
    icon: HardDrive,
    title: "Storage Controller",
    desc: "Diagnose storage detection failures and compatible controller or interface problems.",
    price: "From Rp 300K",
  },
  {
    icon: RefreshCw,
    title: "SMD Component Replacement",
    desc: "Replace damaged capacitors, resistors, diodes, inductors, and other surface-mounted components.",
    price: "From Rp 150K",
  },
];

const firmwareServices = [
  "BIOS chip programming",
  "Corrupted BIOS recovery",
  "BIOS password recovery (ownership verification required)",
  "EC firmware recovery",
  "Firmware compatibility verification",
  "BIOS chip replacement when necessary",
];

const brands = [
  "ASUS", "ASUS ROG", "Acer", "Predator",
  "Lenovo", "Legion", "HP", "Dell",
  "MSI", "Gigabyte", "ASRock", "Intel",
  "AMD", "Apple MacBook",
];

const repairProcess = [
  {
    number: "01",
    title: "Initial Inspection",
    desc: "We inspect the device, record its condition, and collect information about the reported symptoms.",
  },
  {
    number: "02",
    title: "Electrical Diagnostics",
    desc: "Technicians perform voltage measurements, current testing, and circuit inspection to identify the fault.",
  },
  {
    number: "03",
    title: "Repair Quotation",
    desc: "You receive the diagnosis, recommended repair, estimated cost, and turnaround time before work begins.",
  },
  {
    number: "04",
    title: "Component-Level Repair",
    desc: "After approval, we perform the necessary repair using suitable components and professional equipment.",
  },
  {
    number: "05",
    title: "Testing & Quality Control",
    desc: "The motherboard is tested for power stability, functionality, temperature, and relevant device features.",
  },
];

export default function MotherboardClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText("+6282257660240");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open("https://wa.me/6282257660240", "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">

      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden text-zinc-400 hover:text-white"
              aria-label="Toggle navigation"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center gap-3">
              <img src="/assets/logo.png" alt="Riz.Net" className="h-8 w-8" />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white leading-none">Riz.Net</span>
                <span className="text-[10px] text-zinc-500 mt-0.5">Documentation</span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <Link href="/docs" className="text-zinc-400 hover:text-white">Docs</Link>
              <Link href="/docs/api" className="text-zinc-400 hover:text-white">API</Link>
              <Link href="/docs/services" className="text-zinc-400 hover:text-white">Services</Link>
              <Link href="/docs/support" className="text-zinc-400 hover:text-white">Support</Link>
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

        {/* SIDEBAR */}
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
                        onClick={() => setIsSidebarOpen(false)}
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

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 px-6 py-12 lg:px-12">
          <div className="max-w-3xl mx-auto">

            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8 flex-wrap">
              <Link href="/" className="hover:text-white">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs/services" className="hover:text-white">Services</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Motherboard Repair</span>
            </nav>

            {/* HERO */}
            <div className="mb-12">
              <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                <CircuitBoard className="w-3 h-3 mr-1" />
                Hardware Engineering Specialist
              </Badge>

              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Motherboard Repair Services
              </h1>

              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Professional motherboard diagnostics and component-level repair.
                From power failures and short circuits to BIOS recovery and
                precision microsoldering for laptops, PCs, and compatible devices.
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                  <Microscope className="w-3 h-3 mr-1" /> Microsoldering
                </Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                  <Activity className="w-3 h-3 mr-1" /> Circuit Diagnostics
                </Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-400">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Quality Testing
                </Badge>
              </div>
            </div>

            {/* CORE SERVICES */}
            <section id="core-services" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Core Services</h2>

              <div className="space-y-4">
                {services.map((service) => (
                  <Card key={service.title} className="bg-zinc-900/40 border-zinc-800/60 hover:border-blue-500/30 transition-all group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-lg bg-zinc-800/60 flex items-center justify-center flex-shrink-0",
                          service.color
                        )}>
                          <service.icon className="w-6 h-6" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                            <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                              {service.title}
                            </h3>
                            <Badge variant="outline" className="border-zinc-700 text-xs">
                              <Clock className="w-3 h-3 mr-1" />
                              {service.time}
                            </Badge>
                          </div>

                          <p className="text-sm text-zinc-400 mb-3 leading-relaxed">
                            {service.desc}
                          </p>

                          <div className="flex items-center justify-between pt-3 border-t border-zinc-800/60">
                            <span className="text-xs text-zinc-500">Estimated Service Fee</span>
                            <span className="text-blue-400 font-bold">{service.price}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* DIAGNOSTICS */}
            <section id="diagnostics" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Activity className="w-6 h-6 text-blue-400" />
                Board Diagnostics
              </h2>

              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                Accurate diagnosis is essential before replacing motherboard
                components. We inspect electrical circuits and isolate the
                root cause instead of replacing parts without verification.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: "Short Circuit Detection",
                    desc: "Identify abnormal resistance and shorted voltage rails.",
                    icon: Zap,
                  },
                  {
                    title: "Power Rail Measurement",
                    desc: "Check standby voltage, main power rails, and regulator output.",
                    icon: Activity,
                  },
                  {
                    title: "Thermal Inspection",
                    desc: "Locate overheating components and abnormal thermal behavior.",
                    icon: Thermometer,
                  },
                  {
                    title: "Component Testing",
                    desc: "Inspect MOSFETs, capacitors, coils, ICs, and SMD components.",
                    icon: Microscope,
                  },
                ].map((item) => (
                  <Card key={item.title} className="bg-zinc-900/40 border-zinc-800/60">
                    <CardContent className="p-5">
                      <item.icon className="w-6 h-6 text-blue-400 mb-3" />
                      <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-zinc-400">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 mt-6">
                <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-200 font-medium mb-1">
                    Diagnosis Before Repair
                  </p>
                  <p className="text-sm text-blue-300/80">
                    Final repair costs are determined after inspection.
                    Not every motherboard fault requires a complete board replacement.
                  </p>
                </div>
              </div>
            </section>

            {/* COMPONENT REPAIR */}
            <section id="components" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Cpu className="w-6 h-6 text-purple-400" />
                Component-Level Repair
              </h2>

              <div className="space-y-4">
                {componentRepairs.map((item) => (
                  <Card key={item.title} className="bg-zinc-900/40 border-zinc-800/60">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-5 h-5 text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                          <p className="text-sm text-zinc-400 mb-3">{item.desc}</p>
                          <div className="text-purple-400 text-sm font-semibold">{item.price}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* BIOS */}
            <section id="firmware" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Settings className="w-6 h-6 text-green-400" />
                BIOS & Firmware Services
              </h2>

              <Card className="bg-zinc-900/40 border-zinc-800/60">
                <CardContent className="p-6">
                  <p className="text-sm text-zinc-400 mb-5 leading-relaxed">
                    Firmware-related motherboard problems can cause boot
                    failures, incorrect device detection, and startup loops.
                    We provide compatible firmware diagnosis and recovery.
                  </p>

                  <ul className="space-y-3">
                    {firmwareServices.map((item) => (
                      <li key={item} className="text-sm text-zinc-400 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-zinc-800/60">
                    <span className="text-green-400 font-bold">Starting from Rp 200K</span>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* DEVICES */}
            <section id="devices" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Supported Brands & Devices</h2>

              <p className="text-sm text-zinc-400 mb-5">
                We accept motherboard repair requests for various laptop,
                desktop, and compatible computer platforms.
                Availability depends on the specific model and fault.
              </p>

              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <Badge key={brand} variant="outline" className="border-zinc-700 text-zinc-300 px-4 py-2">
                    {brand}
                  </Badge>
                ))}
              </div>
            </section>

            {/* PROCESS */}
            <section id="process" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Our Repair Process</h2>

              <div className="space-y-4">
                {repairProcess.map((step, index) => (
                  <div key={step.number} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                        {step.number}
                      </div>
                      {index !== repairProcess.length - 1 && (
                        <div className="w-px flex-1 bg-zinc-800 my-2" />
                      )}
                    </div>
                    <div className="pb-5">
                      <h3 className="font-semibold text-white mb-1">{step.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* PRICING */}
            <section id="pricing" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Pricing & Warranty</h2>

              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-x-auto">
                <table className="w-full text-sm min-w-[500px]">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300">Service</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Price</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Warranty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {[
                      ["Motherboard Diagnostics", "Rp 100K - 150K", "N/A"],
                      ["Microsoldering Repair", "Rp 250K - 800K", "30 Days"],
                      ["Power Circuit Repair", "Rp 250K - 700K", "30 Days"],
                      ["BIOS Programming", "Rp 200K - 500K", "14 Days"],
                      ["Port Replacement", "Rp 200K - 500K", "30 Days"],
                      ["SMD Component Repair", "Rp 150K - 500K", "30 Days"],
                    ].map(([name, price, warranty]) => (
                      <tr key={name}>
                        <td className="p-4 text-zinc-400">{name}</td>
                        <td className="p-4 text-blue-400 font-medium">{price}</td>
                        <td className="p-4 text-zinc-400">{warranty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20 mt-6">
                <Shield className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-orange-200 font-medium mb-1">Warranty Information</p>
                  <p className="text-sm text-orange-300/80">
                    Warranty applies to the specific repaired component or
                    service. Physical damage, liquid damage after repair,
                    unauthorized modifications, and unrelated faults are excluded.
                    Exact terms are provided with the repair quotation.
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-500 mt-4">
                * All prices are indicative estimates in Indonesian Rupiah.
                Parts, model complexity, and additional damage may affect final pricing.
                Final quotation requires technical inspection and customer approval.
              </p>
            </section>

            {/* CTA */}
            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-center">
                <Badge className="mb-4 bg-blue-500/10 text-blue-400 border-blue-500/20">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Professional Board Repair
                </Badge>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Need Motherboard Repair?
                </h3>

                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Experiencing a dead laptop, charging failure, short circuit,
                  or motherboard problem? Contact our technical team for
                  diagnosis and repair consultation.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href="https://wa.me/6282257660240?text=Hello%20Riz.Net%2C%20I%20need%20motherboard%20repair%20service."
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

            {/* PAGE NAVIGATION */}
            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between gap-4">
              <Link
                href="/docs/services/laptop"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Laptop & PC</div>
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

        {/* TABLE OF CONTENTS */}
        <aside className="hidden xl:block w-64 flex-shrink-0 py-12 pr-6">
          <div className="sticky top-24">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
              On this page
            </h4>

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
                <span className="text-sm font-semibold text-white">Technical Support</span>
              </div>
              <p className="text-xs text-zinc-500">
                Professional hardware diagnostics and repair consultation.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">24/7 Support</span>
              </div>

              <p className="text-xs text-zinc-500 mb-3">+62 822-5766-0240</p>

              <Button
                onClick={handleCopyNumber}
                variant="outline"
                size="sm"
                className="w-full border-zinc-700 text-zinc-400 hover:text-white"
              >
                {copied ? (
                  <Check className="w-3 h-3 mr-1" />
                ) : (
                  <Copy className="w-3 h-3 mr-1" />
                )}
                {copied ? "Copied" : "Copy Number"}
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
