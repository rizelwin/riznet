// components/fallback-image.tsx
'use client';

import { useState, useEffect } from 'react';
import Image, { ImageProps } from 'next/image';

export interface FallbackImageProps extends Omit<ImageProps, 'src' | 'alt'> {
  src: string;
  alt: string;
  fallbackType?: 'avatar' | 'logo' | 'generic';
  fallback?: string;
  nameInitial?: string;
  priority?: boolean;
}

const SUPABASE_STORAGE_URL = 'https://naokscpvlzvwoonlkaeu.supabase.co/storage/v1/object/public/v1/';

export default function FallbackImage({
  src,
  alt,
  width,
  height,
  className = '',
  fallbackType = 'generic',
  fallback = '/placeholder-user.webp',
  nameInitial = 'R',
  priority = false,
  ...rest
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    setHasError(true);

    if (fallbackType !== 'avatar' && fallback) {
      setImgSrc(fallback);
      return;
    }

    if (fallbackType === 'avatar') {
      setImgSrc('/placeholder-avatar.png');
    }
  };

  if (hasError && fallbackType === 'avatar') {
    return (
      <div
        className="relative rounded-full overflow-hidden shadow-lg border-4 border-white dark:border-gray-800 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold"
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <span className="text-3xl md:text-4xl">{nameInitial.toUpperCase()}</span>
        <div className="absolute -bottom-2 right-2 bg-white text-blue-700 font-semibold px-2 py-1 rounded text-xs shadow-md dark:bg-gray-800 dark:text-blue-300 whitespace-nowrap">
          ATEI Certified
        </div>
      </div>
    );
  }

  let finalSrc = imgSrc;

  if (hasError && imgSrc.startsWith('/og/')) {
    const supabasePath = imgSrc.replace('/og/', '');
    finalSrc = `${SUPABASE_STORAGE_URL}${supabasePath}`;
  }

  if (!imgSrc.startsWith('http') && !imgSrc.startsWith('/')) {
    finalSrc = `${SUPABASE_STORAGE_URL}${imgSrc}`;
  }

  return (
    <Image
      src={finalSrc}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={handleError}
      priority={priority}
      decoding="async"
      {...rest}
/>
  );
}