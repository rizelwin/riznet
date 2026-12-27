"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Calendar,
  TrendingUp,
  Crown,
} from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { getCurrentSubscription } from "@/lib/actions/payment";
import { pricingPlans } from "@/data/pricing-plans";

type Subscription = NonNullable<
  Awaited<ReturnType<typeof getCurrentSubscription>>
>;

export function CurrentPlan() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadSubscription() {
      try {
        const data = await getCurrentSubscription();

        if (active) {
          setSubscription(data);
        }
      } catch (error) {
        console.error("Failed to load subscription:", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSubscription();

    return () => {
      active = false;
    };
  }, []);

  const planData = subscription
    ? pricingPlans.find((p) => p.id === subscription.plan_id)
    : null;

  const planName = planData?.name || "Free";
  const monthlyPrice = planData?.monthlyPrice || 0;
  const status = subscription?.status || "inactive";
  const expiresAt = subscription?.current_period_end;

  const getStatusBadge = () => {
    switch (status) {
      case "active":
        return (
          <Badge variant="success">
            <CheckCircle2 className="w-3 h-3" /> Active
          </Badge>
        );
      case "cancelled":
        return (
          <Badge variant="warning">
            <AlertCircle className="w-3 h-3" /> Cancelled
          </Badge>
        );
      case "expired":
        return (
          <Badge variant="danger">
            <AlertCircle className="w-3 h-3" /> Expired
          </Badge>
        );
      default:
        return (
          <Badge variant="default">
            <AlertCircle className="w-3 h-3" /> Inactive
          </Badge>
        );
    }
  };

  const getDaysRemaining = () => {
    if (!expiresAt) return null;

    const end = new Date(expiresAt);
    const now = new Date();

    return Math.ceil(
      (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
  };

  const daysRemaining = getDaysRemaining();

  return (
    <Card variant="glass">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-[#00d4aa]" />
          Paket Saat Ini
        </CardTitle>
        <CardDescription>
          Informasi langganan dan penagihan Anda
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {loading ? (
          <div className="py-6 text-center text-sm text-zinc-400">
            Memuat informasi langganan...
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00d4aa]/20 to-blue-500/20 border border-[#00d4aa]/30 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-[#00d4aa]" />
                </div>

                <div>
                  <p className="text-sm text-zinc-400">
                    Paket Saat Ini
                  </p>
                  <p className="text-2xl font-bold text-zinc-100 capitalize">
                    {planName}
                  </p>

                  {monthlyPrice > 0 && (
                    <p className="text-sm text-[#00d4aa] mt-0.5">
                      Rp {monthlyPrice.toLocaleString("id-ID")}/bulan
                    </p>
                  )}
                </div>
              </div>

              {getStatusBadge()}
            </div>

            {subscription && (
              <div className="grid grid-cols-2 gap-4 p-4 bg-zinc-900/50 rounded-lg border border-zinc-800/60">
                <div>
                  <p className="text-xs text-zinc-500 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Periode Saat Ini
                  </p>
                  <p className="text-sm text-zinc-200 font-medium">
                    {new Date(
                      subscription.current_period_start
                    ).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-zinc-500 mb-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Berakhir Pada
                  </p>
                  <p className="text-sm text-zinc-200 font-medium">
                    {new Date(
                      subscription.current_period_end
                    ).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            )}

            {daysRemaining !== null && (
              <div
                className={`p-3 rounded-lg border ${
                  daysRemaining <= 3
                    ? "bg-red-500/10 border-red-500/20 text-red-400"
                    : daysRemaining <= 7
                      ? "bg-yellow-500/10 border-yellow-500/20 text-yellow-400"
                      : "bg-[#00d4aa]/10 border-[#00d4aa]/20 text-[#00d4aa]"
                }`}
              >
                <p className="text-sm font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {daysRemaining <= 0
                    ? "Paket Anda telah kadaluarsa"
                    : daysRemaining <= 7
                      ? `Sisa ${daysRemaining} hari sebelum perpanjangan`
                      : `${daysRemaining} hari tersisa dalam periode ini`}
                </p>
              </div>
            )}

            {planData && (
              <div className="pt-4 border-t border-zinc-800/60">
                <p className="text-xs text-zinc-500 mb-2">
                  Fitur yang Anda dapatkan:
                </p>

                <ul className="space-y-1.5">
                  {planData.features.slice(0, 3).map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00d4aa] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
