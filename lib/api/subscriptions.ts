import { postEdgeFunction } from '@/lib/api/edge-function';

const VERIFY_SUBSCRIPTION_FUNCTION = 'settings-verify-subscription';

export interface SubscriptionStatus {
  plan: "free" | "pro" | "enterprise";
  is_ad_free: boolean;
  days_remaining: number | null;
}

export interface UserProfile {
  role: string;
  full_name: string;
  avatar_url: string;
}

export interface VerifySubscriptionResponse {
  success: boolean;
  subscription: any | null;
  profile: UserProfile | null;
  is_admin: boolean;
  error?: string;
}

export async function verifySubscription(): Promise<VerifySubscriptionResponse> {
  try {
    const data = await postEdgeFunction<VerifySubscriptionResponse>(
      VERIFY_SUBSCRIPTION_FUNCTION, 
      {}, 
      { requireAuth: true }
    );

    if (!data.success) {
      throw new Error(data.error || 'Failed to verify subscription');
    }

    return data;
  } catch (error: any) {
    console.error('[Subscriptions] Error verifying subscription:', error);
    throw new Error(error.message || 'Failed to verify subscription');
  }
}

export async function getSubscriptionStatus(): Promise<SubscriptionStatus> {
  try {
    const data = await verifySubscription();
    
    if (!data.subscription) {
      return {
        plan: "free",
        is_ad_free: false,
        days_remaining: null,
      };
    }

    const subscription = data.subscription;
    const plan = subscription.plan || subscription.metadata?.plan || "pro";
    
    let days_remaining = null;
    if (subscription.current_period_end) {
      const endDate = new Date(subscription.current_period_end);
      const now = new Date();
      const diffTime = endDate.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      days_remaining = diffDays > 0 ? diffDays : null;
    }

    return {
      plan: plan as "free" | "pro" | "enterprise",
      is_ad_free: true,
      days_remaining,
    };
  } catch (error) {
    console.error('[Subscriptions] Error getting subscription status:', error);
    return {
      plan: "free",
      is_ad_free: false,
      days_remaining: null,
    };
  }
}

export async function checkIsAdmin(): Promise<boolean> {
  try {
    const data = await verifySubscription();
    return data.is_admin;
  } catch (error) {
    return false;
  }
}

export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const data = await verifySubscription();
    return data.profile;
  } catch (error) {
    return null;
  }
}