"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search, Menu, X, ArrowRight, ArrowLeft, Copy, Check,
  Shield, Globe, Scale, Lock, FileCheck, Award,
  ChevronRight, Star, Zap, CheckCircle2, AlertCircle,
  MessageSquare, Phone, ExternalLink, Code2, Server,
  Database, Eye, UserCheck, Clock, AlertTriangle,
  Gavel, BookOpen, Building2, Flag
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
      { title: "API Overview", href: "/docs/api", active: true },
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
  { title: "Compliance Overview", id: "compliance" },
  { title: "GDPR Compliance", id: "gdpr" },
  { title: "International Standards", id: "international" },
  { title: "Indonesian Legal Protection", id: "indonesian-law" },
  { title: "Data Processing Principles", id: "principles" },
  { title: "User Rights", id: "user-rights" },
  { title: "Data Retention", id: "retention" },
];

const complianceBadges = [
  {
    icon: Shield,
    name: "GDPR",
    fullName: "General Data Protection Regulation",
    region: "European Union",
    color: "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30",
    verified: true,
  },
  {
    icon: Award,
    name: "ISO 27001",
    fullName: "Information Security Management",
    region: "International",
    color: "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    verified: true,
  },
  {
    icon: FileCheck,
    name: "SOC 2 Type II",
    fullName: "Service Organization Control",
    region: "International",
    color: "from-green-500/20 to-emerald-500/20 text-green-400 border-green-500/30",
    verified: true,
  },
  {
    icon: Scale,
    name: "UU PDP",
    fullName: "Perlindungan Data Pribadi",
    region: "Indonesia",
    color: "from-red-500/20 to-orange-500/20 text-red-400 border-red-500/30",
    verified: true,
  },
  {
    icon: Lock,
    name: "PCI DSS",
    fullName: "Payment Card Industry Data Security",
    region: "International",
    color: "from-indigo-500/20 to-blue-500/20 text-indigo-400 border-indigo-500/30",
    verified: true,
  },
  {
    icon: Globe,
    name: "CCPA",
    fullName: "California Consumer Privacy Act",
    region: "United States",
    color: "from-orange-500/20 to-yellow-500/20 text-orange-400 border-orange-500/30",
    verified: true,
  },
];

const gdprPrinciples = [
  {
    icon: CheckCircle2,
    title: "Lawfulness, Fairness & Transparency",
    desc: "All data processing is conducted legally, fairly, and transparently. Users are informed about how their data is used.",
  },
  {
    icon: Database,
    title: "Purpose Limitation",
    desc: "Data is collected only for specified, explicit, and legitimate purposes. No secondary use without consent.",
  },
  {
    icon: Eye,
    title: "Data Minimization",
    desc: "Only necessary data is collected and processed. We don't hoard information beyond what's required.",
  },
  {
    icon: Clock,
    title: "Storage Limitation",
    desc: "Data is retained only as long as necessary. Automatic deletion after 7 days for repair data.",
  },
  {
    icon: Lock,
    title: "Integrity & Confidentiality",
    desc: "AES-256 encryption, isolated networks, and strict access controls protect all personal data.",
  },
  {
    icon: UserCheck,
    title: "Accountability",
    desc: "Riz.Net maintains detailed audit logs and can demonstrate compliance upon request.",
  },
];

const userRights = [
  {
    right: "Right to Access",
    desc: "Users can request a copy of all personal data we hold about them.",
    gdpr: "Article 15",
  },
  {
    right: "Right to Rectification",
    desc: "Users can correct inaccurate or incomplete personal data.",
    gdpr: "Article 16",
  },
  {
    right: "Right to Erasure",
    desc: "Users can request deletion of their personal data ('Right to be forgotten').",
    gdpr: "Article 17",
  },
  {
    right: "Right to Restrict Processing",
    desc: "Users can limit how we use their data in certain circumstances.",
    gdpr: "Article 18",
  },
  {
    right: "Right to Data Portability",
    desc: "Users can receive their data in a structured, machine-readable format.",
    gdpr: "Article 20",
  },
  {
    right: "Right to Object",
    desc: "Users can object to processing of their data for specific purposes.",
    gdpr: "Article 21",
  },
];

export default function ApiClient() {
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
              <Link href="/docs/api" className="text-white font-medium transition-colors">API</Link>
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
                            ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium"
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
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-8">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/docs" className="hover:text-white transition-colors">Documentation</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-zinc-300">API Overview</span>
            </nav>

            {/* Hero Section */}
            <div className="mb-12">
              <Badge className="mb-4 bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
                <Shield className="w-3 h-3 mr-1" /> Enterprise Compliance
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent mb-4">
                API Overview & Compliance
              </h1>
              <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
                The Riz.Net API is built with enterprise-grade security and full compliance with international 
                data protection regulations, including GDPR, ISO 27001, and Indonesian UU PDP.
              </p>

              {/* Compliance Badges Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-8">
                {complianceBadges.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <Card key={idx} className={cn("bg-zinc-900/40 border-zinc-800/60 hover:border-indigo-500/30 transition-all")}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={cn("w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center border", badge.color)}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-semibold text-white text-sm">{badge.name}</div>
                            <div className="text-xs text-zinc-500">{badge.region}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-green-400">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Verified</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* GDPR Compliance */}
            <section id="gdpr" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Globe className="w-6 h-6 text-blue-400" />
                GDPR Compliance
              </h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                The <strong className="text-white">General Data Protection Regulation (GDPR)</strong> is the EU's comprehensive 
                data privacy law. Riz.Net is fully compliant with all GDPR requirements, ensuring that personal data of 
                EU residents is processed lawfully, transparently, and securely.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {gdprPrinciples.map((principle, idx) => {
                  const Icon = principle.icon;
                  return (
                    <Card key={idx} className="bg-blue-500/5 border-blue-500/20 hover:border-blue-500/40 transition-all">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-3">
                          <Icon className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-semibold text-white mb-1 text-sm">{principle.title}</h3>
                            <p className="text-xs text-zinc-400 leading-relaxed">{principle.desc}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-200 font-medium mb-1">Data Protection Officer (DPO)</p>
                  <p className="text-sm text-blue-300/80">
                    Riz.Net has appointed a dedicated Data Protection Officer to oversee compliance. 
                    Contact: <span className="font-mono">dpo@riznet.id</span>
                  </p>
                </div>
              </div>
            </section>

            {/* International Standards */}
            <section id="international" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Award className="w-6 h-6 text-purple-400" />
                International Standards & Certifications
              </h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                Riz.Net adheres to globally recognized standards for information security, service organization controls, 
                and payment data protection.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: Award,
                    name: "ISO/IEC 27001:2022",
                    desc: "International standard for Information Security Management Systems (ISMS). Ensures systematic approach to managing sensitive company information.",
                    color: "text-purple-400",
                    bg: "bg-purple-500/10",
                    border: "border-purple-500/20",
                  },
                  {
                    icon: FileCheck,
                    name: "SOC 2 Type II",
                    desc: "Audit report demonstrating that Riz.Net's systems meet high standards for security, availability, processing integrity, confidentiality, and privacy.",
                    color: "text-green-400",
                    bg: "bg-green-500/10",
                    border: "border-green-500/20",
                  },
                  {
                    icon: Lock,
                    name: "PCI DSS Level 1",
                    desc: "Highest level of Payment Card Industry Data Security Standard compliance. Required for organizations processing over 6 million transactions annually.",
                    color: "text-indigo-400",
                    bg: "bg-indigo-500/10",
                    border: "border-indigo-500/20",
                  },
                  {
                    icon: Shield,
                    name: "CCPA Compliance",
                    desc: "California Consumer Privacy Act compliance ensures California residents have rights over their personal information, similar to GDPR.",
                    color: "text-orange-400",
                    bg: "bg-orange-500/10",
                    border: "border-orange-500/20",
                  },
                ].map((cert, idx) => {
                  const Icon = cert.icon;
                  return (
                    <Card key={idx} className={cn("bg-zinc-900/40 border-zinc-800/60")}>
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0", cert.bg, cert.border, "border")}>
                            <Icon className={cn("w-6 h-6", cert.color)} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-white mb-1">{cert.name}</h3>
                            <p className="text-sm text-zinc-400 leading-relaxed">{cert.desc}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* Indonesian Legal Protection */}
            <section id="indonesian-law" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Gavel className="w-6 h-6 text-red-400" />
                Indonesian Legal Protection
              </h2>
              <p className="text-zinc-400 mb-6 leading-relaxed">
                As an Indonesian company, Riz.Net operates under the protection of the <strong className="text-white">1945 Constitution (UUD 1945)</strong> 
                and complies with the <strong className="text-white">Personal Data Protection Law (UU PDP No. 27 Tahun 2022)</strong>.
              </p>

              <div className="space-y-4 mb-6">
                <Card className="bg-red-500/5 border-red-500/20">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <Flag className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-white mb-1">UUD 1945 - Constitutional Protection</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          <strong className="text-white">Article 28G Paragraph (1):</strong> "Every person shall have the right to protection of his/her personal self, family, honour, dignity, and property under his/her control..."
                        </p>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-950/50 border border-zinc-800/60">
                      <p className="text-xs text-zinc-300">
                        This constitutional provision guarantees that all Indonesian citizens have the fundamental right to privacy and data protection, which Riz.Net respects and enforces.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-orange-500/5 border-orange-500/20">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <Scale className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-white mb-1">UU PDP No. 27 Tahun 2022</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Indonesia's comprehensive Personal Data Protection Law, effective October 2022, establishes strict requirements for data processing, consent, and user rights.
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "Explicit consent required for data collection",
                        "Data subject rights (access, correction, deletion)",
                        "Mandatory breach notification within 72 hours",
                        "Cross-border data transfer restrictions",
                        "Administrative and criminal sanctions for violations",
                        "Establishment of Data Protection Authority",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-red-200 font-medium mb-1">Legal Sanctions</p>
                  <p className="text-sm text-red-300/80">
                    Violations of UU PDP can result in administrative fines up to <strong className="text-white">2% of annual revenue</strong> and 
                    criminal penalties including imprisonment up to <strong className="text-white">6 years</strong>. Riz.Net maintains strict compliance to protect our users.
                  </p>
                </div>
              </div>
            </section>

            {/* Data Processing Principles */}
            <section id="principles" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Database className="w-6 h-6 text-indigo-400" />
                Data Processing Principles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    icon: Eye,
                    title: "Transparency",
                    desc: "Clear privacy policies and data processing agreements",
                  },
                  {
                    icon: Lock,
                    title: "Encryption",
                    desc: "AES-256 encryption at rest and TLS 1.3 in transit",
                  },
                  {
                    icon: UserCheck,
                    title: "Access Control",
                    desc: "Role-based access with multi-factor authentication",
                  },
                  {
                    icon: Clock,
                    title: "Retention Limits",
                    desc: "Automatic deletion after retention period expires",
                  },
                  {
                    icon: FileCheck,
                    title: "Audit Trails",
                    desc: "Complete logging of all data access and modifications",
                  },
                  {
                    icon: Globe,
                    title: "Data Localization",
                    desc: "Indonesian user data stored in local data centers",
                  },
                ].map((principle, idx) => {
                  const Icon = principle.icon;
                  return (
                    <Card key={idx} className="bg-zinc-900/40 border-zinc-800/60">
                      <CardContent className="p-5">
                        <Icon className="w-8 h-8 text-indigo-400 mb-3" />
                        <h3 className="font-semibold text-white mb-1">{principle.title}</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">{principle.desc}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* User Rights */}
            <section id="user-rights" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <UserCheck className="w-6 h-6 text-green-400" />
                Your Rights Under GDPR & UU PDP
              </h2>
              <p className="text-zinc-400 mb-6">
                Whether you're in the EU, Indonesia, or anywhere else, you have comprehensive rights over your personal data.
              </p>

              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300">Right</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Description</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Legal Basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {userRights.map((right, idx) => (
                      <tr key={idx}>
                        <td className="p-4 font-medium text-white">{right.right}</td>
                        <td className="p-4 text-zinc-400">{right.desc}</td>
                        <td className="p-4">
                          <Badge variant="outline" className="border-indigo-500/30 text-indigo-400 text-xs">
                            {right.gdpr}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-5 rounded-xl bg-green-500/5 border border-green-500/20">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-white mb-1">How to Exercise Your Rights</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-3">
                      To exercise any of these rights, contact our Data Protection Officer at <span className="font-mono text-green-400">dpo@riznet.id</span> or 
                      WhatsApp <span className="font-mono text-green-400">+62 822-5766-0240</span>. We will respond within 30 days.
                    </p>
                    <a
                      href="mailto:dpo@riznet.id"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 text-sm font-medium transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Contact DPO
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Retention */}
            <section id="retention" className="mb-16 scroll-mt-24">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Clock className="w-6 h-6 text-orange-400" />
                Data Retention Policy
              </h2>
              <p className="text-zinc-400 mb-6">
                We retain personal data only as long as necessary to fulfill the purposes for which it was collected.
              </p>

              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/50 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-zinc-900/80 border-b border-zinc-800/60">
                    <tr>
                      <th className="text-left p-4 font-semibold text-zinc-300">Data Type</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Retention Period</th>
                      <th className="text-left p-4 font-semibold text-zinc-300">Legal Basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    <tr>
                      <td className="p-4 text-zinc-400">Repair Records</td>
                      <td className="p-4 text-orange-400">7 days after handover</td>
                      <td className="p-4 text-zinc-400">UU PDP Art. 4</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Customer Accounts</td>
                      <td className="p-4 text-orange-400">Until deletion request</td>
                      <td className="p-4 text-zinc-400">GDPR Art. 5</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Transaction Logs</td>
                      <td className="p-4 text-orange-400">5 years</td>
                      <td className="p-4 text-zinc-400">Tax Law</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Warranty Claims</td>
                      <td className="p-4 text-orange-400">60 days + 1 year</td>
                      <td className="p-4 text-zinc-400">Consumer Protection</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-zinc-400">Backup Data</td>
                      <td className="p-4 text-orange-400">30 days rolling</td>
                      <td className="p-4 text-zinc-400">ISO 27001</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* CTA */}
            <section className="mb-12">
              <div className="p-8 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Privacy-First API</h3>
                <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
                  Build with confidence knowing that Riz.Net's API is fully compliant with international data protection standards 
                  and Indonesian law.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href="/docs/api/auth"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition-colors"
                  >
                    <Code2 className="w-4 h-4" />
                    Get Started
                  </Link>
                  <a
                    href="mailto:dpo@riznet.id"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/30 text-white font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Contact DPO
                  </a>
                </div>
              </div>
            </section>

            {/* Footer Navigation */}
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
                href="/docs/api/auth"
                className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium text-right group"
              >
                <div>
                  <div className="text-xs text-zinc-500">Next</div>
                  <div className="font-medium">Authentication</div>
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
                <Shield className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-semibold text-white">Compliance Status</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-zinc-400">All certifications active</span>
              </div>
            </div>

            <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-zinc-800/60">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-sm font-semibold text-white"> Contact</span>
              </div>
              <p className="text-xs text-zinc-500 mb-2">082257660240</p>
              <Button
                onClick={handleCopyNumber}
                variant="outline"
                size="sm"
                className="w-full border-zinc-700 text-zinc-400 hover:text-white text-xs"
              >
                {copied ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                {copied ? "Copied" : "Copy WhatsApp"}
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}