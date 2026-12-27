"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  MessageSquare, Smartphone, Laptop, HardDrive, Clock,
  MapPin, Phone, Calendar, CheckCircle2, AlertCircle,
  Info, ChevronRight, Sparkles, BookOpen, Star,
  Shield, Zap, User, Package, CreditCard, Wifi,
  QrCode, FileText, ThumbsUp, ExternalLink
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
      { title: "Booking a Service", href: "/docs/booking", active: true },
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
  { title: "Booking Methods", id: "booking-methods" },
  { title: "Via WhatsApp (Recommended)", id: "whatsapp-booking" },
  { title: "Online Booking Form", id: "online-booking" },
  { title: "Walk-in Service", id: "walkin" },
  { title: "What to Prepare", id: "prepare" },
  { title: "Pricing & Payment", id: "pricing" },
];

const bookingMethods = [
  {
    id: "whatsapp",
    icon: MessageSquare,
    title: "Via WhatsApp",
    badge: "Recommended",
    badgeColor: "bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20",
    responseTime: "8 minutes average",
    availability: "24/7 Available",
    features: [
      "Instant response from technician",
      "Free consultation & diagnosis",
      "Price estimate before service",
      "Schedule flexible appointment",
      "Real-time repair tracking",
      "Photo/video documentation",
    ],
    cta: "Chat Now",
    ctaLink: "https://wa.me/6282257660240",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: "online",
    icon: FileText,
    title: "Online Form",
    badge: "Alternative",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    responseTime: "Within 1 hour",
    availability: "Business hours",
    features: [
      "Fill detailed service request",
      "Upload device photos",
      "Describe issue thoroughly",
      "Get callback confirmation",
      "Track via email updates",
      "Digital receipt & invoice",
    ],
    cta: "Fill Form",
    ctaLink: "/booking/form",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: "walkin",
    icon: MapPin,
    title: "Walk-in Service",
    badge: "On-site",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    responseTime: "Immediate",
    availability: "Mon-Sat 9AM-6PM",
    features: [
      "Direct consultation",
      "On-the-spot diagnosis",
      "See repair process",
      "Quick turnaround (1-2 hours)",
      "Cash or digital payment",
      "Free data backup service",
    ],
    cta: "Get Directions",
    ctaLink: "https://maps.google.com/?q=Jl.+Melati+No.10+Jakarta+Pusat",
    color: "from-purple-500/20 to-pink-500/20",
  },
];

const serviceTypes = [
  {
    icon: Smartphone,
    title: "Smartphone Repair",
    items: [
      "Screen/LCD replacement",
      "Battery replacement",
      "Charging port repair",
      "Water damage recovery",
      "Software issues",
      "IC & motherboard repair",
    ],
    price: "From Rp 150K",
    time: "1-3 hours",
  },
  {
    icon: Laptop,
    title: "Laptop & PC",
    items: [
      "Keyboard replacement",
      "Thermal paste renewal",
      "SSD/HDD upgrade",
      "RAM upgrade",
      "OS installation",
      "Hardware diagnostics",
    ],
    price: "From Rp 200K",
    time: "2-4 hours",
  },
  {
    icon: HardDrive,
    title: "Data Recovery",
    items: [
      "Deleted file recovery",
      "Formatted drive recovery",
      "Corrupted drive repair",
      "Photo & video recovery",
      "WhatsApp chat backup",
      "Contact & message recovery",
    ],
    price: "From Rp 300K",
    time: "2-6 hours",
  },
];

const prepareItems = [
  {
    icon: Smartphone,
    title: "Device Information",
    items: [
      "Device brand & model",
      "Serial number/IMEI",
      "Purchase date (if available)",
      "Warranty status",
    ],
  },
  {
    icon: AlertCircle,
    title: "Issue Description",
    items: [
      "When the problem started",
      "What happened before issue",
      "Error messages (if any)",
      "Previous repair attempts",
    ],
  },
  {
    icon: Shield,
    title: "Data Backup",
    items: [
      "Backup important files",
      "Note down passwords",
      "Remove Google/iCloud account",
      "Factory reset (optional)",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Method",
    items: [
      "Cash (workshop only)",
      "Bank transfer",
      "E-wallet (OVO, GoPay, DANA)",
      "Credit card (online)",
    ],
  },
];

export default function BookingClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMethod, setActiveMethod] = useState("whatsapp");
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
              <span className="text-zinc-300">Booking</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20">
                <Sparkles className="w-3 h-3 mr-1" /> Easy Process
              </Badge>

              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Booking a Service
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed">
                Book your repair service in minutes. Choose from WhatsApp chat, online form, or walk-in 
                to our Jakarta workshop. 24/7 support with average response time of 8 minutes.
              </p>

              <div className="flex items-center gap-4 mt-6">
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-300">Free Consultation</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-blue-300">1-3 Hours Service</span>
                </div>
              </div>
            </div>

            <section id="booking-methods" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6 text-[#00d4aa]" />
                Booking Methods
              </h2>

              <div className="grid grid-cols-1 gap-4 mb-8">
                {bookingMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={method.id}
                      className={cn(
                        "group relative overflow-hidden border transition-all duration-300 cursor-pointer",
                        activeMethod === method.id
                          ? "border-[#00d4aa]/30 bg-zinc-900/60"
                          : "border-zinc-800/60 bg-zinc-900/40 hover:border-zinc-700"
                      )}
                      onClick={() => setActiveMethod(method.id)}
                    >
                      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity", method.color)} />
                      <CardContent className="p-6 relative z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <div className={cn("w-12 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center border", method.color, "border-white/20")}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-lg font-semibold text-white">{method.title}</h3>
                                <Badge className={cn("text-xs border", method.badgeColor)}>
                                  {method.badge}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-3 mt-1 text-xs text-zinc-400">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {method.responseTime}
                                </span>
                                <span>•</span>
                                <span>{method.availability}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <ul className="space-y-2 mb-4">
                          {method.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                              <CheckCircle2 className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <a
                          href={method.ctaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={cn(
                            "inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all",
                            method.id === "whatsapp"
                              ? "bg-[#00d4aa] hover:bg-[#00b894] text-white"
                              : method.id === "online"
                              ? "bg-blue-500 hover:bg-blue-600 text-white"
                              : "bg-purple-500 hover:bg-purple-600 text-white"
                          )}
                        >
                          {method.cta}
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800/60 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="text-sm font-medium text-white">24/7 WhatsApp Support</p>
                    <p className="text-xs text-zinc-500">+62 822-5766-0240</p>
                  </div>
                </div>
                <Button
                  onClick={handleCopyNumber}
                  variant="outline"
                  size="sm"
                  className="border-zinc-700 text-zinc-400 hover:text-white"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
            </section>

            <section className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Available Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {serviceTypes.map((service, idx) => {
                  const Icon = service.icon;
                  return (
                    <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60">
                      <CardContent className="p-5">
                        <Icon className="w-8 h-8 text-[#00d4aa] mb-3" />
                        <h3 className="font-semibold text-white mb-3">{service.title}</h3>
                        <ul className="space-y-2 mb-4">
                          {service.items.map((item, i) => (
                            <li key={i} className="text-xs text-zinc-400 flex items-start gap-1.5">
                              <span className="text-[#00d4aa]">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-3 border-t border-zinc-800/60">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-500">Price</span>
                            <span className="text-[#00d4aa] font-semibold">{service.price}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs mt-1">
                            <span className="text-zinc-500">Time</span>
                            <span className="text-zinc-300">{service.time}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            <section id="prepare" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Info className="w-6 h-6 text-[#00d4aa]" />
                What to Prepare
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prepareItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60">
                      <CardContent className="p-5">
                        <div className="flex items-center gap-3 mb-3">
                          <Icon className="w-5 h-5 text-[#00d4aa]" />
                          <h3 className="font-semibold text-white">{item.title}</h3>
                        </div>
                        <ul className="space-y-2">
                          {item.items.map((subItem, i) => (
                            <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-zinc-600 flex-shrink-0 mt-0.5" />
                              <span>{subItem}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            <section className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6">Booking Process</h2>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00d4aa] via-blue-500 to-purple-500" />
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Initial Contact", desc: "Contact us via WhatsApp or fill the online form", time: "Instant" },
                    { step: "2", title: "Free Consultation", desc: "Describe your issue, get initial diagnosis", time: "5-10 minutes" },
                    { step: "3", title: "Price Estimate", desc: "Receive transparent pricing before service", time: "Immediate" },
                    { step: "4", title: "Schedule Appointment", desc: "Choose workshop visit or on-site service", time: "Flexible" },
                    { step: "5", title: "Device Repair", desc: "Professional repair with quality parts", time: "1-3 hours" },
                    { step: "6", title: "Quality Testing", desc: "Thorough testing before handover", time: "30 minutes" },
                    { step: "7", title: "Payment & Pickup", desc: "Pay and collect with 2-month warranty", time: "10 minutes" },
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

            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-[#00d4aa]/10 to-blue-500/10 border border-[#00d4aa]/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Ready to Book Your Service?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Contact our 24/7 support team now. Get free consultation and instant price estimate.
                  Average response time: 8 minutes.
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
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-[#00d4aa]/30 text-white font-medium transition-colors"
                  >
                    View All Services <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            <div className="pt-8 border-t border-zinc-800/60 flex items-center justify-between">
              <Link
                href="/docs/quick-start"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <div>
                  <div className="text-xs text-zinc-500">Previous</div>
                  <div className="font-medium">Quick Start</div>
                </div>
              </Link>
              <Link
                href="/docs/warranty"
                className="flex items-center gap-2 text-[#00d4aa] hover:text-[#00b894] font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Warranty Policy</div>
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
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-semibold text-white">Fast Service</span>
              </div>
              <p className="text-xs text-zinc-500">90% completed in 1-2 hours</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}