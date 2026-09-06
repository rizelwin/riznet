'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DollarSign, TrendingUp, TrendingDown, Download, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { toast } from 'sonner';

interface RevenueReportProps {
  totalRevenue?: number;
  mrr?: number;
  arr?: number;
  growthRate?: number;
  period?: string;
}

export function RevenueReport({ 
  totalRevenue = 0, 
  mrr = 0, 
  arr = 0, 
  growthRate = 0,
  period = 'This Month'
}: RevenueReportProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleExport = () => {
    const report = `
REVENUE REPORT - ${period}
===========================

Total Revenue: ${formatCurrency(totalRevenue)}
MRR: ${formatCurrency(mrr)}
ARR: ${formatCurrency(arr)}
Growth Rate: ${growthRate}%

Generated: ${new Date().toLocaleString('id-ID')}
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `revenue-report-${Date.now()}.txt`;
    a.click();
    toast.success('Report exported');
  };

  const metrics = [
    { label: 'Total Revenue', value: formatCurrency(totalRevenue), icon: DollarSign, color: 'text-emerald-500' },
    { label: 'MRR', value: formatCurrency(mrr), icon: TrendingUp, color: 'text-blue-500' },
    { label: 'ARR', value: formatCurrency(arr), icon: TrendingUp, color: 'text-purple-500' },
    { label: 'Growth Rate', value: `${growthRate}%`, icon: growthRate >= 0 ? ArrowUpRight : ArrowDownRight, color: growthRate >= 0 ? 'text-green-500' : 'text-red-500' },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Revenue Report - {period}
        </CardTitle>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <div key={i} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <Icon className={`h-4 w-4 ${metric.color}`} />
                </div>
                <p className="text-2xl font-bold">{metric.value}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}