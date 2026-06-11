'use client';

import { useEffect, useState, useCallback } from 'react';
import { AdSlot } from '@/components/ad-slot';
import { MapPin, Phone, Mail, Clock, Star, RefreshCw, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

interface Review {
  id: string;
  rating: number;
  comment: string;
  user_name?: string;
  created_at: string;
  is_verified: boolean;
}

function RizNetAIIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6"/>
          <stop offset="50%" stopColor="#8b5cf6"/>
          <stop offset="100%" stopColor="#ec4899"/>
        </linearGradient>
      </defs>

      <circle 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="url(#aiGradient)" 
        strokeWidth="1.5"
        className="opacity-30"
      />
      <path 
        d="M12 6C9.5 6 7.5 7.5 7.5 9.5C7.5 10.5 8 11.3 8.7 11.8C8.3 12.3 8 13 8 13.8C8 15.5 9.5 17 11.3 17H12.7C14.5 17 16 15.5 16 13.8C16 13 15.7 12.3 15.3 11.8C16 11.3 16.5 10.5 16.5 9.5C16.5 7.5 14.5 6 12 6Z" 
        fill="url(#aiGradient)"
        className="animate-pulse"
        style={{ animationDuration: '3s' }}
      />
      
      {/* Neural Nodes */}
      <circle cx="10" cy="9" r="0.8" fill="white"/>
      <circle cx="14" cy="9" r="0.8" fill="white"/>
      <circle cx="12" cy="11" r="0.8" fill="white"/>
      <circle cx="10" cy="13" r="0.8" fill="white"/>
      <circle cx="14" cy="13" r="0.8" fill="white"/>
      
      {/* Connection Lines */}
      <line x1="10" y1="9" x2="12" y2="11" stroke="white" strokeWidth="0.5" opacity="0.6"/>
      <line x1="14" y1="9" x2="12" y2="11" stroke="white" strokeWidth="0.5" opacity="0.6"/>
      <line x1="12" y1="11" x2="10" y2="13" stroke="white" strokeWidth="0.5" opacity="0.6"/>
      <line x1="12" y1="11" x2="14" y2="13" stroke="white" strokeWidth="0.5" opacity="0.6"/>
      
      {/* Sparkles */}
      <path 
        d="M18 5L18.5 6.5L20 7L18.5 7.5L18 9L17.5 7.5L16 7L17.5 6.5L18 5Z" 
        fill="url(#aiGradient)"
        className="animate-ping"
        style={{ animationDuration: '2s' }}
      />
      <path 
        d="M5 16L5.3 17L6.3 17.3L5.3 17.6L5 18.6L4.7 17.6L3.7 17.3L4.7 17L5 16Z" 
        fill="url(#aiGradient)"
        className="animate-ping"
        style={{ animationDuration: '2.5s' }}
      />
    </svg>
  );
}

export default function ContactPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchReviews = useCallback(async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setIsRefreshing(true);
    
    try {
      const res = await fetch('/api/interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'get_public_reviews' }),
        cache: 'no-store', // Force fresh data
      });

      if (!res.ok) throw new Error('Failed to load reviews');
      const { data } = await res.json();
      const verified = (data || []).filter((r: any) => r.is_verified);
      setReviews(verified.slice(0, 5)); // Show top 5 verified reviews
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Failed to load reviews:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();

    const interval = setInterval(() => {
      fetchReviews(true);
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchReviews]);

  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.283794027252!2d106.82518417522202!3d-6.17511629404108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3bc5a61d2c5%3A0x6c5d2b95b641b2d2!2sJl.%20Melati%20No.10%2C%20Petojo%20Utara%2C%20Kec.%20Gambir%2C%20Kota%20Jakarta%20Pusat!5e0!3m2!1sen!2sus!4v1718912000000!5m2!1sen!2sus';

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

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

        <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-blue-900/50 dark:via-purple-900/50 dark:to-pink-900/50 flex items-center justify-center shadow-lg">
                <RizNetAIIcon className="w-10 h-10" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              AI-Powered Instant Support
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 text-base">
              Get diagnostic suggestions in seconds with RizNet AI Assistant
            </p>
            <Link
              href="/help"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <RizNetAIIcon className="w-5 h-5"/>
              Chat with AI Support
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="border border-border rounded-lg p-6 bg-card hover:shadow-lg transition-shadow duration-300">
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

          <div className="border border-border rounded-lg p-6 bg-card hover:shadow-lg transition-shadow duration-300">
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

          <div className="border border-border rounded-lg p-6 bg-card hover:shadow-lg transition-shadow duration-300">
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-success"/>
            </div>
            <h3 className="font-semibold text-lg mb-3">Address</h3>
            <p className="font-medium mb-2">Jl. Melati No.10, Central Jakarta</p>
            <p className="text-sm text-muted-foreground italic">
              On-site service available in Jakarta and surrounding areas (≤15 km radius).
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card hover:shadow-lg transition-shadow duration-300">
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
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">Trusted by 1,200+ Customers</h2>
              {reviews.length > 0 && (
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.round(Number(avgRating))
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                    {avgRating}
                  </span>
                </div>
              )}
            </div>
            <button
              onClick={() => fetchReviews(true)}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors disabled:opacity-50"
              title="Refresh reviews"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="text-sm hidden sm:inline">Refresh</span>
            </button>
          </div>

          {lastUpdate && (
            <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
              <CheckCircle2 className="w-3 h-3 text-green-500" />
              <span>
                Last updated: {lastUpdate.toLocaleTimeString('id-ID', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </span>
              <span className="text-muted-foreground/50">• Auto-refresh every 30s</span>
            </div>
          )}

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
            <AnimatePresence mode="popLayout">
              <div className="space-y-4">
                {reviews.map((review, idx) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border border-border rounded-lg p-5 bg-card hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                          {(review.user_name || 'P').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-sm">
                            {review.user_name || 'Pelanggan'}
                          </p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < review.rating
                                    ? 'text-yellow-500 fill-yellow-500'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verified</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground italic mb-3">"{review.comment}"</p>
                    <p className="text-xs text-gray-500">
                      {new Date(review.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          ) : (
            <p className="text-center text-muted-foreground py-8">No reviews yet.</p>
          )}

          <div className="mt-6 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
            >
              View all reviews
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mb-16">
        <AdSlot adSlot="0987654321" format="responsive"/>
      </div>
    </main>
  );
}