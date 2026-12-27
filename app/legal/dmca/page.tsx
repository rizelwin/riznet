import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Copyright, 
  ShieldAlert, 
  Mail, 
  Clock, 
  CheckCircle2,
  FileText,
  Gavel,
  Globe
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'DMCA Copyright Policy & Takedown Procedure | Riz.Net Official',
  description: 'Our commitment to respecting intellectual property rights. Learn how to submit a DMCA takedown notice and our response procedure.',
};

const DMCA_SECTIONS = [
  {
    icon: <Copyright className="w-6 h-6 text-violet-600" />,
    title: 'Respect for Intellectual Property',
    content: 'Riz.Net Official respects the intellectual property rights of others and expects its users to do the same. We respond to notices of alleged copyright infringement that comply with applicable law, including the Digital Millennium Copyright Act (DMCA).'
  },
  {
    icon: <FileText className="w-6 h-6 text-blue-600" />,
    title: 'How to Submit a DMCA Notice',
    content: 'To file a valid DMCA takedown notice, please send an email to legal@riznetofficial.com with the subject line "DMCA Takedown Notice". Your notice must include: (1) Identification of the copyrighted work, (2) URL of the infringing material, (3) Your contact information, (4) Statement of good faith belief, and (5) Electronic signature.'
  },
  {
    icon: <Clock className="w-6 h-6 text-amber-600" />,
    title: 'Response Timeframe',
    content: 'We aim to review all valid DMCA notices within 48 business hours. Upon verification, infringing content will be removed or disabled promptly. We will also notify the user who posted the content and provide them with an opportunity to file a counter-notice if they believe the removal was erroneous.'
  },
  {
    icon: <Gavel className="w-6 h-6 text-red-600" />,
    title: 'Repeat Infringer Policy',
    content: 'Users who repeatedly infringe copyrights after receiving warnings will have their accounts terminated and access to our services permanently revoked. We take repeat infringement seriously to protect both creators and our community.'
  },
  {
    icon: <Globe className="w-6 h-6 text-cyan-600" />,
    title: 'International Compliance',
    content: 'While based in Indonesia, we comply with international copyright frameworks including WIPO treaties and local regulations. Our policy applies to all content hosted on riznetofficial.com regardless of the origin of the claimant.'
  }
];

export default function DMCAPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        
        <div className="text-center mb-16 space-y-4">
          <Badge variant="secondary" className="bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300 border-0 px-4 py-1.5 text-sm font-semibold tracking-wide uppercase">
            Legal Protection
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-violet-900 to-slate-900 dark:from-white dark:via-violet-200 dark:to-white bg-clip-text text-transparent pb-2">
            DMCA Copyright Policy
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Protecting creators' rights while ensuring fair use and due process for all parties.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-16">
          {DMCA_SECTIONS.map((section, idx) => (
            <Card key={idx} className="border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl hover:shadow-2xl transition-all duration-500 overflow-hidden group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-slate-800/30 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardHeader className="pb-3 relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm group-hover:bg-violet-50/80 dark:group-hover:bg-violet-900/20 transition-colors shadow-sm">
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

        <Card className="border-0 shadow-2xl bg-gradient-to-br from-violet-600 to-purple-700 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>
          <CardContent className="p-8 md:p-12 relative z-10 text-center space-y-6">
            <Mail className="w-12 h-12 mx-auto text-violet-200" />
            <h2 className="text-3xl font-bold">Need to File a Notice?</h2>
            <p className="text-lg text-violet-100 max-w-3xl mx-auto leading-relaxed">
              If you believe your copyrighted work has been used on our site without authorization, 
              please contact us immediately. We treat all claims with urgency and professionalism.
            </p>
            <div className="pt-4">
              <a 
                href="mailto:legal@riznetofficial.com?subject=DMCA%20Takedown%20Notice"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl backdrop-blur-sm border border-white/30"
              >
                <Mail className="w-5 h-5" />
                <span>Email Legal Team</span>
              </a>
            </div>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> 48-Hour Response
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Due Process Guaranteed
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> International Standards
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-500">
          <p>Last Updated: September 2026 • Contact:@legalriznetofficial.com</p>
        </div>

      </div>
    </div>
  );
}