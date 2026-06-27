import { createClient } from "@/lib/supabase/server";

export interface SubscriptionStatus {
  plan: "free" | "pro" | "enterprise";
  status: "active" | "trial" | "expired" | "cancelled";
  expires_at: string | null;
  is_ad_free: boolean;
  days_remaining: number | null;
}

export async function getSubscriptionStatus(userId?: string): Promise<SubscriptionStatus> {
  const supabase = await createClient();
  
  let user_id = userId;
  if (!user_id) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return {
        plan: "free",
        status: "active",
        expires_at: null,
        is_ad_free: false,
        days_remaining: null,
      };
    }
    user_id = user.id;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("plan, plan_status, plan_expires_at")
    .eq("id", user_id)
    .single();

  if (!profile) {
    return {
      plan: "free",
      status: "active",
      expires_at: null,
      is_ad_free: false,
      days_remaining: null,
    };
  }

  const plan = (profile.plan || "free") as SubscriptionStatus["plan"];
  let status = (profile.plan_status || "active") as SubscriptionStatus["status"];
  let expires_at = profile.plan_expires_at;
  let days_remaining: number | null = null;

  if (expires_at) {
    const expDate = new Date(expires_at);
    const now = new Date();
    const diffMs = expDate.getTime() - now.getTime();
    days_remaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (days_remaining <= 0) {
      status = "expired";
      await supabase
        .from("profiles")
        .update({
          plan: "free",
          plan_status: "active",
          plan_expires_at: null,
        })
        .eq("id", user_id);
      
      return {
        plan: "free",
        status: "active",
        expires_at: null,
        is_ad_free: false,
        days_remaining: null,
      };
    }
  }

  const is_ad_free = plan === "pro" || plan === "enterprise";

  return {
    plan,
    status,
    expires_at,
    is_ad_free,
    days_remaining,
  };
}

export async function isUserAdFree(): Promise<boolean> {
  const status = await getSubscriptionStatus();
  return status.is_ad_free;
}