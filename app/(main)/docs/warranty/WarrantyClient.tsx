"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Shield, CheckCircle2, XCircle, FileText, Clock,
  AlertTriangle, Info, ChevronRight, Sparkles, Star,
  MessageSquare, Phone, ExternalLink, Wrench, Package,
  Receipt, UserCheck, AlertCircle, Scale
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
      { title: "Warranty Policy", href: "/docs/warranty", active: true },
      { title: "24/7 Support", href: "/docs/support" },
      { title: "Troubleshooting", href: "/docs/troubleshooting" },
    ],
  },
];

const tocItems = [
  { title: "Warranty Coverage", id: "coverage" },
  { title: "Exclusions", id: "exclusions" },
  { title: "Claim Process", id: "claim-process" },
  { title: "Important Disclaimers", id: "disclaimers" },
  { title: "Terms & Conditions", id: "terms" },
];

const coverageItems = [
  {
    title: "Replacement Parts",
    desc: "All OEM and high-quality aftermarket parts replaced by our technicians are covered against manufacturing defects.",
  },
  {
    title: "Workmanship",
    desc: "Errors related to the repair process itself, such as improper installation or loose connectors.",
  },
  {
    title: "Software Stability",
    desc: "Issues arising from OS installations or software optimizations performed by our team.",
  },
  {
    title: "Functionality Guarantee",
    desc: "The specific issue you brought the device in for is guaranteed to be resolved. If it returns, we fix it free.",
  },
];

const exclusionItems = [
  {
    title: "Physical Damage",
    desc: "New drops, cracks, or bends that occur after the device has been handed back to you.",
  },
  {
    title: "Liquid Damage",
    desc: "Any new water or liquid exposure incidents post-repair.",
  },
  {
    title: "Unauthorized Repairs",
    desc: "If another technician or shop opens or modifies the device after our service.",
  },
  {
    title: "Normal Wear & Tear",
    desc: "Battery health degradation over time, cosmetic scratches, or button wear.",
  },
];

export default function WarrantyClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText("+6282257660240");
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

        {/* Main Content */}
        <main className="flex-1 min-w-0 px-6 py-12 lg:px-12">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">Warranty Policy</span>
            </nav>

            {/* Hero Section */}
            <div className="mb-12">
              <Badge className="mb-4 bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                <Shield className="w-3 h-3 mr-1" /> 60-Day Guarantee
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Warranty Policy
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                We stand behind our work. All hardware repairs and software services performed by 
                Riz.Net are backed by our comprehensive 60-day warranty program.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-8">
                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <Clock className="w-5 h-5 text-[#00d4aa] mb-2" />
                  <div className="text-xl font-bold text-white">60 Days</div>
                  <div className="text-xs text-zinc-500">Hardware Warranty</div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <Wrench className="w-5 h-5 text-blue-400 mb-2" />
                  <div className="text-xl font-bold text-white">Free Re-repair</div>
                  <div className="text-xs text-zinc-500">For same issues</div>
                </div>
                <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                  <UserCheck className="w-5 h-5 text-purple-400 mb-2" />
                  <div className="text-xl font-bold text-white">Certified Techs</div>
                  <div className="text-xs text-zinc-500">ATEI Standard</div>
                </div>
              </div>
            </div>

            {/* Warranty Coverage */}
            <section id="coverage" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-[#00d4aa]" />
                What is Covered
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coverageItems.map((item, idx) => (
                  <Card key={idx} className="bg-green-500/5 border-green-500/20 hover:border-green-500/40 transition-all">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                          <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Exclusions */}
            <section id="exclusions" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <XCircle className="w-6 h-6 text-orange-400" />
                What is NOT Covered
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exclusionItems.map((item, idx) => (
                  <Card key={idx} className="bg-orange-500/5 border-orange-500/20 hover:border-orange-500/40 transition-all">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <XCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                          <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Claim Process */}
            <section id="claim-process" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <FileText className="w-6 h-6 text-[#00d4aa]" />
                How to Claim Warranty
              </h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00d4aa] via-blue-500 to-purple-500" />
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Contact Support", desc: "Message us on WhatsApp with your receipt/invoice number and describe the recurring issue.", time: "Instant" },
                    { step: "2", title: "Verification", desc: "Our team will verify your warranty status and schedule a drop-off or on-site visit.", time: "Within 1 hour" },
                    { step: "3", title: "Diagnosis", desc: "We inspect the device to confirm the issue falls under warranty coverage.", time: "15-30 mins" },
                    { step: "4", title: "Free Re-repair", desc: "If covered, we fix the issue at no additional cost for parts or labor.", time: "1-3 Hours" },
                  ].map((item, idx) => (
                    <div key={idx} className="relative pl-12">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-[#00d4aa] border-4 border-zinc-950 flex items-center justify-center text-xs font-bold text-white">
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

            {/* Important Disclaimers */}
            <section id="disclaimers" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                Important Disclaimers
              </h2>
              
              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-red-500/5 border border-red-500/20">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-white mb-2">Data Loss Disclaimer</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        While we take every precaution to protect your data, <strong className="text-white">Riz.Net is not responsible for any data loss</strong> that may occur during the repair process. We strongly recommend backing up your device before handing it over. We offer free basic data backup as a courtesy, but it is not a guaranteed service.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-white mb-2">Non-Transferable Warranty</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        This warranty is valid only for the original customer who brought the device in for service. It cannot be transferred to a third party if the device is sold or given away.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Terms & Conditions */}
            <section id="terms" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Scale className="w-6 h-6 text-purple-400" />
                Terms & Conditions
              </h2>
              <ul className="space-y-3">
                {[
                  "Proof of purchase (digital or physical receipt) is required for all warranty claims.",
                  "Warranty period starts from the date the device is handed back to the customer.",
                  "Shipping or transport fees for on-site warranty claims are borne by the customer.",
                  "Riz.Net reserves the right to refuse warranty claims if the device has been tampered with.",
                  "Decisions made by our lead technician regarding warranty coverage are final.",
                ].map((term, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Receipt className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* CTA */}
            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Need to Claim Your Warranty?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Don't worry, we've got you covered. Contact our support team with your receipt number and we'll sort it out immediately.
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
                    href="/docs/support"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
                  >
                    View Support Channels <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Footer Navigation */}
            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/troubleshooting"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Troubleshooting</div>
                </div>
              </Link>
              <Link
                href="/docs/api"
                className="flex items-center gap-2 text-[#00d4aa] hover:text-[#00b894] font-medium text-right group"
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

        {/* Right Sidebar (Table of Contents) */}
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
                <Package className="w-4 h-4 text-[#00d4aa]" />
                <span className="text-sm font-semibold text-white">Keep Your Receipt</span>
              </div>
              <p className="text-xs text-zinc-500">
                Digital or physical proof of purchase is required for all warranty claims.
              </p>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">Warranty Support</span>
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