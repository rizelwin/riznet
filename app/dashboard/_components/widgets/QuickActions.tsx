'use client';

import { motion } from 'framer-motion';
import { Package, DollarSign, ShoppingCart, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface StatsCardsProps {
  activeSubscriptions: number;
  totalSpending: number;
  totalOrders: number;
}

export default function StatsCards({ activeSubscriptions, totalSpending, totalOrders }: StatsCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const stats = [
    {
      title: 'Langganan Aktif',
      value: activeSubscriptions.toString(),
      icon: Package,
      color: 'from-indigo-500 to-purple-500',
      description: 'Paket yang sedang aktif',
    },
    {
      title: 'Total Pengeluaran',
      value: formatCurrency(totalSpending),
      icon: DollarSign,
      color: 'from-emerald-500 to-teal-500',
      description: 'Sepanjang waktu',
    },
    {
      title: 'Total Pesanan',
      value: totalOrders.toString(),
      icon: ShoppingCart,
      color: 'from-blue-500 to-cyan-500',
      description: 'Pesanan yang dibuat',
    },
    {
      title: 'Status Akun',
      value: 'Aktif',
      icon: TrendingUp,
      color: 'from-pink-500 to-rose-500',
      description: 'Akun dalam keadaan baik',
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="relative overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.description}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}