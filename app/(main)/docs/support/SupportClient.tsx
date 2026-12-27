"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  MessageSquare, Mail, MapPin, Phone, Clock, Shield,
  AlertCircle, Info, ChevronRight, Sparkles, Star,
  Zap, CheckCircle2, Users, Globe, Headphones,
  Instagram, Facebook, Youtube, ExternalLink,
  Calendar, Radio, HelpCircle, Send, FileText,
  Smartphone, Laptop, HardDrive, Wrench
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
      { title: "24/7 Support", href: "/docs/support", active: true },
      { title: "Troubleshooting", href: "/docs/troubleshooting" },
    ],
  },
];

const tocItems = [
  { title: "Contact Channels", id: "contact-channels" },
  { title: "Response Time", id: "response-time" },
  { title: "Service Area", id: "service-area" },
  { title: "Social Media", id: "social-media" },
  { title: "FAQ", id: "faq" },
  { title: "Emergency Support", id: "emergency" },
];

const contactChannels = [
  {
    icon: MessageSquare,
    title: "WhatsApp 24/7",
    badge: "Fastest",
    badgeColor: "bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20",
    desc: "Instant consultation with our certified technicians. Available round the clock.",
    value: "+62 822-5766-0240",
    link: "https://wa.me/6282257660240",
    cta: "Chat Now",
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
    responseTime: "8 min avg",
  },
  {
    icon: Mail,
    title: "Email Support",
    badge: "Corporate",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    desc: "For corporate inquiries, invoices, partnership proposals, and detailed service requests.",
    value: "support@riznet.id",
    link: "mailto:support@riznet.id",
    cta: "Send Email",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
    responseTime: "Within 2 hours",
  },
  {
    icon: MapPin,
    title: "Workshop Visit",
    badge: "Walk-in",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    desc: "Visit our Jakarta workshop for direct consultation and on-the-spot diagnosis.",
    value: "Jl. Melati No.10, Jakarta Pusat",
    link: "https://maps.google.com/?q=Jl.+Melati+No.10+Jakarta+Pusat",
    cta: "Get Directions",
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
    responseTime: "Immediate",
  },
  {
    icon: Headphones,
    title: "On-Site Service",
    badge: "Premium",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    desc: "We come to your location. Available in Jakarta & Depok within 15km radius.",
    value: "Transport fee applies",
    link: "https://wa.me/6282257660240?text=I%20need%20on-site%20service",
    cta: "Request Visit",
    color: "from-orange-500/20 to-red-500/20",
    iconColor: "text-orange-400",
    responseTime: "Same day",
  },
];

const socialMedia = [
  {
    icon: Instagram,
    name: "Instagram",
    handle: "@rizelwinhaner",
    link: "https://instagram.com/rizelwinhaner",
    color: "hover:text-pink-400 hover:border-pink-500/30",
  },
  {
    icon: Facebook,
    name: "Facebook",
    handle: "@rizelwinhaner",
    link: "https://facebook.com/rizelwinhaner",
    color: "hover:text-blue-400 hover:border-blue-500/30",
  },
  {
    icon: Youtube,
    name: "YouTube",
    handle: "@rizelwinhaner",
    link: "https://youtube.com/@rizelwinhaner",
    color: "hover:text-red-400 hover:border-red-500/30",
  },
  {
    icon: Send,
    name: "TikTok",
    handle: "@rizelwinhaner",
    link: "https://tiktok.com/@rizelwinhaner",
    color: "hover:text-cyan-400 hover:border-cyan-500/30",
  },
];

const faqs = [
  {
    q: "What are your operating hours?",
    a: "We operate 24/7 via WhatsApp for consultations and emergency support. Our workshop is open Monday-Saturday, 09:00-18:00 WIB for walk-in services.",
  },
  {
    q: "How fast is your response time?",
    a: "Our average WhatsApp response time is 8 minutes during business hours. Outside business hours, responses typically arrive within 30 minutes.",
  },
  {
    q: "Do you offer on-site service?",
    a: "Yes! We provide on-site service in Jakarta and Depok within a 15km radius from our workshop. A transport fee applies based on distance.",
  },
  {
    q: "Is the initial consultation free?",
    a: "Absolutely. All initial consultations via WhatsApp are free. We also provide free basic data backup before any repair work begins.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept cash, bank transfer (BCA, Mandiri, BRI), and e-wallets (OVO, GoPay, DANA, ShopeePay). Corporate clients can request invoicing.",
  },
  {
    q: "Do you offer corporate or bulk service discounts?",
    a: "Yes, we offer special rates for corporate clients and bulk service agreements. Please contact us via email at support@riznet.id for details.",
  },
];

export default function SupportClient() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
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
              <Link href="/docs/support" className="text-white font-medium transition-colors">Support</Link>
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
                            ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium"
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
              <span className="text-zinc-300">Support</span>
            </nav>

            <div className="mb-12">
              <Badge className="mb-4 bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                <Radio className="w-3 h-3 mr-1 animate-pulse" /> 24/7 Available
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                Support & Contact
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                Our team is always ready to help. Whether it's a quick consultation, emergency repair, 
                or technical support — we're just one message away.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
                {[
                  { icon: Zap, label: "Response Time", value: "8 min", color: "text-[#00d4aa]" },
                  { icon: Users, label: "Happy Clients", value: "10K+", color: "text-blue-400" },
                  { icon: Star, label: "Rating", value: "4.9/5", color: "text-orange-400" },
                  { icon: Shield, label: "Warranty", value: "60 days", color: "text-purple-400" },
                ].map((stat, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
                    <stat.icon className={cn("w-5 h-5 mb-2", stat.color)} />
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-zinc-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <section id="contact-channels" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Headphones className="w-6 h-6 text-cyan-400" />
                Contact Channels
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {contactChannels.map((channel, idx) => {
                  const Icon = channel.icon;
                  return (
                    <Card
                      key={idx}
                      className="group relative overflow-hidden bg-zinc-900/40 border-zinc-800/60 hover:border-cyan-500/30 transition-all"
                    >
                      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity", channel.color)} />
                      <CardContent className="p-6 relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className={cn("w-12 h-12 rounded-lg bg-zinc-800/60 flex items-center justify-center flex-shrink-0", channel.iconColor)}>
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="text-lg font-semibold text-white">{channel.title}</h3>
                              <Badge className={cn("text-xs border", channel.badgeColor)}>
                                {channel.badge}
                              </Badge>
                            </div>
                            <p className="text-sm text-zinc-400 mb-2">{channel.desc}</p>
                            <div className="flex flex-wrap items-center gap-3 text-xs">
                              <span className="text-zinc-300 font-medium">{channel.value}</span>
                              <span className="text-zinc-600">•</span>
                              <span className="flex items-center gap-1 text-zinc-500">
                                <Clock className="w-3 h-3" />
                                {channel.responseTime}
                              </span>
                            </div>
                          </div>
                          <a
                            href={channel.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 font-medium text-sm transition-all flex-shrink-0"
                          >
                            {channel.cta}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            <section id="response-time" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Zap className="w-6 h-6 text-cyan-400" />
                Response Time Guarantee
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">Business Hours</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">8 min</div>
                    <p className="text-xs text-zinc-500">Average response via WhatsApp</p>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Off Hours</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">30 min</div>
                    <p className="text-xs text-zinc-500">Night & weekend responses</p>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-purple-400" />
                      <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Email</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">2 hrs</div>
                    <p className="text-xs text-zinc-500">During business days</p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-cyan-200 font-medium mb-1">90% Completion Rate</p>
                  <p className="text-sm text-cyan-300/80">
                    90% of repair cases are completed within 1-2 hours. Complex repairs may take longer, 
                    but we always provide transparent time estimates upfront.
                  </p>
                </div>
              </div>
            </section>

            <section id="service-area" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-cyan-400" />
                Service Area
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#00d4aa]" /> Workshop Location
                    </h3>
                    <p className="text-sm text-zinc-400 mb-3 leading-relaxed">
                      Jl. Melati No.10<br />
                      Jakarta Pusat, DKI Jakarta<br />
                      10110, Indonesia
                    </p>
                    <a
                      href="https://maps.google.com/?q=Jl.+Melati+No.10+Jakarta+Pusat"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300"
                    >
                      Open in Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </CardContent>
                </Card>
                <Card className="bg-zinc-900/40 border-zinc-800/60">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                      <Globe className="w-4 h-4 text-blue-400" /> Coverage Area
                    </h3>
                    <ul className="space-y-2 mb-3">
                      <li className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 className="w-4 h-4 text-[#00d4aa] flex-shrink-0" />
                        Jakarta (All areas)
                      </li>
                      <li className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 className="w-4 h-4 text-[#00d4aa] flex-shrink-0" />
                        Depok (All areas)
                      </li>
                      <li className="flex items-center gap-2 text-sm text-zinc-400">
                        <CheckCircle2 className="w-4 h-4 text-[#00d4aa] flex-shrink-0" />
                        15km radius from workshop
                      </li>
                    </ul>
                    <p className="text-xs text-zinc-500">
                      * Transport fee applies for on-site service
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section id="social-media" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Users className="w-6 h-6 text-cyan-400" />
                Follow Us
              </h2>
              <p className="text-zinc-400 mb-6">
                Stay updated with our latest tutorials, tech tips, and service announcements.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {socialMedia.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "group p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/60 hover:bg-zinc-900/60 transition-all text-center",
                        social.color
                      )}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2 text-zinc-400 group-hover:scale-110 transition-transform" />
                      <div className="text-sm font-medium text-white mb-0.5">{social.name}</div>
                      <div className="text-xs text-zinc-500">{social.handle}</div>
                    </a>
                  );
                })}
              </div>
            </section>

            <section id="faq" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-cyan-400" />
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 overflow-hidden">
                    <div className="p-5 border-b border-zinc-800/60 bg-zinc-900/60">
                      <h3 className="font-semibold text-white flex items-start gap-2">
                        <HelpCircle className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{faq.q}</span>
                      </h3>
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="emergency" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-red-400" />
                Emergency Support
              </h2>
              <div className="p-6 rounded-xl bg-red-500/5 border border-red-500/20">
                <p className="text-sm text-zinc-300 mb-4 leading-relaxed">
                  For urgent situations like water damage, data loss emergencies, or critical device failures, 
                  we offer priority support with expedited service.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
                    <Smartphone className="w-4 h-4 text-red-400 mb-1" />
                    <div className="text-xs text-zinc-500">Water Damage</div>
                    <div className="text-sm text-white font-medium">Priority</div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
                    <HardDrive className="w-4 h-4 text-red-400 mb-1" />
                    <div className="text-xs text-zinc-500">Data Loss</div>
                    <div className="text-sm text-white font-medium">Urgent</div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
                    <Laptop className="w-4 h-4 text-red-400 mb-1" />
                    <div className="text-xs text-zinc-500">Dead Device</div>
                    <div className="text-sm text-white font-medium">Critical</div>
                  </div>
                </div>
                <a
                  href="https://wa.me/6282257660240?text=EMERGENCY%3A%20I%20need%20urgent%20help"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 font-medium text-sm transition-all"
                >
                  <Zap className="w-4 h-4" />
                  Request Emergency Support
                </a>
              </div>
            </section>

            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-cyan-500/10 to-[#00d4aa]/10 border border-cyan-500/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Need Help Right Now?</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Don't wait. Our certified technicians are online and ready to assist you. 
                  Get a free consultation in minutes.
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
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/30 text-white font-medium transition-colors"
                  >
                    Book a Service <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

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
                href="/docs/warranty"
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium text-right group"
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

            <div className="mt-8 p-4 rounded-lg bg-gradient-to-br from-cyan-500/10 to-[#00d4aa]/10 border border-cyan-500/20">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white">Quick Chat</span>
              </div>
              <p className="text-xs text-zinc-400 mb-3">+62 822-5766-0240</p>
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

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                <span className="text-sm font-semibold text-white">4.9/5 Rating</span>
              </div>
              <p className="text-xs text-zinc-500">Based on 87 verified reviews</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}