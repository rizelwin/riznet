'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Bagaimana metode pembayaran yang diterima?',
    a: 'Kami menerima Transfer Bank (BCA, Mandiri, BNI, BRI), OVO, GoPay, Dana, dan kartu kredit/debit. Semua transaksi aman dan terenkripsi SSL 256-bit.',
  },
  {
    q: 'Bagaimana cara upgrade plan?',
    a: 'Anda dapat upgrade plan kapan saja melalui dashboard. Biaya dihitung prorata dan fitur langsung aktif setelah pembayaran dikonfirmasi.',
  },
  {
    q: 'Bisa downgrade plan?',
    a: 'Ya, Anda bisa downgrade kapan saja. Perubahan berlaku pada periode billing berikutnya. Data Anda tetap aman.',
  },
  {
    q: 'Apakah ada kebijakan refund?',
    a: 'Kami menawarkan garansi uang kembali 7 hari untuk plan berbayar. Hubungi support untuk refund penuh tanpa pertanyaan.',
  },
  {
    q: 'Apakah ada free trial?',
    a: 'Ya! Semua plan berbayar memiliki free trial 14 hari tanpa perlu kartu kredit. Batalkan kapan saja.',
  },
];

export function PricingFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-20 border-t border-zinc-800/60 bg-zinc-900/20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pertanyaan yang Sering Diajukan</h2>
          <p className="text-zinc-400">Temukan jawaban untuk pertanyaan umum tentang pricing</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-800/30 transition-colors"
              >
                <span className="font-semibold text-white pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-zinc-400 flex-shrink-0 transition-transform duration-300 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 text-zinc-400 text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}