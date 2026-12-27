import { Metadata } from 'next';
import Link from 'next/link';
import { 
  Eye, 
  Ear, 
  Hand, 
  Keyboard, 
  Monitor, 
  ShieldCheck, 
  Mail, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Accessibility Statement | Riz.Net Official',
  description: 'Riz.Net is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <div className="space-y-6 text-center md:text-left">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
              WCAG 2.1 AA Compliant
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
              Accessibility <span className="text-muted-foreground">Statement</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              At Riz.Net, we believe the internet should be accessible to everyone. 
              We are committed to providing a digital experience that is inclusive, 
              usable, and compliant with global standards.
            </p>
          </div>
        </div>
        
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
      </section>

      <main className="container mx-auto px-4 md:px-6 max-w-5xl pb-20 space-y-16">
        
        <section className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Our Commitment</h2>
            <p className="text-muted-foreground leading-relaxed">
              Riz.Net Official is dedicated to ensuring digital accessibility for people with disabilities. 
              We are continually improving the user experience for everyone and applying the relevant 
              accessibility standards to ensure we provide equal access to all users.
            </p>
            <ul className="space-y-3 mt-4">
              {[
                "Conformance with WCAG 2.1 Level AA",
                "Regular third-party accessibility audits",
                "Continuous staff training on inclusive design",
                "Feedback-driven improvements"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-lg">Standards Applied</CardTitle>
              <CardDescription>Global benchmarks we adhere to</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border bg-background">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span className="font-medium">WCAG 2.1</span>
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">Level AA</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border bg-background">
                <div className="flex items-center gap-3">
                  <Monitor className="h-5 w-5 text-primary" />
                  <span className="font-medium">Section 508</span>
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">US Federal</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border bg-background">
                <div className="flex items-center gap-3">
                  <Eye className="h-5 w-5 text-primary" />
                  <span className="font-medium">EN 301 549</span>
                </div>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">Europe</span>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        <section>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold tracking-tight mb-2">Accessibility Features</h2>
            <p className="text-muted-foreground">
              Our platform includes various features designed to enhance usability for all users.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Eye className="h-6 w-6" />}
              title="Visual Adjustments"
              description="Support for high contrast modes, scalable text up to 200%, and dark mode integration."
            />
            <FeatureCard 
              icon={<Keyboard className="h-6 w-6" />}
              title="Keyboard Navigation"
              description="Full keyboard operability including visible focus indicators and logical tab order."
            />
            <FeatureCard 
              icon={<Ear className="h-6 w-6" />}
              title="Screen Reader Support"
              description="Optimized ARIA labels, landmarks, and semantic HTML structure for NVDA, JAWS, and VoiceOver."
            />
            <FeatureCard 
              icon={<Hand className="h-6 w-6" />}
              title="Motor Impairment"
              description="Large click targets, no time-limited responses, and support for switch devices."
            />
            <FeatureCard 
              icon={<Monitor className="h-6 w-6" />}
              title="Responsive Design"
              description="Fluid layouts that adapt to any device size, orientation, or zoom level without loss of content."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-6 w-6" />}
              title="Cognitive Ease"
              description="Clear language, consistent navigation patterns, and distraction-free reading modes."
            />
          </div>
        </section>

        <Separator />

        <section className="bg-secondary/30 rounded-2xl p-8 md:p-12 border border-border/50">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight">We Value Your Feedback</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you experience any difficulty accessing any part of our website or have suggestions 
              on how we can improve, please let us know. We are committed to resolving issues promptly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="gap-2">
                <Link href="/contact">
                  Contact Support <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <a href="mailto:accessibility@riznetofficial.com">
                  <Mail className="h-4 w-4" /> Email Us Directly
                </a>
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground pt-4">
              Response Time: We aim to respond to all accessibility feedback within 2 business days.
            </p>
          </div>
        </section>

        <section className="prose prose-neutral dark:prose-invert max-w-none">
          <h3 className="text-lg font-semibold">Technical Specifications</h3>
          <p className="text-sm text-muted-foreground">
            This website is built using modern web technologies including React, Next.js, and Tailwind CSS. 
            It relies on WAI-ARIA practices to ensure compatibility with assistive technologies. 
            Last updated: September 3, 2026.
          </p>
        </section>

      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-border/50 bg-card/50 hover:bg-card transition-colors duration-300">
      <CardHeader className="pb-2">
        <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
          {icon}
        </div>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-sm leading-relaxed">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}