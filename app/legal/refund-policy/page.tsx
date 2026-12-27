import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  RefreshCw, 
  ShieldCheck, 
  CreditCard, 
  Clock, 
  Mail, 
  CheckCircle2, 
  AlertTriangle,
  Wrench,
  MonitorSmartphone
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Refund, Cancellation & Warranty Policy | Riz.Net Official',
  description: 'Transparent policies regarding refunds, service warranties, and subscription cancellations for all Riz.Net Official products and services.',
};

const REFUND_SECTIONS = [
  {
    icon: <Wrench className="w-6 h-6 text-blue-600" />,
    title: 'Hardware Repair Warranty (2 Months)',
    content: 'All physical device repair services (laptops, smartphones, PCs) come with a comprehensive 2-month (60 days) warranty covering the specific parts replaced and labor performed. If the same issue recurs within this period under normal use, we will fix it free of charge. This warranty does not cover new accidental damage, water damage, or issues caused by third-party modifications after our service.'
  },
  {
    icon: <MonitorSmartphone className="w-6 h-6 text-indigo-600" />,
    title: 'Digital Products & Services',
    content: 'Due to the nature of digital goods (e.g., software licenses, downloadable guides, remote diagnostic reports), all sales are generally final once the product has been delivered or accessed. However, if a digital product is fundamentally defective or not as described, please contact us within 7 days of purchase for a case-by-case review and potential refund.'
  },
  {
    icon: <RefreshCw className="w-6 h-6 text-emerald-600" />,
    title: 'Subscription Cancellations',
    content: 'You may cancel your Riz.Net Pro or Enterprise subscription at any time from your Account Dashboard. Upon cancellation, you will retain access to premium features until the end of your current billing cycle. We do not provide prorated refunds for partial months of service already rendered.'
  },
  {
    icon: <Clock className="w-6 h-6 text-amber-600" />,
    title: 'Processing Timeframe',
    content: 'Approved refund requests are processed within 5 to 10 business days. The funds will be returned to the original payment method used during the transaction. Depending on your bank or payment provider, it may take an additional 3-5 business days for the funds to reflect in your account.'
  },
  {
    icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
    title: 'Non-Refundable Scenarios',
    content: 'Refunds will not be issued for: (1) Services already fully completed and approved by the client, (2) Diagnostic fees if the client chooses not to proceed with the repair after the diagnosis is provided, (3) Abuse of the refund policy, or (4) Issues arising from user negligence after a successful repair.'
  }
];

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300 border-0 px-4 py-1.5 text-sm font-semibold tracking-wide uppercase">
            Customer Protection
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-cyan-900 to-slate-900 dark:from-white dark:via-cyan-200 dark:to-white bg-clip-text text-transparent pb-2">
            Refund & Warranty Policy
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Clear, fair, and transparent guidelines for warranties, cancellations, and refund requests.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-16">
          {REFUND_SECTIONS.map((section, idx) => (
            <Card key={idx} className="border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-slate-800/30 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm group-hover:bg-cyan-50/80 dark:group-hover:bg-cyan-900/20 transition-colors shadow-sm">
                    {section.icon}
                  </div>
                  <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">
                    {section.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                  {section.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mb-16 border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <Mail className="w-6 h-6 text-cyan-600" />
              How to Request a Refund
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-600 dark:text-slate-400">
              To initiate a refund or warranty claim, please email our support team with the following information to ensure a fast resolution:
            </p>
            <ul className="space-y-3">
              {[
                'Your full name and registered email address',
                'Order number, invoice ID, or service receipt',
                'A clear description of the issue or reason for the refund',
                'Supporting evidence (e.g., photos of the device, error screenshots)'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-2xl bg-gradient-to-br from-cyan-600 to-blue-700 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>
          <CardContent className="p-8 md:p-12 relative z-10 text-center space-y-6">
            <ShieldCheck className="w-12 h-12 mx-auto text-cyan-200" />
            <h2 className="text-3xl font-bold">Our Satisfaction Guarantee</h2>
            <p className="text-lg text-cyan-100 max-w-3xl mx-auto leading-relaxed">
              At Riz.Net Official, your trust is our most valuable asset. We stand behind the quality 
              of our repairs and digital services. If we fall short of our own standards, we will make it right.
            </p>
            <div className="pt-4">
              <a 
                href="mailto:support@riznetofficial.com?subject=Refund%20or%20Warranty%20Request"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl backdrop-blur-sm border border-white/30"
              >
                <Mail className="w-5 h-5" />
                <span>Contact Support Team</span>
              </a>
            </div>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> 60-Day Repair Warranty
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Secure Refunds
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Transparent Process
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-500">
          <p>Last Updated: September 2026 • Contact: support@riznetofficial.com</p>
        </div>

      </div>
    </div>
  );
}