// components/schema/FAQPageSchema.tsx
'use client';

import Script from 'next/script';

export default function FAQPageSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (!faqs || faqs.length === 0) return null;

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://riznetofficial.com/faq#faq-schema',
    mainEntity: faqs.map((faq, index) => ({
      '@type': 'Question',
      '@id': `https://riznetofficial.com/faq#question-${index + 1}`,
      name: faq.question.trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.trim(),
      },
    })),
  };

  return (
    <Script
      id="faq-schema"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ 
        __html: JSON.stringify(faqPage) 
      }}
    />
  );
}