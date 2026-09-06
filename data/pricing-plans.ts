// Data pricing plans untuk seluruh aplikasi
export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  cta: string;
  popular?: boolean;
  icon: string;
}

export interface ComparisonFeature {
  name: string;
  basic: string | boolean;
  pro: string | boolean;
  business: string | boolean;
  enterprise: string | boolean;
}

export interface Addon {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  icon: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Untuk penggunaan personal dan pemula',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      '1 User Account',
      '5 GB Storage',
      'Basic API Access (1K req/day)',
      'Community Support',
      'Basic Analytics',
      'Standard Security',
    ],
    cta: 'Mulai Gratis',
    popular: false,
    icon: 'Shield',
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Untuk profesional dan freelancer',
    monthlyPrice: 99000,
    yearlyPrice: 990000,
    features: [
      '5 User Accounts',
      '50 GB Storage',
      'Advanced API (50K req/day)',
      'Priority Support 24/7',
      'Advanced Analytics & Reports',
      'Enhanced Security',
      'Custom Integrations',
      'No Branding',
    ],
    cta: 'Pilih Pro',
    popular: true,
    icon: 'Zap',
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Untuk tim dan perusahaan menengah',
    monthlyPrice: 299000,
    yearlyPrice: 2990000,
    features: [
      '25 User Accounts',
      '500 GB Storage',
      'Unlimited API Access',
      '24/7 Dedicated Support',
      'Custom Reports & Analytics',
      'Enterprise Security',
      'White Label Solution',
      'SLA Guarantee 99.9%',
      'Team Management',
    ],
    cta: 'Hubungi Sales',
    popular: false,
    icon: 'Headphones',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Solusi skala besar dan custom',
    monthlyPrice: 999000,
    yearlyPrice: 9990000,
    features: [
      'Unlimited User Accounts',
      'Unlimited Storage',
      'Dedicated API Infrastructure',
      'Dedicated Account Manager',
      'Custom BI Integration',
      'Advanced Compliance',
      'Custom Development',
      'On-premise Option',
      'Custom SLA 99.99%',
      'Training & Onboarding',
    ],
    cta: 'Hubungi Kami',
    popular: false,
    icon: 'Sparkles',
  },
];

export const comparisonFeatures: ComparisonFeature[] = [
  { name: 'User Accounts', basic: '1', pro: '5', business: '25', enterprise: 'Unlimited' },
  { name: 'Storage', basic: '5 GB', pro: '50 GB', business: '500 GB', enterprise: 'Unlimited' },
  { name: 'API Access', basic: '1K/day', pro: '50K/day', business: 'Unlimited', enterprise: 'Dedicated' },
  { name: 'Analytics', basic: 'Basic', pro: 'Advanced', business: 'Custom', enterprise: 'BI' },
  { name: 'Support', basic: 'Community', pro: '24/7', business: 'Dedicated', enterprise: 'Manager' },
  { name: 'Custom Integrations', basic: false, pro: true, business: true, enterprise: 'Custom' },
  { name: 'White Label', basic: false, pro: false, business: true, enterprise: true },
  { name: 'SLA Guarantee', basic: false, pro: false, business: '99.9%', enterprise: '99.99%' },
  { name: 'Team Management', basic: false, pro: false, business: true, enterprise: true },
];

export const addons: Addon[] = [
  {
    id: 'extra-storage',
    name: 'Extra Storage',
    description: 'Tambahkan 50GB storage tambahan',
    price: 50000,
    unit: '/50GB/bulan',
    icon: 'Database',
  },
  {
    id: 'additional-user',
    name: 'Additional User',
    description: 'Tambahkan user account tambahan',
    price: 20000,
    unit: '/user/bulan',
    icon: 'UserPlus',
  },
  {
    id: 'premium-support',
    name: 'Premium Support',
    description: 'Akses prioritas ke support team',
    price: 150000,
    unit: '/bulan',
    icon: 'LifeBuoy',
  },
  {
    id: 'custom-domain',
    name: 'Custom Domain',
    description: 'Gunakan domain custom Anda',
    price: 100000,
    unit: '/tahun',
    icon: 'Globe',
  },
];

export const formatPrice = (price: number): string => {
  if (price === 0) return 'Gratis';
  return `Rp ${price.toLocaleString('id-ID')}`;
};

export const getYearlySavings = (monthlyPrice: number): number => {
  return monthlyPrice * 12 - monthlyPrice * 10;
};