'use client';

import { Heart } from 'lucide-react';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { Card } from '@/components/common/Card';

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-8">My Wishlist</h1>
          <Card variant="glass" className="p-12 text-center">
            <Heart className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Your wishlist is empty</h2>
            <p className="text-zinc-400">Start adding products you love!</p>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
}