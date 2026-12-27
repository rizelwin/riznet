// components/LeagueSwitcher.tsx
'use client';

import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';

export default function LeagueSwitcher() {
  const [isVisible, setIsVisible] = useState(false);
  const [lang, setLang] = useState('id');

  useEffect(() => {
    const saved = localStorage.getItem('riznet-lang') || 'id';
    setLang(saved);
    const timer = setTimeout(() => setIsVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleLanguage = () => {
    const newLang = lang === 'id' ? 'en' : 'id';
    setLang(newLang);
    localStorage.setItem('riznet-lang', newLang);
    document.documentElement.lang = newLang;
    console.log('Bahasa diubah ke:', newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={`fixed bottom-24 left-6 z-[9999] transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      aria-label={`Ganti ke ${lang === 'id' ? 'English' : 'Bahasa Indonesia'}`}
    >
      <div className="flex items-center gap-1.5 bg-black rounded-full px-3 py-1.5 shadow-lg border border-gray-800">
        <Globe className="w-3.5 h-3.5 text-white"/>
        <span className="text-xs font-medium text-white">
          {lang === 'id' ? 'ID' : 'EN'}
        </span>
      </div>
    </button>
  );
}