import { 
  Gift, 
  HeartHandshake, 
  Building2, 
  AppWindow, 
  ShoppingCart, 
  Rocket, 
  Crown, 
  Landmark,
  type LucideIcon
} from 'lucide-react';

export interface PricingPlan {
  name: string;
  price: string;
  priceIDR: string;
  period: string;
  description: string;
  image: string;
  features: string[];
  cta: string;
  ctaUrl: string;
  gradient: string;
  icon: LucideIcon;
  popular?: boolean;
  slug: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Personal Site',
    price: 'Free',
    priceIDR: 'Gratis',
    period: 'forever',
    description: 'Perfect for personal branding and online portfolios',
    image: '/assets/personal-site.webp',
    features: [
      '1-page personal website',
      'Free subdomain (.vercel.app)',
      'Free hosting',
      'Basic templates',
      'Email support',
    ],
    cta: 'Start for Free',
    ctaUrl: '/subscribe?plan=personal',
    gradient: 'from-slate-500 to-gray-500',
    icon: Gift,
    slug: 'personal',
  },
  {
    name: 'Starter Business',
    price: '$10',
    priceIDR: 'Rp 150.000',
    period: '/month',
    description: 'A cost-effective package for small businesses going digital',
    image: '/assets/starter.webp',
    features: [
      '3-5 page website',
      'Free subdomain or custom domain setup',
      'Unlimited hosting',
      'Responsive design',
      'WhatsApp integration',
      'Basic SEO',
    ],
    cta: 'Choose Starter',
    ctaUrl: '/subscribe?plan=starter-business',
    gradient: 'from-blue-500 to-cyan-500',
    icon: HeartHandshake,
    slug: 'starter-business',
  },
  {
    name: 'Business Pro',
    price: '$25',
    priceIDR: 'Rp 350.000',
    period: '/month',
    description: 'A complete solution for growing small businesses',
    image: '/assets/business-pro.webp',
    popular: true,
    features: [
      '5-10 page website',
      'Premium domain included',
      'Unlimited hosting + SSL',
      'Basic e-commerce store',
      'Payment gateway integration',
      'SEO optimization',
      '2x monthly consultation',
    ],
    cta: 'Choose Pro',
    ctaUrl: '/subscribe?plan=business-pro',
    gradient: 'from-purple-500 to-indigo-500',
    icon: Building2,
    slug: 'business-pro',
  },
  {
    name: 'Business Web App',
    price: '$50',
    priceIDR: 'Rp 750.000',
    period: '/month',
    description: 'Scalable web applications tailored for your business',
    image: '/assets/business-web-app.webp',
    features: [
      'Custom web application',
      'Database design',
      'User authentication',
      'Admin dashboard',
      'API integration',
      'Cloud hosting',
      '24/7 priority support',
      'Monthly maintenance',
    ],
    cta: 'Choose Business',
    ctaUrl: '/subscribe?plan=business',
    gradient: 'from-indigo-500 to-purple-500',
    icon: AppWindow,
    slug: 'business',
  },
  {
    name: 'E-Commerce Pro',
    price: '$90',
    priceIDR: 'Rp 1.250.000',
    period: '/month',
    description: 'Advanced online store features to maximize your sales',
    image: '/assets/ecommerce-pro.webp',
    features: [
      'Unlimited products e-commerce website',
      'Inventory & stock management',
      'Multi-payment & logistics integration',
      'Discounts, vouchers, & flash sales',
      'Sales analytics & reporting',
      'Marketplace & social media integration',
      'Abandoned cart recovery',
      'Priority WhatsApp support',
    ],
    cta: 'Choose E-Commerce',
    ctaUrl: '/subscribe?plan=ecommerce-pro',
    gradient: 'from-pink-500 to-rose-500',
    icon: ShoppingCart,
    slug: 'ecommerce-pro',
  },
  {
    name: 'Advanced SaaS',
    price: '$150',
    priceIDR: 'Rp 2.500.000',
    period: '/month',
    description: 'Enterprise-grade SaaS platform for startups',
    image: '/assets/advanced-saas.webp',
    features: [
      'Multi-tenant architecture',
      'Subscription billing',
      'Advanced analytics',
      'Role-based access',
      'API & webhooks',
      'White-label option',
      'Dedicated server',
      'SLA guarantee',
      'Technical account manager',
    ],
    cta: 'Choose SaaS',
    ctaUrl: '/subscribe?plan=saas',
    gradient: 'from-cyan-500 to-blue-500',
    icon: Rocket,
    slug: 'saas',
  },
  {
    name: 'Custom Enterprise',
    price: 'Custom',
    priceIDR: 'Custom',
    period: 'contact us',
    description: 'Tailor-made solutions for enterprise needs',
    image: '/assets/custom-enterprise.webp',
    features: [
      'Custom development',
      'Enterprise architecture',
      'Microservices',
      'High availability',
      'Security audit',
      'Compliance support',
      'On-premise option',
      '24/7 dedicated support',
      'Training & onboarding',
    ],
    cta: 'Contact Sales',
    ctaUrl: '/contact?plan=enterprise',
    gradient: 'from-amber-500 to-orange-500',
    icon: Crown,
    slug: 'enterprise',
  },
  {
    name: 'Enterprise Platform',
    price: 'Custom',
    priceIDR: 'Custom',
    period: 'contact us',
    description: 'Comprehensive platform for large corporations',
    image: '/assets/enterprise-platform.webp',
    features: [
      'Full-stack platform',
      'Custom integrations',
      'Multi-region deployment',
      'Disaster recovery',
      'Advanced security',
      'Compliance (ISO, SOC2)',
      'Dedicated infrastructure',
      'Enterprise SSO',
      'Custom SLA',
      'On-site support',
    ],
    cta: 'Consult Us',
    ctaUrl: '/contact?plan=enterprise-platform',
    gradient: 'from-emerald-500 to-teal-500',
    icon: Landmark,
    slug: 'enterprise-platform',
  },
];

// Helper functions
export const getPlanBySlug = (slug: string): PricingPlan | undefined => {
  return PRICING_PLANS.find(plan => plan.slug === slug);
};

export const getPlanByUrl = (url: string): PricingPlan | undefined => {
  return PRICING_PLANS.find(plan => plan.ctaUrl === url);
};

export const getPopularPlan = (): PricingPlan | undefined => {
  return PRICING_PLANS.find(plan => plan.popular);
};

export const formatPrice = (plan: PricingPlan, currency: 'USD' | 'IDR' = 'IDR'): string => {
  if (currency === 'USD') {
    return plan.price;
  }
  return plan.priceIDR;
};

export const parsePriceToNumber = (plan: PricingPlan, currency: 'USD' | 'IDR' = 'IDR'): number => {
  const priceStr = currency === 'USD' ? plan.price : plan.priceIDR;
  
  if (priceStr === 'Free' || priceStr === 'Gratis' || priceStr === 'Custom') {
    return 0;
  }
  
  // Remove currency symbols and convert to number
  const cleaned = priceStr.replace(/[^0-9.]/g, '');
  return parseFloat(cleaned) || 0;
};

export const isCustomPlan = (plan: PricingPlan): boolean => {
  return plan.price === 'Custom' || plan.priceIDR === 'Custom';
};

export const isFreePlan = (plan: PricingPlan): boolean => {
  return plan.price === 'Free' || plan.priceIDR === 'Gratis';
};
