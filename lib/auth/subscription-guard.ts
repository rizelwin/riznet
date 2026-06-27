import { getSubscriptionStatus } from "@/lib/subscription";
import { redirect } from "next/navigation";

export async function requireProPlan() {
  const status = await getSubscriptionStatus();
  
  if (status.plan === "free") {
    redirect("/settings?tab=billing&upgrade=pro");
  }
  
  return status;
}

export async function requireEnterprisePlan() {
  const status = await getSubscriptionStatus();
  
  if (status.plan !== "enterprise") {
    redirect("/settings?tab=billing&upgrade=enterprise");
  }
  
  return status;
}