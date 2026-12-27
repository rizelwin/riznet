'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Receipt, Download, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface TaxInfoProps {
  taxRate?: number;
  totalTaxCollected?: number;
  taxId?: string;
  companyName?: string;
}

export function TaxInfo({ 
  taxRate = 11, 
  totalTaxCollected = 0,
  taxId = 'NPWP-123456789',
  companyName = 'Riz.Net Official'
}: TaxInfoProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleDownloadTaxReport = () => {
    const report = `
TAX REPORT
==========

Company: ${companyName}
Tax ID: ${taxId}
Tax Rate: ${taxRate}%
Total Tax Collected: ${formatCurrency(totalTaxCollected)}

Report Generated: ${new Date().toLocaleString('id-ID')}

This is an auto-generated tax report for your records.
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tax-report-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Tax report downloaded');
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Receipt className="h-5 w-5" />
          Tax Information
        </CardTitle>
        <Button variant="outline" size="sm" onClick={handleDownloadTaxReport}>
          <Download className="h-4 w-4 mr-2" />
          Download Report
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground">Company Name</p>
            <p className="font-semibold">{companyName}</p>
          </div>
          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground">Tax ID (NPWP)</p>
            <p className="font-semibold">{taxId}</p>
          </div>
          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground">Tax Rate (PPN)</p>
            <p className="font-semibold">{taxRate}%</p>
          </div>
          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground">Total Tax Collected</p>
            <p className="font-semibold">{formatCurrency(totalTaxCollected)}</p>
          </div>
        </div>
        <div className="mt-4 p-4 bg-accent/50 rounded-lg">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="font-medium">Tax Compliance</p>
              <p className="text-sm text-muted-foreground">
                All transactions include 11% PPN (VAT) as required by Indonesian tax regulations.
                Tax reports are available for download in the billing section.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
