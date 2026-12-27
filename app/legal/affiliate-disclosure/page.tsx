import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Handshake, 
  ShieldCheck, 
  DollarSign, 
  AlertCircle,
  CheckCircle2,
  Globe,
  BookOpen
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure & Transparency | Riz.Net Official',
  description: 'Full transparency about our affiliate partnerships, sponsored content, and how we maintain editorial integrity while monetizing.',
};

const DISCLOSURE_SECTIONS = [
  {
    icon: <Handshake className="w-6 h-6 text-emerald-600" />,
    title: 'What Are Affiliate Links?',
    content: 'Some links on Riz.Net are affiliate links. This means if you click on them and make a purchase, we may earn a small commission at no extra cost to you. These commissions help us maintain our free technical guides and support our team of certified technicians.'
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
    title: 'Editorial Integrity First',
    content: 'Our recommendations are NEVER influenced by affiliate partnerships. Every product or service mentioned is tested hands-on by our lead technician before being recommended. We only promote tools and services we genuinely use and trust in our daily repair work.'
  },
  {
    icon: <DollarSign className="w-6 h-6 text-amber-600" />,
    title: 'No Hidden Costs for You',
    content: 'Affiliate links do not increase the price you pay. In many cases, they may even provide you with exclusive discounts or bonuses. The commission comes from the merchant’s marketing budget, not your pocket.'
  },
  {
    icon: <AlertCircle className="w-6 h-6 text-red-600" />,
    title: 'Sponsored Content Labeling',
    content: 'Any article that is fully or partially sponsored will be clearly labeled at the top with a "Sponsored" badge. Sponsored content undergoes the same technical verification process as organic articles to ensure accuracy and safety.'
  },
  {
    icon: <Globe className="w-6 h-6 text-cyan-600" />,
    title: 'Global Compliance',
    content: 'We comply with FTC guidelines (USA), ASA rules (UK), and other international advertising standards. Our disclosures are placed prominently before any affiliate link or sponsored section to ensure full transparency.'
  }
];

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-0 px-4 py-1.5 text-sm font-semibold tracking-wide uppercase">
            Transparency & Trust
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-emerald-900 to-slate-900 dark:from-white dark:via-emerald-200 dark:to-white bg-clip-text text-transparent pb-2">
            Affiliate Disclosure
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Full transparency about how we monetize while maintaining 100% editorial independence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-16">
          {DISCLOSURE_SECTIONS.map((section, idx) => (
            <Card key={idx} className="border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-slate-800/30 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm group-hover:bg-emerald-50/80 dark:group-hover:bg-emerald-900/20 transition-colors shadow-sm">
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

        <Card className="border-0 shadow-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>
          <CardContent className="p-8 md:p-12 relative z-10 text-center space-y-6">
            <BookOpen className="w-12 h-12 mx-auto text-emerald-200" />
            <h2 className="text-3xl font-bold">Our Promise of Honesty</h2>
            <p className="text-lg text-emerald-100 max-w-3xl mx-auto leading-relaxed">
              At Riz.Net Official, we believe trust is earned through transparency. 
              We will never recommend a product we haven't tested ourselves, 
              and we will always disclose any financial relationship upfront. 
              Your confidence in our advice is worth more than any commission.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> FTC Compliant
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Hands-On Tested
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> No Pay-to-Play
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-500">
          <p>Last Updated: September 2026 • Contact: legal@riznetofficial.com</p>
        </div>

      </div>
    </div>
  );
}