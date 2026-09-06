-- Create subscription_plans table
CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  price_usd NUMERIC(10, 2) DEFAULT 0,
  price_idr NUMERIC(12, 2) DEFAULT 0,
  billing_cycle TEXT DEFAULT 'monthly',
  features JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  plan_id UUID REFERENCES public.subscription_plans(id) ON DELETE CASCADE NOT NULL,
  quantity INT DEFAULT 1 CHECK (quantity > 0),
  billing_cycle TEXT DEFAULT 'monthly',
  added_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, plan_id)
);

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  order_number TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'paid', 'failed', 'cancelled', 'refunded')),
  total_amount_usd NUMERIC(10, 2),
  total_amount_idr NUMERIC(12, 2),
  currency TEXT DEFAULT 'IDR',
  payment_method TEXT,
  payment_gateway_ref TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  plan_id UUID REFERENCES public.subscription_plans(id) ON DELETE SET NULL,
  plan_name_snapshot TEXT NOT NULL,
  price_snapshot NUMERIC(12, 2) NOT NULL,
  quantity INT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  order_id UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  plan_id UUID REFERENCES public.subscription_plans(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'past_due', 'cancelled', 'expired', 'paused')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  auto_renew BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  invoice_number TEXT UNIQUE NOT NULL,
  amount NUMERIC(12, 2) NOT NULL,
  currency TEXT DEFAULT 'IDR',
  status TEXT DEFAULT 'open' CHECK (status IN ('draft', 'open', 'paid', 'void')),
  pdf_url TEXT,
  issued_at TIMESTAMPTZ DEFAULT now(),
  paid_at TIMESTAMPTZ
);

ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active plans" ON public.subscription_plans 
  FOR SELECT USING (is_active = true);

CREATE POLICY "Users manage own cart" ON public.cart_items 
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users read own orders" ON public.orders 
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users read own order items" ON public.order_items 
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users read own subscriptions" ON public.user_subscriptions 
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users read own invoices" ON public.invoices 
  FOR SELECT USING (auth.uid() = user_id);

INSERT INTO public.subscription_plans (slug, name, price_usd, price_idr, features) VALUES
  ('personal', 'Personal Site', 0, 0, '["1-page personal website", "Free subdomain (.vercel.app)", "Free hosting", "Basic templates", "Email support"]'::jsonb),
  ('starter-business', 'Starter Business', 10, 150000, '["3-5 page website", "Free subdomain or custom domain setup", "Unlimited hosting", "Responsive design", "WhatsApp integration", "Basic SEO"]'::jsonb),
  ('business-pro', 'Business Pro', 25, 350000, '["5-10 page website", "Premium domain included", "Unlimited hosting + SSL", "Basic e-commerce store", "Payment gateway integration", "SEO optimization", "2x monthly consultation"]'::jsonb),
  ('business', 'Business Web App', 50, 750000, '["Custom web application", "Database design", "User authentication", "Admin dashboard", "API integration", "Cloud hosting", "24/7 priority support", "Monthly maintenance"]'::jsonb),
  ('ecommerce-pro', 'E-Commerce Pro', 90, 1250000, '["Unlimited products e-commerce website", "Inventory & stock management", "Multi-payment & logistics integration", "Discounts, vouchers, & flash sales", "Sales analytics & reporting", "Marketplace & social media integration", "Abandoned cart recovery", "Priority WhatsApp support"]'::jsonb),
  ('saas', 'Advanced SaaS', 150, 2500000, '["Multi-tenant architecture", "Subscription billing", "Advanced analytics", "Role-based access", "API & webhooks", "White-label option", "Dedicated server", "SLA guarantee", "Technical account manager"]'::jsonb)
ON CONFLICT (slug) DO NOTHING;

CREATE INDEX IF NOT EXISTS idx_cart_items_user_id ON public.cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_cart_items_plan_id ON public.cart_items(plan_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_user_id ON public.user_subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_subscriptions_status ON public.user_subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_invoices_order_id ON public.invoices(order_id);
CREATE INDEX IF NOT EXISTS idx_invoices_user_id ON public.invoices(user_id);
