// components/shop/ProductGallery.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeImage = images[selectedIndex] || images[0] || '/placeholder.png';

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-[16/10] bg-zinc-900/80 border border-zinc-800 rounded-2xl overflow-hidden group shadow-2xl">
        <Image
          src={activeImage}
          alt={`${productName} preview ${selectedIndex + 1}`}
          fill
          priority
          className="object-cover object-top transition-all duration-500 group-hover:scale-105"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-950/70 hover:bg-zinc-900 border border-zinc-700/60 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-zinc-950/70 hover:bg-zinc-900 border border-zinc-700/60 text-white flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        <button
          onClick={() => setIsZoomed(true)}
          className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-xs font-medium text-zinc-300 hover:text-white flex items-center gap-1.5 backdrop-blur-md transition-colors"
        >
          <Eye size={14} /> Full View
        </button>

        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-400 backdrop-blur-md">
          {selectedIndex + 1} / {images.length}
        </span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedIndex(idx)}
            className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all snap-start ${
              selectedIndex === idx
                ? 'border-emerald-500 scale-100 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'border-zinc-800 opacity-60 hover:opacity-100'
            }`}
          >
            <Image
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              fill
              className="object-cover object-top"
            />
          </button>
        ))}
      </div>

      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div className="relative max-w-6xl w-full h-[85vh]">
            <Image
              src={activeImage}
              alt="Zoomed preview"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
