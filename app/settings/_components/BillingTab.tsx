"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  Crown, Zap, Building2, User, CreditCard,
  FileText, Download, Check, AlertTriangle, ShieldCheck,
  Wallet, Building
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import PaymentModal from "./PaymentModal";

// Di BillingTab.tsx, ganti interface UserProfile dengan ini:

interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  website?: string;
  location?: string;
  email_notifications?: boolean;
  sms_notifications?: boolean;
  push_notifications?: boolean;
  marketing_emails?: boolean;
  security_alerts?: boolean;
  theme?: "light" | "dark" | "system";
  accent_color?: string;
  font_size?: "small" | "medium" | "large";
  density?: "compact" | "comfortable" | "spacious";
  plan?: "free" | "pro" | "enterprise" | null;
  plan_status?: "active" | "trial" | "cancelled" | null;
  plan_expires_at?: string | null;
  two_factor_enabled?: boolean;
}

interface BillingTabProps {
  profile: UserProfile | null;
  loadUserProfile: () => Promise<void>;
}

const PLANS = [
  {
    id: "free",
    name: "Free",
    monthlyPrice: "Rp 0",
    yearlyPrice: "Rp 0",
    description: "Untuk personal & testing",
    features: [
      "3 device repairs/bulan",
      "Email support",
      "Basic tracking",
      "1 team member",
      "1GB storage",
      "Dengan iklan",
    ],
    cta: "Paket Saat Ini",
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: "Rp 299.000",
    yearlyPrice: "Rp 2.990.000",
    description: "Untuk professional & UMKM",
    features: [
      "Unlimited repairs",
      "Priority support 24/7",
      "Advanced analytics",
      "5 team members",
      "50GB storage",
      "API access",
      "Custom branding",
      "Auto backup",
      "✨ Tanpa iklan (Ad-free)",
      "🎁 30 hari free trial",
    ],
    cta: "Upgrade ke Pro",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: "Rp 999.000",
    yearlyPrice: "Rp 9.990.000",
    description: "Untuk perusahaan besar",
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "Unlimited storage",
      "Dedicated account manager",
      "SLA 99.9% uptime",
      "Custom integrations",
      "White-label solution",
      "Priority phone support",
      "✨ Tanpa iklan (Ad-free)",
      "🎁 30 hari free trial",
      "📞 Account manager pribadi",
    ],
    cta: "Upgrade ke Enterprise",
    popular: false,
  },
];

export default function BillingTab({ profile, loadUserProfile }: BillingTabProps) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');
  
  const currentPlan = profile?.plan || "free";
  const isTrial = profile?.plan_status === "trial";

  const handleUpgradeClick = (planId: string) => {
    if (planId === currentPlan) return;
    setSelectedPlan(planId);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async () => {
    await loadUserProfile();
    setShowPaymentModal(false);
    toast.success("Pembayaran berhasil diproses!");
  };

  const handleDownloadInvoice = (invoiceNumber: string) => {
    toast.success(`Mengunduh invoice ${invoiceNumber}...`);
  };

  return (
    <div className="space-y-6">
      {/* Current Plan Overview */}
      <Card className="bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 border-cyan-500/20 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <CardTitle className="text-xl">Langganan Aktif</CardTitle>
                <Badge className={
                  currentPlan === "enterprise" ? "bg-purple-500/20 text-purple-300 border-purple-500/30" :
                  currentPlan === "pro" ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" :
                  "bg-zinc-500/20 text-zinc-300 border-zinc-500/30"
                }>
                  {currentPlan === "pro" && <Zap className="w-3 h-3 mr-1" />}
                  {currentPlan === "enterprise" && <Building2 className="w-3 h-3 mr-1" />}
                  {currentPlan.toUpperCase()}
                </Badge>
                {isTrial && (
                  <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
                    UJI COBA
                  </Badge>
                )}
              </div>
              <CardDescription>
                {isTrial && profile?.plan_expires_at && (
                  <span className="text-yellow-400">
                    🎉 Uji coba gratis berakhir pada {new Date(profile.plan_expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                  </span>
                )}
                {!isTrial && profile?.plan_expires_at && (
                  <span>Perpanjangan berikutnya pada {new Date(profile.plan_expires_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</span>
                )}
                {currentPlan === "free" && "Fitur dasar dengan iklan"}
              </CardDescription>
            </div>
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/20">
              <Crown className="w-8 h-8 text-white"/>
            </div>
          </div>
        </CardHeader>
        {currentPlan === "free" && (
          <CardContent className="pt-0">
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-yellow-300">
                Anda sedang menggunakan <strong>Free Plan</strong> dengan iklan. Upgrade ke Pro untuk akses penuh tanpa iklan.
              </p>
            </div>
          </CardContent>
        )}
        {currentPlan !== "free" && (
          <CardContent className="pt-0">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-zinc-700">
                <CreditCard className="w-4 h-4 mr-2" />
                Kelola Pembayaran
              </Button>
              <Button variant="ghost" size="sm" className="text-zinc-400 hover:text-white">
                Batalkan Langganan
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Billing Cycle Toggle & Plans */}
      <div>
        <div className="flex items-center justify-center gap-2 mb-6 p-1 bg-zinc-800/50 border border-zinc-700/50 rounded-lg w-fit mx-auto">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
              billingCycle === 'monthly' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Bulanan
          </button>
          <button
            onClick={() => setBillingCycle('annually')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
              billingCycle === 'annually' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Tahunan
            <Badge className="bg-green-500/20 text-green-300 border-green-500/30 text-[10px] py-0 px-1.5">Hemat 17%</Badge>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => {
            const isCurrent = currentPlan === plan.id;
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            const period = billingCycle === 'monthly' ? '/bulan' : '/tahun';
            
            return (
              <Card
                key={plan.id}
                className={`bg-zinc-900/30 border-zinc-800/50 relative transition-all hover:border-zinc-700 backdrop-blur-sm ${
                  plan.popular ? "ring-2 ring-cyan-500/50 shadow-lg shadow-cyan-500/10" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg border-0">
                      <Zap className="w-3 h-3 mr-1" /> PALING POPULER
                    </Badge>
                  </div>
                )}
                
                <CardHeader>
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`p-2 rounded-lg ${
                      plan.id === "free" ? "bg-zinc-800" :
                      plan.id === "pro" ? "bg-cyan-500/20" : "bg-purple-500/20"
                    }`}>
                      {plan.id === "free" && <User className="w-5 h-5 text-zinc-300" />}
                      {plan.id === "pro" && <Zap className="w-5 h-5 text-cyan-400" />}
                      {plan.id === "enterprise" && <Building2 className="w-5 h-5 text-purple-400" />}
                    </div>
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-3xl font-bold">{price}</span>
                    <span className="text-zinc-400 text-sm">{period}</span>
                  </div>
                  {billingCycle === 'annually' && plan.id !== 'free' && (
                    <p className="text-xs text-green-400 mb-2">Ditagih secara tahunan</p>
                  )}
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-zinc-300">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => handleUpgradeClick(plan.id)}
                    disabled={isCurrent}
                    variant={isCurrent ? "outline" : "default"}
                    className={
                      isCurrent ? "w-full border-zinc-700" :
                      plan.popular ? "w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600" :
                      "w-full bg-zinc-800 hover:bg-zinc-700"
                    }
                  >
                    {isCurrent ? (
                      isTrial ? "Uji Coba Aktif" : "Paket Saat Ini"
                    ) : (
                      plan.cta
                    )}
                  </Button>

                  {plan.id !== "free" && !isCurrent && (
                    <p className="text-xs text-center text-zinc-500">
                      🎁 30 hari uji coba gratis • Tanpa komitmen
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Payment Methods & Security */}
      <Card className="bg-zinc-900/30 border-zinc-800/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-400" />
            <CardTitle className="text-xl">Pembayaran Aman & Terverifikasi</CardTitle>
          </div>
          <CardDescription>
            Kami bekerja sama dengan payment gateway berstandar internasional untuk memastikan setiap transaksi Anda aman, terenkripsi, dan sesuai dengan standar kepatuhan industri.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-zinc-800/30 border border-zinc-700/50 rounded-lg">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-cyan-400" />
                Kartu Kredit / Debit
              </h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">Visa</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">Mastercard</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">JCB</Badge>
              </div>
            </div>
            <div className="p-4 bg-zinc-800/30 border border-zinc-700/50 rounded-lg">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-400" />
                Transfer Bank (Virtual Account)
              </h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">BCA</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">Mandiri</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">BNI</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">BRI</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">Permata</Badge>
              </div>
            </div>
            <div className="p-4 bg-zinc-800/30 border border-zinc-700/50 rounded-lg">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-purple-400" />
                E-Wallet & QRIS
              </h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">GoPay</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">OVO</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">Dana</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">ShopeePay</Badge>
                <Badge variant="outline" className="border-zinc-700 text-zinc-300">QRIS</Badge>
              </div>
            </div>
            <div className="p-4 bg-zinc-800/30 border border-zinc-700/50 rounded-lg">
              <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                Keamanan & Kepatuhan
              </h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-green-500/30 text-green-300">PCI-DSS</Badge>
                <Badge variant="outline" className="border-green-500/30 text-green-300">SSL 256-bit</Badge>
                <Badge variant="outline" className="border-green-500/30 text-green-300">ISO 27001</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Billing History */}
      <Card className="bg-zinc-900/30 border-zinc-800/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl">Riwayat Transaksi & Invoice</CardTitle>
            <CardDescription>Pantau semua transaksi dan unduh invoice Anda</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="border-zinc-700">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-zinc-800/50 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-zinc-800/30 text-zinc-400 border-b border-zinc-800/50">
                <tr>
                  <th className="text-left p-3 font-medium">Invoice</th>
                  <th className="text-left p-3 font-medium">Tanggal</th>
                  <th className="text-left p-3 font-medium">Paket</th>
                  <th className="text-left p-3 font-medium">Jumlah</th>
                  <th className="text-left p-3 font-medium">Status</th>
                  <th className="text-right p-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {[
                  { id: "INV-2026-0601", date: "23 Jun 2026", amount: "Rp 299.000", status: "Paid", plan: "Pro", method: "Credit Card" },
                  { id: "INV-2026-0501", date: "23 May 2026", amount: "Rp 299.000", status: "Paid", plan: "Pro", method: "Bank Transfer" },
                  { id: "INV-2026-0401", date: "23 Apr 2026", amount: "Rp 0", status: "Trial", plan: "Pro", method: "Free Trial" },
                ].map((inv, i) => (
                  <tr key={i} className="hover:bg-zinc-800/20 transition-colors">
                    <td className="p-3 font-mono text-xs text-zinc-300">{inv.id}</td>
                    <td className="p-3 text-zinc-400">{inv.date}</td>
                    <td className="p-3 text-zinc-300">{inv.plan}</td>
                    <td className="p-3 font-semibold text-white">{inv.amount}</td>
                    <td className="p-3">
                      <Badge className={
                        inv.status === "Paid" ? "bg-green-500/20 text-green-300 border-green-500/30" :
                        inv.status === "Trial" ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" :
                        inv.status === "Failed" ? "bg-red-500/20 text-red-300 border-red-500/30" :
                        "bg-zinc-500/20 text-zinc-300 border-zinc-500/30"
                      }>
                        {inv.status === "Paid" ? "Lunas" : inv.status === "Trial" ? "Uji Coba" : inv.status}
                      </Badge>
                    </td>
                    <td className="p-3 text-right">
                      <Button variant="ghost" size="sm" onClick={() => handleDownloadInvoice(inv.id)} className="text-zinc-400 hover:text-white">
                        <Download className="w-4 h-4 mr-1" />
                        PDF
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between mt-4 text-sm text-zinc-500">
            <span>Menampilkan 3 dari 3 transaksi</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled className="border-zinc-700">Sebelumnya</Button>
              <Button variant="outline" size="sm" disabled className="border-zinc-700">Berikutnya</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {showPaymentModal && selectedPlan && (
        <PaymentModal
          planId={selectedPlan}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}