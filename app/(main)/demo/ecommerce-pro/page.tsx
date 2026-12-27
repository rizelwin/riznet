'use client';

import { useState } from 'react';
import { DemoNav } from '@/components/demo/DemoNav';
import { ShoppingCart, Search, Star, Quote, User } from 'lucide-react';

const products = [
  { id: 1, name: 'Premium Sneakers', price: 'Rp 1.250.000', img: 'https://placehold.co/300x300/f1f5f9/475569?text=Shoe' },
  { id: 2, name: 'Leather Backpack', price: 'Rp 850.000', img: 'https://placehold.co/300x300/f1f5f9/475569?text=Bag' },
  { id: 3, name: 'Smart Watch Gen 5', price: 'Rp 2.100.000', img: 'https://placehold.co/300x300/f1f5f9/475569?text=Watch' },
  { id: 4, name: 'Wireless Headset', price: 'Rp 650.000', img: 'https://placehold.co/300x300/f1f5f9/475569?text=Audio' },
];

const testimonials = [
  {
    name: 'Bang Anjay',
    role: 'Pelanggan Setia',
    quote: 'Gila sih, pengirimannya cepet banget! Barangnya juga original dan packingnya aman. Mantap jiwa!'
  },
  {
    name: 'Markonah',
    role: 'Ibu Rumah Tangga',
    quote: 'Suka banget sama tasnya, bahannya bagus dan harganya sangat terjangkau. Recommended seller!'
  },
  {
    name: 'Paijo',
    role: 'Mahasiswa',
    quote: 'Headsetnya enak banget buat gaming, bassnya nendang dan mic-nya jelas. Bakal langganan terus di sini.'
  }
];

export default function EcommerceDemo() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-50">
      <DemoNav title="E-Commerce Pro Store" />
      
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-6 py-4 flex items-center justify-between sticky top-[53px] z-40">
        <div className="font-bold text-xl tracking-tight">RizStore.</div>
        <div className="flex-1 max-w-md mx-8 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-zinc-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari produk..." 
              className="w-full pl-10 pr-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
            />
          </div>
        </div>
        <button className="relative p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
          <ShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-in zoom-in">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Flash Sale Weekend!</h2>
        <p className="text-blue-100 text-lg">Diskon hingga 50% untuk produk elektronik dan fashion pilihan.</p>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Produk Terlaris</h3>
          <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">Lihat Semua</button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {products.map((item) => (
            <div key={item.id} className="bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden group hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="aspect-square bg-zinc-100 dark:bg-zinc-800 relative">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                <button 
                  onClick={() => setCartCount(c => c + 1)}
                  className="absolute bottom-4 right-4 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-600 hover:text-white"
                >
                  <ShoppingCart size={18} />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1 mb-1">
                  <Star size={12} className="text-yellow-400 fill-current" />
                  <span className="text-xs text-zinc-500">4.8 (120)</span>
                </div>
                <h4 className="font-semibold text-sm mb-1 truncate">{item.name}</h4>
                <div className="text-blue-600 dark:text-blue-400 font-bold">{item.price}</div>
              </div>
            </div>
          ))}
        </div>

        <section className="border-t border-zinc-200 dark:border-zinc-800 pt-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold mb-2">Apa Kata Mereka?</h3>
            <p className="text-zinc-500">Ulasan nyata dari pelanggan setia RizStore.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testi, index) => (
              <div key={index} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-zinc-100 dark:text-zinc-800" />
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={14} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-6 relative z-10">
                  "{testi.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                    {testi.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{testi.name}</div>
                    <div className="text-xs text-zinc-500">{testi.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      
      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 py-8 text-center text-sm text-zinc-500">
        <p>© 2026 RizStore Demo. Powered by Riz.Net E-Commerce Pro.</p>
      </footer>
    </div>
  );
}