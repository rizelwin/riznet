'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';
import { CouponInput } from '@/components/cart/CouponInput';
import { ShippingEstimate } from '@/components/cart/ShippingEstimate';
import { products } from '@/data/products';

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    { product: products[2], quantity: 1 },
    { product: products[3], quantity: 1 },
  ]);
  const [coupon, setCoupon] = useState<string | undefined>();

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.priceValue * item.quantity, 0);
  const discount = coupon ? subtotal * 0.1 : 0;
  const tax = (subtotal - discount) * 0.11;
  const total = subtotal - discount + tax;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Card variant="glass" className="p-12 text-center">
              <ShoppingBag className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">Your cart is empty</h2>
              <p className="text-zinc-400 mb-6">Add some products to get started</p>
              <Link href="/shop"><Button>Browse Products</Button></Link>
            </Card>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-8">Shopping Cart</h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, idx) => (
                <CartItem
                  key={idx}
                  product={item.product}
                  quantity={item.quantity}
                  onUpdateQuantity={(qty) => {
                    const newItems = [...cartItems];
                    newItems[idx].quantity = qty;
                    setCartItems(newItems);
                  }}
                  onRemove={() => setCartItems(cartItems.filter((_, i) => i !== idx))}
                />
              ))}
              <div className="space-y-4 pt-4">
                <CouponInput
                  onApply={(code) => setCoupon(code)}
                  appliedCoupon={coupon}
                  onRemove={() => setCoupon(undefined)}
                />
                <ShippingEstimate />
              </div>
            </div>
            <div>
              <CartSummary subtotal={subtotal} discount={discount} tax={tax} total={total} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}