"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Smartphone, Laptop, HardDrive, Wrench, Shield, Clock,
  CheckCircle2, ChevronRight, Star, Zap, MessageSquare,
  Phone, ExternalLink, Users, Award, Settings, Database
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
      { title: "Services Overview", href: "/docs/services", active: true },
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
  { title: "Service Categories", id: "categories" },
  { title: "Our Repair Process", id: "process" },
  { title: "Supported Brands", id: "brands" },
  { title: "Service Guarantees", id: "guarantees" },
];

const serviceCategories = [
  {
    id: "smartphone",
    title: "Smartphone Repair",
    desc: "Component-level micro-soldering, screen replacements, and battery services for all major mobile brands.",
    icon: Smartphone,
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
    price: "From Rp 150K",
    time: "1-3 Hours",
    link: "/docs/services/smartphone",
  },
  {
    id: "laptop",
    title: "Laptop & PC",
    desc: "Thermal repasting, hardware upgrades, keyboard replacements, and OS installations for all computer types.",
    icon: Laptop,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    price: "From Rp 200K",
    time: "2-4 Hours",
    link: "/docs/services/laptop",
  },
  {
    id: "data-recovery",
    title: "Data Recovery",
    desc: "Secure extraction of lost data from damaged drives, dead smartphones, and corrupted storage media.",
    icon: HardDrive,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/30",
    price: "From Rp 300K",
    time: "1-7 Days",
    link: "/docs/services/data-recovery",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Diagnosis",
    desc: "Free initial assessment to identify the root cause of the issue.",
    icon: Search,
  },
  {
    step: "02",
    title: "Quotation",
    desc: "Transparent pricing provided before any work begins. No hidden fees.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Repair",
    desc: "Expert repair using OEM-grade parts in our ESD-safe workshop.",
    icon: Wrench,
  },
  {
    step: "04",
    title: "QC & Handover",
    desc: "Rigorous quality testing followed by secure handover with warranty.",
    icon: Shield,
  },
];

const supportedBrands = [
  "Apple", "Samsung", "Xiaomi", "OPPO", "Vivo", "Realme", 
  "OnePlus", "Google Pixel", "ASUS", "Lenovo", "HP", "Dell", 
  "MSI", "Acer", "Microsoft Surface", "Razer"
];

const guarantees = [
  {
    icon: Shield,
    title: "60-Day Warranty",
    desc: "Every hardware repair is backed by our comprehensive 2-month warranty.",
    color: "text-[#00d4aa]",
  },
  {
    icon: Database,
    title: "Free Data Backup",
    desc: "We perform a free basic backup of your data before starting any repair.",
    color: "text-blue-400",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    desc: "90% of standard repairs are completed within 1 to 3 hours.",
    color: "text-orange-400",
  },
  {
    icon: Users,
    title: "Certified Technicians",
    desc: "All repairs are performed by ATEI-Certified electronics technicians.",
    color: "text-purple-400",
  },
];

export default function ServicesClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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
              <Link href="/docs/services" className="text-white font-medium transition-colors">Services</Link>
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
              <span className="text-zinc-300">Services</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                <Wrench className="w-3 h-3 mr-1" /> Professional Repair
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Repair Services Overview
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                From micro-soldering to enterprise data recovery, Riz.Net provides comprehensive 
                electronics repair services backed by a 60-day warranty and 24/7 support.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-8">
                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <Award className="w-5 h-5 text-[#00d4aa] mb-2" />
                  <div className="text-xl font-bold text-white">15+ Brands</div>
                  <div className="text-xs text-zinc-500">Supported Devices</div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <Clock className="w-5 h-5 text-blue-400 mb-2" />
                  <div className="text-xl font-bold text-white">1-3 Hours</div>
                  <div className="text-xs text-zinc-500">Avg. Repair Time</div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <Shield className="w-5 h-5 text-purple-400 mb-2" />
                  <div className="text-xl font-bold text-white">60 Days</div>
                  <div className="text-xs text-zinc-500">Hardware Warranty</div>
                </div>
              </div>
            </div>

            <section id="categories" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Settings className="w-6 h-6 text-[#00d4aa]" />
                Service Categories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {serviceCategories.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Link key={service.id} href={service.link}>
                      <Card className={cn("h-full bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700 transition-all group cursor-pointer")}>
                        <CardContent className="p-5 flex flex-col h-full">
                          <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4 border", service.bg, service.border)}>
                            <Icon className={cn("w-6 h-6", service.color)} />
                          </div>
                          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#00d4aa] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-zinc-400 mb-4 flex-1 leading-relaxed">
                            {service.desc}
                          </p>
                          <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                            <div>
                              <div className="text-[10px] uppercase text-zinc-500 tracking-wider">Starting at</div>
                              <div className={cn("text-sm font-bold", service.color)}>{service.price}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-[10px] uppercase text-zinc-500 tracking-wider">Est. Time</div>
                              <div className="text-sm font-medium text-zinc-300">{service.time}</div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>

            <section id="process" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="w-6 h-6 text-blue-400" />
                Our Repair Process
              </h2>
              <p className="text-zinc-400 mb-8">
                We follow a standardized, transparent workflow to ensure the highest quality of service for every device.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {processSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60 relative overflow-hidden">
                      <CardContent className="p-5">
                        <div className="absolute top-0 right-0 p-4 text-6xl font-bold text-zinc-800/50 leading-none">
                          {step.step}
                        </div>
                        <div className="relative z-10">
                          <Icon className="w-8 h-8 text-[#00d4aa] mb-3" />
                          <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                          <p className="text-sm text-zinc-400 leading-relaxed">{step.desc}</p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            <section id="brands" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Smartphone className="w-6 h-6 text-purple-400" />
                Supported Brands
              </h2>
              <p className="text-zinc-400 mb-6">
                Our technicians are trained and equipped to handle devices from all major global manufacturers.
              </p>
              <div className="flex flex-wrap gap-2">
                {supportedBrands.map((brand) => (
                  <Badge key={brand} variant="outline" className="border-zinc-700 text-zinc-300 px-3 py-1.5 hover:border-[#00d4aa]/30 hover:text-[#00d4aa] transition-colors cursor-default">
                    {brand}
                  </Badge>
                ))}
              </div>
            </section>

            <section id="guarantees" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-[#00d4aa]" />
                Service Guarantees
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {guarantees.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60">
                      <div className={cn("w-10 h-10 rounded-lg bg-zinc-800/60 flex items-center justify-center flex-shrink-0", item.color)}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Ready to Fix Your Device?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Get a free diagnosis and transparent quote from our certified technicians. 
                  No fix, no fee for data recovery services.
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
                    Book a Service <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/booking"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Booking a Service</div>
                </div>
              </Link>
              <Link
                href="/docs/services/smartphone"
                className="flex items-center gap-2 text-[#00d4aa] hover:text-[#00b894] font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Smartphone Repair</div>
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
              <p className="text-xs text-zinc-500">Based on 87 verified reviews</p>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">Need Help?</span>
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