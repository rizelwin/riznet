//components/schema/FAQPageSchema.tsx
import Script from 'next/script';

const BASE_URL = 'https://riznetofficial.com';

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQPageSchema({ faqs }: { faqs: FAQ[] }) {
  if (!faqs || faqs.length === 0) return null;

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${BASE_URL}/faq#faq-schema`,
    mainEntity: faqs.map((faq, index) => ({
      '@type': 'Question',
      '@id': `${BASE_URL}/faq#question-${index + 1}`,
      name: faq.question.trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        '@id': `${BASE_URL}/faq#answer-${index + 1}`,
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
        __html: JSON.stringify(faqPage),
      }}
    />
  );
}