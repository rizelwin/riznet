// components/StorePromoCard.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export const StorePromoCard = () => {
  return (
    <motion.a
      href="https://riznet-store.vercel.app"
      target="_blank"
      rel="noopener noreferrer"
      className="glass-blue block rounded-2xl p-6 transition-all duration-300 hover:shadow-glow-blue cursor-pointer group max-w-lg mx-auto"
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start gap-5">
        <motion.div
          className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 border-yellow-400 shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <Image
            src="/assets/store-icon.webp"
            alt="RizNet Store"
            width={192}
            height={192}
            className="w-full h-full object-cover"
      />
        </motion.div>

        <div className="flex-1">
          <div className="text-xs text-muted-foreground mb-1">RizNet Store</div>
          <h3 className="font-display font-bold text-foreground text-lg mb-2">
            Belanja Aksesoris & Suku Cadang
          </h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            Temukan baterai, charger, layar, dan komponen OEM asli untuk perangkat Anda — dengan harga terbaik dan garansi resmi.
          </p>
          <span className="text-xs text-primary font-medium flex items-center group-hover:gap-1 transition-all">
            Kunjungi Toko Sekarang
            <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity"/>
          </span>
        </div>
      </div>
    </motion.a>
  );
};