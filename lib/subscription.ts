// lib/subscription.ts
import 'server-only';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { createClient as createBrowserClient } from '@/lib/supabase/client';
import { redirect } from 'next/navigation';

export interface SubscriptionStatus {
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'trial' | 'cancelled' | 'expired';
  expiresAt?: string;
}


export async function getClientSubscriptionStatus(): Promise<SubscriptionStatus> {
  try {
    const supabase = createBrowserClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return { plan: 'free', status: 'expired' };
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('plan, plan_status, plan_expires_at')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      console.error('[Subscription] Client error fetching status:', error);
      return { plan: 'free', status: 'active' };
    }

    if (profile?.plan) {
      return {
        plan: profile.plan as 'free' | 'pro' | 'enterprise',
        status: (profile.plan_status as 'active' | 'trial' | 'cancelled') || 'active',
        expiresAt: profile.plan_expires_at || undefined,
      };
    }

    return { plan: 'free', status: 'active' };
  } catch (error) {
    console.error('[Subscription] Client error:', error);
    return { plan: 'free', status: 'active' };
  }
}


export async function getServerSubscriptionStatus(): Promise<SubscriptionStatus> {
  try {
    const supabase = await createServerClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { plan: 'free', status: 'expired' };
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('plan, plan_status, plan_expires_at')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      console.error('[Subscription] Server error fetching status:', error);
      return { plan: 'free', status: 'active' };
    }

    if (profile?.plan) {
      return {
        plan: profile.plan as 'free' | 'pro' | 'enterprise',
        status: (profile.plan_status as 'active' | 'trial' | 'cancelled') || 'active',
        expiresAt: profile.plan_expires_at || undefined,
      };
    }

    return { plan: 'free', status: 'active' };
  } catch (error) {
    console.error('[Subscription] Server error:', error);
    return { plan: 'free', status: 'active' };
  }
}

export const getSubscriptionStatus = getClientSubscriptionStatus;


export async function requireProPlan() {
  const status = await getServerSubscriptionStatus();
  
  if (status.plan === 'free') {
    redirect('/pricing=billing&upgrade=pro');
  }
  
  return status;
}

export async function requireEnterprisePlan() {
  const status = await getServerSubscriptionStatus();
  
  if (status.plan !== 'enterprise') {
    redirect('/pricing=billing&upgrade=enterprise');
  }
  
  return status;
}