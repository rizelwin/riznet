'use client';
import { useState } from 'react';
import { ChevronDown, Search, Mail } from 'lucide-react'; // Menambahkan icon Mail opsional jika ingin digunakan
import { AISupportChat } from '@/components/ai-support-chat';

export default function HelpPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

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
      a: "90% of cases are completed within 1–2 hours. Major hardware issues (e.g., motherboard) take 1–3 days — you'll receive a written estimate before work begins.",
    },
    {
      q: "Is there a warranty?",
      a: "Yes. All services include a 30-day warranty on parts and labor. Exclusions: physical damage (liquid, impact, drops).",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black text-[#0f1419] dark:text-[#e7e9ea] font-sans">
      <div className="max-w-[600px] mx-auto border-x border-[#eff3f4] dark:border-[#2f3336] min-h-screen">
        <div>
          <div className="border-b border-[#eff3f4] dark:border-[#2f3336]">
            <div className="p-3 border-b border-[#eff3f4] dark:border-[#2f3336] flex items-center gap-3 hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-[#1d9bf0] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                AI
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-[15px] text-[#0f1419] dark:text-[#e7e9ea] truncate">Riz.Net AI Support</span>
                  <span className="text-[#536471] dark:text-[#71767b] text-[13px] truncate">@riznet_support</span>
                </div>
                <p className="text-[13px] text-[#536471] dark:text-[#71767b] truncate">Ask me anything about our services...</p>
              </div>
            </div>
            <div className="p-0">
              <AISupportChat/>
            </div>
          </div>

          <div className="border-b border-[#eff3f4] dark:border-[#2f3336] p-4 hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-1">
                  <span className="font-bold text-[15px] text-[#0f1419] dark:text-[#e7e9ea]">Human Support</span>
                </div>
                
                <div className="mb-2">
                   <a 
                     href="mailto:adminriznet@gmail.com" 
                     className="text-[#1d9bf0] hover:underline text-[14px] font-medium flex items-center gap-1"
                   >
                     adminriznet@gmail.com
                   </a>
                </div>

                <p className="text-[15px] text-[#0f1419] dark:text-[#e7e9ea] mb-3 leading-relaxed">
                  Prefer talking to a real person? Our certified technicians are ready to help you via WhatsApp. Average response time: 8 minutes.
                </p>
                <a
                  href="https://wa.me/6282257660240"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-2 px-5 rounded-full transition-colors text-[15px]"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="border-b border-[#eff3f4] dark:border-[#2f3336]">
            <div className="p-4 border-b border-[#eff3f4] dark:border-[#2f3336]">
              <h3 className="font-bold text-xl text-[#0f1419] dark:text-[#e7e9ea]">Frequently Asked Questions</h3>
            </div>
            
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-[#eff3f4] dark:border-[#2f3336] last:border-b-0">
                <button
                  className="flex justify-between items-center w-full text-left p-4 hover:bg-[#f7f7f7] dark:hover:bg-white/[0.03] transition-colors"
                  onClick={() => toggleFaq(i)}
                >
                  <span className="font-bold text-[15px] text-[#0f1419] dark:text-[#e7e9ea] pr-4">{faq.q}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-[#536471] dark:text-[#71767b] transition-transform duration-200 flex-shrink-0 ${
                      activeFaq === i ? 'rotate-180' : ''
                    }`} 
              />
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-200 ${
                    activeFaq === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 pb-4 text-[15px] text-[#536471] dark:text-[#71767b] leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}