import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  ShieldCheck, 
  BookOpen, 
  RefreshCw, 
  Users, 
  AlertTriangle,
  Microscope,
  Globe
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Editorial Policy & Standards | Riz.Net Official',
  description: 'Our commitment to accuracy, transparency, and technical expertise. Learn how we review, verify, and maintain our technology guides.',
};

const POLICY_SECTIONS = [
  {
    icon: <Microscope className="w-6 h-6 text-blue-600" />,
    title: 'Hands-On Verification Protocol',
    content: 'Every technical guide published on Riz.Net is verified through real-world testing. Our lead technicians physically perform every repair, software installation, or troubleshooting step described in our articles before publication. We do not rely solely on theoretical knowledge or unverified online sources.'
  },
  {
    icon: <Users className="w-6 h-6 text-indigo-600" />,
    title: 'Expert-Led Content Creation',
    content: 'All content is authored or reviewed by certified professionals with over a decade of industry experience. Our team holds certifications from Apple, Microsoft, and CompTIA, ensuring that advice given meets professional service center standards.'
  },
  {
    icon: <RefreshCw className="w-6 h-6 text-emerald-600" />,
    title: 'Continuous Accuracy Updates',
    content: 'Technology evolves rapidly. We conduct quarterly reviews of all published articles to ensure compatibility with the latest OS updates, hardware revisions, and security patches. Outdated information is either updated or clearly marked as archival.'
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-slate-700 dark:text-slate-300" />,
    title: 'Transparency & Disclosure',
    content: 'We maintain full transparency regarding our funding and partnerships. Any affiliate links, sponsored content, or product samples received for review are explicitly disclosed at the beginning of the relevant article. Our editorial integrity is never compromised by commercial relationships.'
  },
  {
    icon: <AlertTriangle className="w-6 h-6 text-amber-600" />,
    title: 'Safety & Risk Warnings',
    content: 'Technical procedures often carry inherent risks. We prominently display safety warnings, disclaimers, and prerequisite checks before any complex procedure. We prioritize user safety and device integrity over click-through rates.'
  },
  {
    icon: <Globe className="w-6 h-6 text-cyan-600" />,
    title: 'Global Accessibility Standards',
    content: 'While rooted in Indonesian technical expertise, our content is structured to be globally relevant. We provide universal solutions alongside region-specific notes, ensuring users worldwide can benefit from our knowledge base.'
  }
];

export default function EditorialPolicyPage() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Riz.Net Official',
    url: 'https://riznetofficial.com',
    logo: 'https://riznetofficial.com/logo.webp',
    sameAs: [
      'https://twitter.com/rizelwinhaner',
      'https://linkedin.com/in/rizelwinhaner'
    ],
    publishingPrinciples: 'https://riznetofficial.com/editorial-policy'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-white dark:via-blue-200 dark:to-white bg-clip-text text-transparent pb-2">
            Editorial Policy
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Our unwavering commitment to technical accuracy, professional integrity, and reader trust.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-16">
          {POLICY_SECTIONS.map((section, idx) => (
            <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
                    {section.icon}
                  </div>
                  <CardTitle className="text-lg font-bold text-slate-900 dark:text-white">
                    {section.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                  {section.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-0 shadow-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]"></div>
          <CardContent className="p-8 md:p-12 relative z-10 text-center space-y-6">
            <BookOpen className="w-12 h-12 mx-auto text-blue-200" />
            <h2 className="text-3xl font-bold">Our Promise to Readers</h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              At Riz.Net Official, we believe that trustworthy technical information is the foundation of digital literacy. 
              Every word we publish is backed by hands-on experience and professional certification. 
              We exist to solve problems, not to generate clicks.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Fact-Checked
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Expert Reviewed
              </Badge>
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-0 px-4 py-2 text-sm backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 mr-2" /> Regularly Updated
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