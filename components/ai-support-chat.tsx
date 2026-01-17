'use client';

'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Bot, User } from 'lucide-react';

const OFFICIAL_WHATSAPP_LINK = 'https://wa.me/6282257660240';

export function AISupportChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { role: 'user' as const, content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setWhatsappLink('');

    try {
      const res = await fetch('/api/support/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const aiResponse = await res.text();
      setMessages((prev) => [...prev, { role: 'ai', content: aiResponse }]);
      setWhatsappLink(OFFICIAL_WHATSAPP_LINK);
    } catch (err) {
      const errorMsg =
        'Temporarily unavailable. Please contact us directly via WhatsApp for immediate assistance.';
      setMessages((prev) => [...prev, { role: 'ai', content: errorMsg }]);
      setWhatsappLink(OFFICIAL_WHATSAPP_LINK);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-900 shadow-lg transition-all duration-300 hover:shadow-xl">

        <div className="h-96 overflow-y-auto p-4 space-y-4 font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-100 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">

          {messages.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 mt-8 animate-fade-in">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                <Bot className="text-blue-600 dark:text-blue-400 w-6 h-6" aria-hidden="true" />
              </div>
              <p className="font-semibold text-gray-900 dark:text-white">Hi! I’m RizBot, your Riz.Net repair assistant.</p>
              <p className="text-xs mt-1 opacity-90">Describe your device issue — get instant diagnostic advice.</p>
              
              <div className="mt-4 space-y-2">
                {[
                  'My phone won’t turn on after water exposure?',
                  'My laptop overheats and shuts down automatically?',
                  'Wi-Fi connects but no internet access?',
                ].map((text, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(text)}
                    className="w-full text-left bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded-lg text-xs font-medium border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 hover:bg-blue-100 dark:hover:bg-blue-800/40 transition-colors"
                  >
                    • {text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 font-medium relative ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-none'
                }`}
              >
                {msg.content}
                <div className="absolute -bottom-1 left-3 w-2 h-2 rotate-45 bg-inherit"/>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-xl rounded-bl-none px-4 py-3 relative">
                <div className="flex space-x-1.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
                <div className="absolute -bottom-1 left-3 w-2 h-2 rotate-45 bg-inherit"/>
              </div>
            </div>
          )}

          <div ref={messagesEndRef}/>
        </div>

        {whatsappLink && (
          <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 p-3 animate-slide-up">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true"/>
              Continue on WhatsApp — Talk Directly with Rizal
            </a>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1.5 text-center">
              24/7 fast response • Free consultation • ATEI-certified technician
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="border-t border-gray-200 dark:border-gray-700 p-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe your device issue..."
              className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              aria-label="Send message"
            >
              <Send className="w-4 h-4"/>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}