"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CreditCard, Crown, TrendingUp, Calendar, Download,
  Eye, CheckCircle2, AlertCircle, Clock, Loader2,
  Zap, Shield, Star, ArrowRight, RefreshCw, Filter,
  Search, FileText, Receipt, DollarSign, BadgeCheck,
  Sparkles, Gift, Timer, AlertTriangle, X, Check,
  ChevronRight, Package, Users,Copy, Database, Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AccountLayout from "@/components/account/AccountLayout";
import { pricingPlans, formatPrice } from "@/data/pricing-plans";

// Types
interface Invoice {
  id: string;
  invoice_number: string;
  plan: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  date: string;
  items?: {
    description: string;
    quantity: number;
    unit_price: number;
    total: number;
  }[];
}

interface PaymentMethod {
  id: string;
  type: "card" | "bank_transfer" | "ewallet";
  name: string;
  number: string;
  holder: string;
  expiry?: string;
  is_default: boolean;
  icon: string;
}

interface Subscription {
  id: string;
  plan_id: string;
  plan_name: string;
  status: "active" | "trial" | "cancelled" | "expired" | "paused";
  monthly_price: number;
  yearly_price: number;
  billing_cycle: "monthly" | "yearly";
  current_period_start: string;
  current_period_end: string;
  next_billing_date: string;
  cancel_at_period_end: boolean;
  features: string[];
  usage: {
    api_calls: { used: number; limit: number };
    storage: { used: number; limit: number };
    team_members: { used: number; limit: number };
  };
}

export default function BillingClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "paid" | "pending" | "failed">("all");
  const [filterPeriod, setFilterPeriod] = useState<"all" | "month" | "year">("all");

  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [isYearly, setIsYearly] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>("");
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [upgradeStep, setUpgradeStep] = useState<"confirm" | "processing" | "success">("confirm");

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      type: "bank_transfer",
      name: "BCA",
      number: "1234567890",
      holder: "RizelWinhaner",
      is_default: true,
      icon: "🏦",
    },
    {
      id: "2",
      type: "ewallet",
      name: "OVO",
      number: "0822-5766-0240",
      holder: "Rizelwinhaner",
      is_default: false,
      icon: "💳",
    },
    {
      id: "3",
      type: "bank_transfer",
      name: "Mandiri",
      number: "0987654321",
      holder: "RizelWinhaner",
      is_default: false,
      icon: "",
    },
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: "1",
      invoice_number: "INV-2026-007",
      plan: "Pro",
      amount: 299000,
      status: "paid",
      date: "2026-07-06",
      items: [
        { description: "Pro Plan - Monthly", quantity: 1, unit_price: 299000, total: 299000 },
      ],
    },
    {
      id: "2",
      invoice_number: "INV-2026-006",
      plan: "Pro",
      amount: 299000,
      status: "paid",
      date: "2026-06-06",
      items: [
        { description: "Pro Plan - Monthly", quantity: 1, unit_price: 299000, total: 299000 },
      ],
    },
    {
      id: "3",
      invoice_number: "INV-2026-005",
      plan: "Basic",
      amount: 199000,
      status: "paid",
      date: "2026-05-06",
      items: [
        { description: "Basic Plan - Monthly", quantity: 1, unit_price: 199000, total: 199000 },
      ],
    },
    {
      id: "4",
      invoice_number: "INV-2026-004",
      plan: "Basic",
      amount: 199000,
      status: "paid",
      date: "2026-04-06",
      items: [
        { description: "Basic Plan - Monthly", quantity: 1, unit_price: 199000, total: 199000 },
      ],
    },
    {
      id: "5",
      invoice_number: "INV-2026-003",
      plan: "Basic",
      amount: 199000,
      status: "failed",
      date: "2026-03-06",
      items: [
        { description: "Basic Plan - Monthly", quantity: 1, unit_price: 199000, total: 199000 },
      ],
    },
  ]);

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockSubscription: Subscription = {
        id: "sub_123456",
        plan_id: "pro",
        plan_name: "Pro",
        status: "active",
        monthly_price: 299000,
        yearly_price: 2990000,
        billing_cycle: "monthly",
        current_period_start: "2026-07-06",
        current_period_end: "2026-08-06",
        next_billing_date: "2026-08-06",
        cancel_at_period_end: false,
        features: pricingPlans.find(p => p.id === "pro")?.features || [],
        usage: {
          api_calls: { used: 45230, limit: 100000 },
          storage: { used: 2.4, limit: 10 },
          team_members: { used: 3, limit: 10 },
        },
      };
      
      setSubscription(mockSubscription);
    } catch (error) {
      console.error("Failed to load subscription:", error);
      toast.error("Failed to load subscription");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyPayment = (method: PaymentMethod) => {
    const text = method.number.replace(/-/g, "");
    navigator.clipboard.writeText(text);
    setCopiedId(method.id);
    toast.success(`${method.name} number copied`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleUpgrade = (planId: string) => {
    setSelectedPlanId(planId);
    setUpgradeStep("confirm");
    setShowUpgradeModal(true);
  };

  const confirmUpgrade = async () => {
    setUpgradeStep("processing");
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setUpgradeStep("success");
      toast.success("Plan upgraded successfully!");
      setTimeout(() => {
        setShowUpgradeModal(false);
        loadSubscription();
      }, 2000);
    } catch (error) {
      toast.error("Failed to upgrade plan");
      setUpgradeStep("confirm");
    }
  };

  const handleCancelSubscription = async () => {
    if (!cancelReason.trim()) {
      toast.error("Please provide a reason for cancellation");
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (subscription) {
        setSubscription({ ...subscription, cancel_at_period_end: true });
      }
      toast.success("Subscription will be cancelled at period end");
      setShowCancelModal(false);
      setCancelReason("");
    } catch (error) {
      toast.error("Failed to cancel subscription");
    } finally {
      setLoading(false);
    }
  };

  const handleResumeSubscription = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      if (subscription) {
        setSubscription({ ...subscription, cancel_at_period_end: false });
      }
      toast.success("Subscription resumed");
    } catch (error) {
      toast.error("Failed to resume subscription");
    }
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.invoice_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         inv.plan.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || inv.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      paid: "bg-green-500/10 text-green-400 border-green-500/20",
      pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
      failed: "bg-red-500/10 text-red-400 border-red-500/20",
      active: "bg-green-500/10 text-green-400 border-green-500/20",
      trial: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
      expired: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
    };
    return styles[status] || styles.active;
  };

  const calculateSavings = (monthly: number, yearly: number) => {
    const yearlyTotal = monthly * 12;
    const savings = yearlyTotal - yearly;
    const percentage = Math.round((savings / yearlyTotal) * 100);
    return { savings, percentage };
  };

  const currentPlan = pricingPlans.find(p => p.id === subscription?.plan_id);
  const { savings, percentage } = currentPlan 
    ? calculateSavings(currentPlan.monthlyPrice, currentPlan.yearlyPrice)
    : { savings: 0, percentage: 0 };

  return (
    <AccountLayout
      title="Billing & Subscription"
      description="Manage your subscription, billing history, and payment methods"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#00d4aa]/10">
                <Crown className="w-5 h-5 text-[#00d4aa]" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Current Plan</p>
                <p className="text-lg font-bold text-zinc-100">
                  {subscription?.plan_name || "Free"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <DollarSign className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Monthly Spend</p>
                <p className="text-lg font-bold text-zinc-100">
                  {formatPrice(subscription?.monthly_price || 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <Calendar className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Next Billing</p>
                <p className="text-lg font-bold text-zinc-100">
                  {subscription ? new Date(subscription.next_billing_date).toLocaleDateString("id-ID", { day: "numeric", month: "short" }) : "-"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <Receipt className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Total Invoices</p>
                <p className="text-lg font-bold text-zinc-100">
                  {invoices.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl">
          <TabsTrigger value="overview" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            Overview
          </TabsTrigger>
          <TabsTrigger value="invoices" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            Invoices
          </TabsTrigger>
          <TabsTrigger value="payment" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            Payment Methods
          </TabsTrigger>
          <TabsTrigger value="plans" className="data-[state=active]:bg-[#00d4aa]/10 data-[state=active]:text-[#00d4aa]">
            Change Plan
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card className="bg-gradient-to-br from-[#00d4aa]/5 via-cyan-500/5 to-blue-500/5 border-[#00d4aa]/30 backdrop-blur-xl">
            <CardHeader className="border-b border-[#00d4aa]/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#00d4aa]/20">
                    <Crown className="w-6 h-6 text-[#00d4aa]" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-zinc-100">
                      {subscription?.plan_name || "Free"} Plan
                    </CardTitle>
                    <CardDescription className="text-zinc-400">
                      {subscription?.billing_cycle === "yearly" ? "Yearly" : "Monthly"} subscription
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getStatusBadge(subscription?.status || "inactive")}>
                  {subscription?.status === "active" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                  {subscription?.status === "trial" && <Clock className="w-3 h-3 mr-1" />}
                  {(subscription?.status || "inactive").toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Current Period</p>
                  <p className="text-sm font-medium text-zinc-200">
                    {subscription ? new Date(subscription.current_period_start).toLocaleDateString("id-ID") : "-"} - {subscription ? new Date(subscription.current_period_end).toLocaleDateString("id-ID") : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Next Billing Date</p>
                  <p className="text-sm font-medium text-zinc-200">
                    {subscription ? new Date(subscription.next_billing_date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Amount</p>
                  <p className="text-lg font-bold text-[#00d4aa]">
                    {formatPrice(subscription?.monthly_price || 0)}
                    <span className="text-xs text-zinc-500 font-normal">/month</span>
                  </p>
                </div>
              </div>

              {subscription && (
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#00d4aa]" />
                    Usage This Period
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <UsageBar
                      label="API Calls"
                      used={subscription.usage.api_calls.used}
                      limit={subscription.usage.api_calls.limit}
                      icon={<Globe className="w-4 h-4" />}
                      color="from-[#00d4aa] to-cyan-500"
                    />
                    <UsageBar
                      label="Storage"
                      used={subscription.usage.storage.used}
                      limit={subscription.usage.storage.limit}
                      unit="GB"
                      icon={<Database className="w-4 h-4" />}
                      color="from-blue-500 to-indigo-500"
                    />
                    <UsageBar
                      label="Team Members"
                      used={subscription.usage.team_members.used}
                      limit={subscription.usage.team_members.limit}
                      icon={<Users className="w-4 h-4" />}
                      color="from-purple-500 to-pink-500"
                    />
                  </div>
                </div>
              )}

              {subscription?.cancel_at_period_end && (
                <div className="mt-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-yellow-300 text-sm">Subscription Cancellation Scheduled</p>
                      <p className="text-xs text-yellow-200/70 mt-1">
                        Your subscription will be cancelled on {new Date(subscription.current_period_end).toLocaleDateString("id-ID")}. You can resume it anytime before that date.
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={handleResumeSubscription}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white"
                    >
                      Resume
                    </Button>
                  </div>
                </div>
              )}

              <Separator className="bg-zinc-800/50 my-6" />

              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => setActiveTab("plans")}
                  className="bg-[#00d4aa] hover:bg-[#00b894]"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Upgrade Plan
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveTab("invoices")}
                  className="border-zinc-700"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  View Invoices
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowCancelModal(true)}
                  className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                  disabled={subscription?.cancel_at_period_end}
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel Subscription
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Recent Invoices</CardTitle>
                  <CardDescription className="text-zinc-400">Your last 3 invoices</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTab("invoices")}
                  className="text-[#00d4aa]"
                >
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                {invoices.slice(0, 3).map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-zinc-800/50">
                        <Receipt className="w-4 h-4 text-zinc-400" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-zinc-200 font-mono">{inv.invoice_number}</p>
                        <p className="text-xs text-zinc-500">
                          {new Date(inv.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} • {inv.plan} Plan
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-semibold text-zinc-200">{formatPrice(inv.amount)}</p>
                      <Badge className={getStatusBadge(inv.status)}>
                        {inv.status.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Billing History</CardTitle>
                  <CardDescription className="text-zinc-400">View all your past invoices and payment history</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-zinc-700">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <Input
                    placeholder="Search invoices..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 bg-zinc-950/50 border-zinc-800"
                  />
                </div>
                <Select value={filterStatus} onValueChange={(v: any) => setFilterStatus(v)}>
                  <SelectTrigger className="w-full md:w-40 bg-zinc-950/50 border-zinc-800">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {filteredInvoices.length === 0 ? (
                <div className="text-center py-12">
                  <Receipt className="w-12 h-12 mx-auto mb-3 text-zinc-600" />
                  <p className="text-zinc-400">No invoices found</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredInvoices.map((inv) => (
                    <div
                      key={inv.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-zinc-950/50 border border-zinc-800 hover:border-zinc-700 transition-all"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-zinc-800/50">
                          <Receipt className="w-4 h-4 text-zinc-400" />
                        </div>
                        <div>
                          <p className="font-medium text-sm text-zinc-200 font-mono">{inv.invoice_number}</p>
                          <p className="text-xs text-zinc-500">
                            {new Date(inv.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })} • {inv.plan} Plan
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="font-semibold text-zinc-200">{formatPrice(inv.amount)}</p>
                        <Badge className={getStatusBadge(inv.status)}>
                          {inv.status.toUpperCase()}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-200">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-200">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardHeader className="border-b border-zinc-800/60 bg-zinc-900/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-zinc-100">Payment Methods</CardTitle>
                  <CardDescription className="text-zinc-400">Manage your payment methods for billing</CardDescription>
                </div>
                <Button size="sm" className="bg-[#00d4aa] hover:bg-[#00b894]">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Add Payment Method
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className={`p-4 rounded-lg border transition-all ${
                    method.is_default
                      ? "bg-[#00d4aa]/5 border-[#00d4aa]/30"
                      : "bg-zinc-950/50 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{method.icon}</div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-zinc-200">{method.name}</p>
                          {method.is_default && (
                            <Badge className="bg-[#00d4aa]/10 text-[#00d4aa] border-[#00d4aa]/20 text-xs">
                              <BadgeCheck className="w-3 h-3 mr-1" />
                              Default
                            </Badge>
                          )}
                        </div>
                        <p className="text-lg font-mono font-bold text-white mt-1">
                          {method.number}
                        </p>
                        <p className="text-xs text-zinc-400">a.n. {method.holder}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopyPayment(method)}
                        className="border-zinc-700"
                      >
                        {copiedId === method.id ? (
                          <>
                            <Check className="w-3 h-3 mr-1" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 mr-1" /> Copy
                          </>
                        )}
                      </Button>
                      {!method.is_default && (
                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plans" className="space-y-6">
          <Card className="bg-zinc-900/40 border-zinc-800/60 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-center gap-4">
                <span className={`text-sm font-medium ${!isYearly ? "text-zinc-100" : "text-zinc-500"}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setIsYearly(!isYearly)}
                  className={`relative w-14 h-7 rounded-full transition-colors ${
                    isYearly ? "bg-[#00d4aa]" : "bg-zinc-700"
                  }`}
                >
                  <div
                    className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${
                      isYearly ? "translate-x-8" : "translate-x-1"
                    }`}
                  />
                </button>
                <span className={`text-sm font-medium ${isYearly ? "text-zinc-100" : "text-zinc-500"}`}>
                  Yearly
                </span>
                {isYearly && (
                  <Badge className="bg-green-500/10 text-green-400 border-green-500/20">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Save {percentage}%
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingPlans.map((plan) => {
              const isCurrentPlan = subscription?.plan_id === plan.id;
              const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
              const planSavings = calculateSavings(plan.monthlyPrice, plan.yearlyPrice);

              return (
                <Card
                  key={plan.id}
                  className={`backdrop-blur-xl transition-all ${
                    plan.popular
                      ? "bg-gradient-to-br from-[#00d4aa]/10 to-cyan-500/10 border-[#00d4aa]/50 ring-2 ring-[#00d4aa]/30"
                      : "bg-zinc-900/40 border-zinc-800/60"
                  }`}
                >
                  <CardHeader className="border-b border-zinc-800/60">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-zinc-100">
                          {plan.name}
                        </CardTitle>
                        <CardDescription className="text-zinc-400">
                          {plan.description}
                        </CardDescription>
                      </div>
                      {plan.popular && (
                        <Badge className="bg-[#00d4aa] text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="mb-6">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-zinc-100">
                          {formatPrice(price)}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-500 mt-1">
                        {isYearly ? "/tahun" : "/bulan"}
                      </p>
                      {isYearly && planSavings.savings > 0 && (
                        <p className="text-xs text-green-400 mt-2 flex items-center gap-1">
                          <Gift className="w-3 h-3" />
                          Hemat {formatPrice(planSavings.savings)}/tahun
                        </p>
                      )}
                    </div>

                    <ul className="space-y-2 mb-6">
                      {plan.features.slice(0, 6).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                          <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      className={`w-full ${
                        isCurrentPlan
                          ? "bg-zinc-800 text-zinc-400 cursor-not-allowed"
                          : plan.popular
                          ? "bg-[#00d4aa] hover:bg-[#00b894]"
                          : "bg-zinc-800 hover:bg-zinc-700"
                      }`}
                      disabled={isCurrentPlan}
                      onClick={() => handleUpgrade(plan.id)}
                    >
                      {isCurrentPlan ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Current Plan
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 mr-2" />
                          {subscription && pricingPlans.findIndex(p => p.id === plan.id) > pricingPlans.findIndex(p => p.id === subscription.plan_id)
                            ? `Upgrade to ${plan.name}`
                            : `Switch to ${plan.name}`}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          {upgradeStep === "confirm" && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-[#00d4aa]">
                  <Zap className="w-5 h-5" />
                  Upgrade Plan
                </DialogTitle>
                <DialogDescription className="text-zinc-400">
                  Confirm your plan upgrade
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {(() => {
                  const plan = pricingPlans.find(p => p.id === selectedPlanId);
                  if (!plan) return null;
                  const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
                  return (
                    <>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-[#00d4aa]/10 to-cyan-500/10 border border-[#00d4aa]/20">
                        <p className="text-xs text-zinc-400 mb-1">Upgrade ke</p>
                        <p className="text-2xl font-bold text-zinc-100">{plan.name}</p>
                        <p className="text-lg font-semibold text-[#00d4aa] mt-2">
                          {formatPrice(price)}{isYearly ? "/tahun" : "/bulan"}
                        </p>
                      </div>
                      <ul className="space-y-2">
                        {plan.features.slice(0, 5).map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                            <Check className="w-4 h-4 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  );
                })()}
              </div>

              <DialogFooter className="flex gap-2">
                <Button variant="outline" onClick={() => setShowUpgradeModal(false)} className="border-zinc-700">
                  Batal
                </Button>
                <Button onClick={confirmUpgrade} className="bg-[#00d4aa] hover:bg-[#00b894]">
                  Konfirmasi Upgrade
                </Button>
              </DialogFooter>
            </>
          )}

          {upgradeStep === "processing" && (
            <div className="text-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-[#00d4aa] mx-auto mb-4" />
              <p className="text-zinc-300 font-medium">Memproses upgrade...</p>
              <p className="text-sm text-zinc-500 mt-2">Mohon tunggu sebentar</p>
            </div>
          )}

          {upgradeStep === "success" && (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-xl font-bold text-zinc-100 mb-2">Upgrade Berhasil!</p>
              <p className="text-sm text-zinc-400">
                Akun Anda telah diupgrade ke {pricingPlans.find(p => p.id === selectedPlanId)?.name}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showCancelModal} onOpenChange={setShowCancelModal}>
        <DialogContent className="bg-zinc-900 border-zinc-800 text-zinc-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="w-5 h-5" />
              Cancel Subscription
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              This action will cancel your subscription at the end of the current period
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <div className="flex gap-3">
                <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-300 mb-1">Peringatan</p>
                  <p className="text-sm text-zinc-400">
                    Jika Anda membatalkan langganan, Anda akan kehilangan akses ke fitur premium
                    setelah periode billing saat ini berakhir.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 text-sm">
                Alasan pembatalan (opsional)
              </Label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                rows={3}
                placeholder="Ceritakan alasan Anda..."
                className="w-full px-3 py-2 rounded-lg bg-zinc-950/50 border border-zinc-800 text-white resize-none focus:outline-none focus:ring-2 focus:ring-red-500/50"
              />
            </div>
          </div>

          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setShowCancelModal(false)} className="border-zinc-700 flex-1">
              Tetap Langganan
            </Button>
            <Button
              onClick={handleCancelSubscription}
              disabled={loading}
              variant="destructive"
              className="flex-1"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              Ya, Batalkan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AccountLayout>
  );
}

function UsageBar({
  label,
  used,
  limit,
  unit = "",
  icon,
  color,
}: {
  label: string;
  used: number;
  limit: number;
  unit?: string;
  icon: React.ReactNode;
  color: string;
}) {
  const percentage = Math.min((used / limit) * 100, 100);
  const isNearLimit = percentage > 80;

  return (
    <div className="p-4 rounded-lg bg-zinc-950/50 border border-zinc-800">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-zinc-400">{icon}</span>
          <p className="text-sm font-medium text-zinc-200">{label}</p>
        </div>
        <p className={`text-xs font-mono ${isNearLimit ? "text-red-400" : "text-zinc-400"}`}>
          {used}{unit} / {limit}{unit}
        </p>
      </div>
      <div className="w-full bg-zinc-800 rounded-full h-2">
        <div
          className={`h-2 rounded-full bg-gradient-to-r ${color} transition-all`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-xs text-zinc-500 mt-2">{percentage.toFixed(1)}% used</p>
    </div>
  );
}