import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Security & Data Protection | Riz.Net Official',
  description: 'Learn about our security practices, data encryption, backup policies, and how we protect your privacy at Riz.Net Official.',
  keywords: ['security', 'data protection', 'encryption', 'privacy', 'Riz.Net'],
  openGraph: {
    title: 'Security & Data Protection | Riz.Net Official',
    description: 'Professional security standards for device repair and data handling.',
    url: 'https://riznetofficial.com/security',
  },
};

const securityFeatures = [
  {
    icon: '🔐',
    title: 'End-to-End Encryption',
    description: 'All customer data is encrypted using AES-256 standard, both in transit and at rest. We use industry-leading encryption protocols to ensure your information remains confidential.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: '💾',
    title: 'Secure Backup System',
    description: 'Free data backup during all repairs. Your data is stored on encrypted drives with enterprise-grade security measures and automatically deleted after 7 days.',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: '🛡️',
    title: 'Physical Security',
    description: 'Our facility is equipped with 24/7 surveillance, secure storage cabinets, and restricted access areas to protect your devices during the repair process.',
    color: 'from-teal-500 to-emerald-500',
  },
  {
    icon: '👨‍💻',
    title: 'Certified Technicians',
    description: 'All our technicians are ATEI-certified and undergo regular security training. We follow strict ethical guidelines and professional standards.',
    color: 'from-emerald-500 to-green-500',
  },
  {
    icon: '📋',
    title: 'Transparent Process',
    description: 'Every repair is tracked with detailed logs. You can monitor your device status in real-time through our tracking system with full transparency.',
    color: 'from-green-500 to-lime-500',
  },
  {
    icon: '🗑️',
    title: 'Data Deletion Policy',
    description: 'We automatically delete all backup data 7 days after repair completion. You can also request immediate deletion at any time through our support.',
    color: 'from-lime-500 to-green-500',
  },
];

const securityTimeline = [
  {
    step: '01',
    title: 'Device Intake',
    description: 'Your device is logged into our secure tracking system with a unique identifier.',
  },
  {
    step: '02',
    title: 'Secure Storage',
    description: 'Devices are stored in locked, monitored cabinets when not being serviced.',
  },
  {
    step: '03',
    title: 'Encrypted Backup',
    description: 'Data is backed up to encrypted drives before any repair work begins.',
  },
  {
    step: '04',
    title: 'Professional Repair',
    description: 'Certified technicians perform repairs following strict security protocols.',
  },
  {
    step: '05',
    title: 'Quality Check',
    description: 'Thorough testing ensures your device works perfectly and data is intact.',
  },
  {
    step: '06',
    title: 'Secure Deletion',
    description: 'Backup data is automatically deleted after 7 days as per our policy.',
  },
];

const faqs = [
  {
    question: 'How is my data protected during repair?',
    answer: 'All data is encrypted using AES-256 encryption before being stored. Our backup system uses enterprise-grade encrypted drives, and access is restricted to authorized technicians only.',
  },
  {
    question: 'How long do you keep my backup data?',
    answer: 'We automatically delete all backup data 7 days after repair completion. You can also request immediate deletion at any time by contacting our support team.',
  },
  {
    question: 'Can technicians access my personal files?',
    answer: 'Our technicians are bound by strict confidentiality agreements and professional ethics. We only access data necessary for diagnostics and repair, and all access is logged.',
  },
  {
    question: 'What happens if my device is lost or damaged?',
    answer: 'All devices are insured during the repair process. We maintain detailed logs and 24/7 surveillance to ensure accountability at every step.',
  },
  {
    question: 'Do you share my data with third parties?',
    answer: 'Never. We do not sell, share, or distribute any customer data to third parties. Your privacy is our top priority.',
  },
  {
    question: 'How can I verify my data has been deleted?',
    answer: 'You can request a deletion confirmation certificate from our support team. We provide proof of deletion upon request.',
  },
];

export default function SecurityPage() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <section className="security-hero text-center mb-16 fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-cyan-500 dark:text-cyan-400">
              Security First Approach
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
            Security & Data Protection
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At Riz.Net Official, we take the security of your data and devices seriously. 
            Learn about our comprehensive security measures and how we protect your privacy.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="security-badge">
              <span className="text-2xl">🔒</span>
              <span className="font-semibold">AES-256 Encrypted</span>
            </div>
            <div className="security-badge">
              <span className="text-2xl">✓</span>
              <span className="font-semibold">ATEI Certified</span>
            </div>
            <div className="security-badge">
              <span className="text-2xl">🛡️</span>
              <span className="font-semibold">24/7 Monitoring</span>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our Security Measures
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {securityFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="security-card section-card stagger-item"
                style={{ '--stagger-delay': `${index * 0.1}s` } as React.CSSProperties}
              >
                <div className={`security-icon bg-gradient-to-br ${feature.color}`}>
                  <span className="text-4xl">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Security Process
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Every device goes through our secure 6-step process to ensure maximum protection
          </p>

          <div className="security-timeline">
            {securityTimeline.map((item, index) => (
              <div key={index} className="timeline-item stagger-item">
                <div className="timeline-marker">
                  <span className="timeline-step">{item.step}</span>
                </div>
                <div className="timeline-content section-card">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="section-card glass p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="security-stat">
                <div className="stat-number">256</div>
                <div className="stat-label">Bit Encryption</div>
                <p className="text-sm text-muted-foreground mt-2">
                  Military-grade encryption standard
                </p>
              </div>
              <div className="security-stat">
                <div className="stat-number">7</div>
                <div className="stat-label">Days Retention</div>
                <p className="text-sm text-muted-foreground mt-2">
                  Automatic data deletion policy
                </p>
              </div>
              <div className="security-stat">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Monitoring</div>
                <p className="text-sm text-muted-foreground mt-2">
                  Continuous security surveillance
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <details 
                key={index} 
                className="faq-item section-card stagger-item group"
                style={{ '--stagger-delay': `${index * 0.08}s` } as React.CSSProperties}
              >
                <summary className="faq-summary cursor-pointer list-none flex items-center justify-between p-6">
                  <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                  <span className="faq-icon flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="faq-answer px-6 pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <div className="section-card glass p-8 md:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 mb-6">
              <span className="text-3xl">📧</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">Security Concerns?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              If you have any questions about our security practices or need to report a security concern, 
              please don't hesitate to contact us.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                Contact Security Team
              </Link>
              <a 
                href="mailto:rizewlin@rizelwinhaner@gmail.com" 
                className="btn-outline"
              >
                Email: @rizelwinhaner@gmail.com
              </a>
            </div>
          </div>
        </section>

        <div className="text-center text-sm text-muted-foreground">
          <p>Last updated: June 19, 2026</p>
          <p className="mt-2">
            <Link href="/privacy" className="hover:text-cyan-500 transition-colors underline">
              Privacy Policy
            </Link>
            {' • '}
            <Link href="/terms" className="hover:text-cyan-500 transition-colors underline">
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}