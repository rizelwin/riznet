// app/(main)/affiliate/page.tsx
import { getAllAffiliateProducts } from '@/lib/api/affiliate';
import Image from 'next/image';
import Link from 'next/link';

export default async function AffiliatePage() {
  const products = await getAllAffiliateProducts();

  const tiktokProducts = products.filter(p => p.source === 'tiktok').slice(0, 8);
  const tokopediaProducts = products.filter(p => p.source === 'tokopedia').slice(0, 12);

  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
          Rekomendasi Produk Terbaik
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Koleksi gadget, aksesoris, dan barang viral pilihan dari TikTok Shop & Partner Resmi Tokopedia.
        </p>
      </div>

      {tiktokProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-2xl">🔥</span> Viral di TikTok Shop
            </h2>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-rose-100 text-rose-700">
              Live Updates
            </span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tiktokProducts.map((product) => (
              <ProductCard key={`tiktok-${product.id}`} product={product} />
            ))}
          </div>
        </section>
      )}

      {tokopediaProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-2xl">⭐</span> Pilihan Editor Riz.Net
            </h2>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-blue-100 text-blue-700">
              Garansi Resmi
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {tokopediaProducts.map((product) => (
              <ProductCard key={`tokopedia-${product.id}`} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ProductCard({ product }: { product: any }) {
  const isTikTok = product.source === 'tiktok';
  
  return (
    <div className="group relative bg-card rounded-xl border overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="aspect-square relative bg-gray-50 w-full overflow-hidden">
        <Image
          src={product.image || '/images/default-product.webp'}
          alt={product.name}
          fill
          loading="lazy"
          decoding="async"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        
        {product.discount && product.discount > 0 && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
            -{product.discount}%
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-sm line-clamp-2 mb-2 min-h-[2.5rem] leading-snug">
          {product.name}
        </h3>

        <div className="mt-auto space-y-3">
          <div className="flex items-baseline gap-2">
            <span className={`text-lg font-bold ${isTikTok ? 'text-rose-600' : 'text-foreground'}`}>
              {product.price}
            </span>
          </div>

          {(product.rating || product.sold) && (
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
              {product.rating && (
                <span className="flex items-center gap-0.5 bg-yellow-50 px-1.5 py-0.5 rounded text-yellow-700">
                   {Number(product.rating).toFixed(1)}
                </span>
              )}
              {product.sold && <span>Terjual {product.sold}</span>}
            </div>
          )}

          <Link
            href={product.url}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className={`block w-full text-center font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 text-sm ${
              isTikTok 
                ? 'bg-rose-600 hover:bg-rose-700 text-white' 
                : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900'
            }`}
          >
            {isTikTok ? 'Beli di TikTok' : 'Cek di Tokopedia'}
          </Link>
        </div>
      </div>
    </div>
  );
}