// lib/api/cart.ts
import { createClient } from '@/lib/supabase/client';

export interface CartItem {
  id: string;
  user_id: string;
  plan_id: string;
  plan_slug: string;
  plan_name: string;
  price_usd: number;
  price_idr: number;
  billing_cycle: 'monthly' | 'yearly';
  quantity: number;
  features: string[];
  added_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  status: string;
  total_amount_idr: number;
  payment_url?: string;
  created_at: string;
}

class CartAPI {
  private async getCurrentUserId(): Promise<string> {
    const supabase = createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      throw new Error('Not authenticated');
    }
    
    return user.id;
  }

  async getCart(): Promise<CartItem[]> {
    const supabase = createClient();
    const userId = await this.getCurrentUserId();

    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        subscription_plans!inner (
          id,
          slug,
          name,
          price_usd,
          price_idr,
          features
        )
      `)
      .eq('user_id', userId)
      .order('added_at', { ascending: false });

    if (error) throw error;

    return data.map((item: any) => ({
      id: item.id,
      user_id: item.user_id,
      plan_id: item.subscription_plans.id,
      plan_slug: item.subscription_plans.slug,
      plan_name: item.subscription_plans.name,
      price_usd: item.subscription_plans.price_usd,
      price_idr: item.subscription_plans.price_idr,
      billing_cycle: item.billing_cycle || 'monthly',
      quantity: item.quantity,
      features: item.subscription_plans.features || [],
      added_at: item.added_at,
    }));
  }

  async addToCart(planId: string, billingCycle: 'monthly' | 'yearly' = 'monthly'): Promise<void> {
    const supabase = createClient();
    const userId = await this.getCurrentUserId();

    const { error } = await supabase
      .from('cart_items')
      .insert({
        user_id: userId,
        plan_id: planId,
        billing_cycle: billingCycle,
        quantity: 1,
      });

    if (error) {
      if (error.code === '23505') {
        await this.updateQuantityByPlan(planId, 1);
      } else {
        throw error;
      }
    }
  }

  async addToCartBySlug(slug: string, billingCycle: 'monthly' | 'yearly' = 'monthly'): Promise<void> {
    const supabase = createClient();
    
    const { data: plan, error: planError } = await supabase
      .from('subscription_plans')
      .select('id')
      .eq('slug', slug)
      .single();

    if (planError || !plan) {
      throw new Error('Plan not found');
    }

    await this.addToCart(plan.id, billingCycle);
  }

  async updateQuantity(itemId: string, quantity: number): Promise<void> {
    const supabase = createClient();
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', itemId);

    if (error) throw error;
  }

  async updateQuantityByPlan(planId: string, quantityChange: number): Promise<void> {
    const supabase = createClient();
    const userId = await this.getCurrentUserId();

    const { data: existing } = await supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('user_id', userId)
      .eq('plan_id', planId)
      .single();

    if (existing) {
      await this.updateQuantity(existing.id, existing.quantity + quantityChange);
    }
  }

  async removeFromCart(itemId: string): Promise<void> {
    const supabase = createClient();
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId);

    if (error) throw error;
  }

  async clearCart(): Promise<void> {
    const supabase = createClient();
    const userId = await this.getCurrentUserId();

    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId);

    if (error) throw error;
  }

  async checkout(): Promise<Order> {
    const supabase = createClient();
    const { data, error } = await supabase.functions.invoke('settings-create-payment', {
      body: { action: 'checkout' },
    });

    if (error) throw error;
    return data as Order;
  }

  async syncLocalCart(localItems: Array<{ plan_slug: string; billing_cycle: string }>): Promise<void> {
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: plans } = await supabase
      .from('subscription_plans')
      .select('id, slug')
      .in('slug', localItems.map(item => item.plan_slug));

    if (!plans) return;

    const itemsToInsert = localItems
      .map(item => {
        const plan = plans.find((p: any) => p.slug === item.plan_slug);
        if (!plan) return null;
        
        return {
          user_id: user.id,
          plan_id: plan.id,
          billing_cycle: item.billing_cycle,
          quantity: 1,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    if (itemsToInsert.length > 0) {
      await supabase.from('cart_items').insert(itemsToInsert);
    }

    localStorage.removeItem('cart');
  }
}

export const cartApi = new CartAPI();