// app/contact/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { AdSlot } from '@/components/ad-slot';
import { MapPin, Phone, Mail, Clock, MessageCircle, Star } from 'lucide-react';
import Link from 'next/link';

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
}


export default function ContactPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch('/api/interactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'get_public_reviews' }),
        });

        if (!res.ok) throw new Error('Failed to load reviews');
        const { data } = await res.json();
        const verified = (data || []).filter((r: any) => r.is_verified);
        setReviews(verified.slice(0, 3));
      } catch (err) {
        console.error('Failed to load reviews:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.283794027252!2d106.82518417522202!3d-6.17511629404108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3bc5a61d2c5%3A0x6c5d2b95b641b2d2!2sJl.%20Melati%20No.10%2C%20Petojo%20Utara%2C%20Kec.%20Gambir%2C%20Kota%20Jakarta%20Pusat!5e0!3m2!1sen!2sus!4v1718912000000!5m2!1sen!2sus';
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-4">
        <AdSlot adSlot="1234567890" format="horizontal"/>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Contact Riz.Net Official</h1>
          <p className="text-muted-foreground text-lg">
            Get instant help support with guaranteed response within 8 minutes.
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
              <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400"/>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Prefer Instant Help?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Try our AI Assistant first — get a diagnostic suggestion in seconds.
          </p>
          <Link
            href="/help"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-5 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4"/>
            Open AI Chat
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="border border-border rounded-lg p-6 bg-card">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Phone className="h-6 w-6 text-accent"/>
            </div>
            <h3 className="font-semibold text-lg mb-3">WhatsApp (Recommended)</h3>
            <a
              href="https://wa.me/6282257660240?text=Hi%20Riz.Net%2C%20I%27d%20like%20to%20consult%20about%20a%20repair."
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-2xl font-bold text-accent hover:underline block mb-3"
            >
              +62 822-5766-0240
            </a>
            <p className="text-sm text-muted-foreground italic">
              Send photos/videos of the issue — faster and more accurate diagnosis.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-primary"/>
            </div>
            <h3 className="font-semibold text-lg mb-3">Email</h3>
            <a
              href="mailto:rizelwinhaner@gmail.com"
              className="text-accent hover:underline block mb-3"
            >
              rizelwinhaner@gmail.com
            </a>
            <p className="text-sm text-muted-foreground italic">
              For detailed inquiries or business consultation.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card">
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-success"/>
            </div>
            <h3 className="font-semibold text-lg mb-3">Address</h3>
            <p className="font-medium mb-2">Jl. Melati No.10, Central Jakarta</p>
            <p className="text-sm text-muted-foreground italic">
              On-site service available in Jakarta and surrounding areas (≤15 km radius).
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card">
            <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-destructive"/>
            </div>
            <h3 className="font-semibold text-lg mb-3">Operating Hours</h3>
            <p className="font-medium mb-2">24 Hours / 7 Days</p>
            <p className="text-sm text-muted-foreground italic">
              Every day, including national holidays.
            </p>
          </div>
        </div>

        <div className="border border-border rounded-lg p-6 bg-card mb-12">
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">Data Security</h3>
          <p className="text-muted-foreground leading-relaxed">
            We never access or delete your data without permission. Free backup included for warranty customers.
            Your privacy is our priority.
          </p>
        </div>

      <div className="rounded-lg overflow-hidden border border-border mb-12 w-full aspect-video relative">
  <iframe
    src={mapEmbedUrl}
    width="100%"
    height="100%"
    frameBorder="0"
    style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    allowFullScreen
    loading="lazy"
    title="Riz.Net Location in Central Jakarta"
  ></iframe>
</div>


        <div className="mb-12">
          <h2 className="text-2xl font-bold text-center mb-8">Trusted by 1,200+ Customers</h2>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border border-border rounded-lg p-5 bg-card animate-pulse">
                  <div className="h-4 bg-muted rounded w-1/3 mb-3"></div>
                  <div className="h-3 bg-muted rounded w-full mb-2"></div>
                  <div className="h-3 bg-muted rounded w-5/6"></div>
                </div>
              ))}
            </div>
          ) : reviews.length > 0 ? (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border border-border rounded-lg p-5 bg-card">
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">“{review.comment}”</p>
                  <p className="text-sm text-gray-500 mt-2">— Verified Customer</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No reviews yet.</p>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 mb-16">
        <AdSlot adSlot="0987654321" format="responsive"/>
      </div>
    </main>
  );
}