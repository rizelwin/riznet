// app/(main)/help/page.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { HelpCircle, MessageCircle, ShieldCheck, Zap, ChevronDown, Clock, CheckCircle, Phone, Mail, Globe } from 'lucide-react';
import { AISupportChat } from '@/components/ai-support-chat';
import { AnimatedSection } from '@/components/AnimatedSection';

export default function HelpPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "How do I get free consultation via WhatsApp?",
      a: "Click the floating WhatsApp button at the bottom-right corner, or message +62 822-5766-0240. Rizal responds within 8 minutes on average.",
    },
    {
      q: "Is my data safe during repair?",
      a: "Yes. Every service includes a free data backup before any repair. Data is stored on encrypted drives and automatically deleted after 7 days.",
    },
    {
      q: "How long does the repair take?",
      a: "90% of cases are completed within 1–2 hours. Major hardware issues (e.g., motherboard) take 1–3 days — you’ll receive a written estimate before work begins.",
    },
    {
      q: "Is there a warranty?",
      a: "Yes. All services include a 30-day warranty on parts and labor. Exclusions: physical damage (liquid, impact, drops).",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-100">
      <section
        ref={heroRef}
        className="relative overflow-hidden pt-20 pb-12 md:pt-28 md:pb-16"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-950 dark:to-gray-900" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className={`inline-block mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-full transition-all duration-700 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <HelpCircle className="w-10 h-10 text-blue-600 dark:text-blue-400 mx-auto" aria-hidden="true"/>
          </div>

          <h1 className={`text-4xl md:text-5xl font-bold mb-6 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
           Help & Support
          </h1>
          <p className={`text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 transition-all duration-700 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            Get a FREE initial diagnosis from RielWinhaner (ATEI-certified technician).  
            <br/>
            <span className="font-medium">Fast response • 30-day warranty • Secure data backup</span>
          </p>

          <div className={`flex flex-col sm:flex-row gap-4 justify-center mt-8 transition-all duration-700 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          </div>
        </div>
      </section>


      <section id="ai-assistant" className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <AnimatedSection>
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 mb-12 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true"/>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Riz.Net AI Support Assistant</h2>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Describe your device issue — get an instant diagnostic suggestion in 3 seconds.
              </p>

              <AISupportChat/>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm mb-12">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true"/>
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i}>
                    <button
                      className="flex justify-between items-center w-full text-left font-medium text-gray-900 dark:text-white py-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      onClick={() => toggleFaq(i)}
                      aria-expanded={activeFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${
                          activeFaq === i ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`faq-answer-${i}`}
                      className={`mt-2 text-gray-600 dark:text-gray-400 overflow-hidden transition-all duration-300 ${
                        activeFaq === i ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p>{faq.a}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Still unsure? Contact Rizelwinhaner directly:
              </p>
              <a
                href="https://wa.me/6282257660240"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true"/>
                Chat on WhatsApp (Avg. 8-Min Response)
              </a>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-3">
                24/7 support • Free consultation
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Support Hours</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <span>24/7 — Every day, all year round</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <span>Secure & Encrypted Communication</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Contact Info</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <a href="tel:+6282257660240" className="hover:text-blue-600 dark:hover:text-blue-400">+62 822-5766-0240</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <a href="mailto:rizelwinhaner@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400">rizelwinhaner@gmail.com</a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <a href="https://riznet-official.vercel.app" className="hover:text-blue-600 dark:hover:text-blue-400">riznet-official.vercel.app</a>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Certification</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <span>ATEI-Certified Electronics Technician</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"/>
                  <span>1,200+ Devices Repaired Since 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}