'use client';

import { useState } from 'react';
import Image from 'next/image';
import { getProductBySlug } from '@/data/products';

interface ProductGalleryProps {
  images: string[];
  name: string;
  slug: string;
}

export function ProductGallery({ images, name, slug }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [imageError, setImageError] = useState(false);

  const product = getProductBySlug(slug);
  const mainImage = product?.image || `/assets/${slug}.webp`;

  const thumbnailImages = [
    mainImage,
    ...images.slice(0, 3),
  ];

  return (
    <div className="space-y-4">
      <div className="relative aspect-video bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
        {!imageError ? (
          <Image
            src={mainImage}
            alt={name}
            fill
            className="object-cover"
            priority
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${images[selectedImage] || 'from-zinc-800 to-zinc-900'} flex flex-col items-center justify-center p-8`}>
            <h3 className="text-3xl font-bold text-white/90 text-center">{name}</h3>
            <p className="text-sm text-white/60 mt-2">Product Preview</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={() => {
            setSelectedImage(0);
            setImageError(false);
          }}
          className={`aspect-video rounded-lg overflow-hidden border-2 transition-all relative ${
            selectedImage === 0 && !imageError ? 'border-[#00d4aa]' : 'border-zinc-800'
          }`}
        >
          <Image
            src={mainImage}
            alt={`${name} - 1`}
            fill
            className="object-cover"
            onError={() => {}}
          />
        </button>

        {images.slice(0, 3).map((img, idx) => (
          <button
            key={idx + 1}
            onClick={() => setSelectedImage(idx + 1)}
            className={`aspect-video rounded-lg overflow-hidden border-2 transition-all ${
              selectedImage === idx + 1 ? 'border-[#00d4aa]' : 'border-zinc-800'
            }`}
          >
            <div className={`w-full h-full bg-gradient-to-br ${img} flex items-center justify-center`}>
              <span className="text-xs font-bold text-white/60">{idx + 2}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}