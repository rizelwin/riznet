"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, BellRing, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { getSubscriberCount } from '@/lib/api/subscribers';
import { subscribeToNewsletter } from '@/lib/actions/subscribe';

interface SubscribeButtonProps {
  className?: string;
}

export default function SubscribeButton({ className = "" }: SubscribeButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [subscriberCount, setSubscriberCount] = useState<number>(0);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    getSubscriberCount().then(setSubscriberCount).catch(console.error);

    const savedEmail = localStorage.getItem('riznet_subscribed_email');
    if (savedEmail) {
      setIsSubscribed(true);
      setEmail(savedEmail);
    }
  }, []);

  const handleClick = () => {
    if (isSubscribed) {
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
    } else {
      setIsOpen(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const result = await subscribeToNewsletter(email, 'Website Visitor');

      if (!result.success) {
        if (result.isAlreadySubscribed) {
          setStatus('success');
          setMessage('You are already subscribed!');
          setIsSubscribed(true);
        } else {
          throw new Error(result.message);
        }
      } else {
        setStatus('success');
        setMessage(result.message);
        setIsSubscribed(true);
        setSubscriberCount(prev => prev + 1);
        localStorage.setItem('riznet_subscribed_email', email);
      }
      
      setTimeout(() => {
        setIsOpen(false);
        setStatus('idle');
        setEmail('');
      }, 2500);
      
    } catch (error: any) {
      setStatus('error');
      setMessage(error.message || 'Failed to subscribe. Please try again.');
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    setStatus('idle');
    setMessage('');
  };

  return (
    <>
      <motion.button
        onClick={handleClick}
        className={`relative group ${className}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isSubscribed ? "Already subscribed" : "Subscribe to newsletter"}
      >
        <div className="relative">
          <motion.div
            className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
              isSubscribed
                ? 'bg-gradient-to-br from-emerald-500 to-teal-500 shadow-emerald-500/50'
                : 'bg-gradient-to-br from-red-500 to-red-600 shadow-red-500/50'
            }`}
            animate={isSubscribed ? { rotate: [0, -10, 10, -10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            {isSubscribed ? (
              <BellRing className="w-6 h-6 text-white" />
            ) : (
              <Bell className="w-6 h-6 text-white" />
            )}
          </motion.div>

          {!isSubscribed && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-background"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}

          {subscriberCount > 0 && (
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-background/90 backdrop-blur-sm rounded-full border border-white/10 text-xs font-semibold text-foreground whitespace-nowrap">
              {subscriberCount.toLocaleString()}
            </div>
          )}
        </div>

        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-background/95 backdrop-blur-sm rounded-lg border border-white/10 text-xs font-medium text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          {isSubscribed ? 'Subscribed ✓' : 'Subscribe'}
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && !isSubscribed && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
            >
              <div className="glass rounded-3xl border border-white/10 backdrop-blur-2xl p-8 shadow-2xl mx-4">
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4 text-foreground" />
                </button>

                <div className="text-center mb-6">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-500/50"
                    animate={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <Bell className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Subscribe to Newsletter
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Get weekly tech insights delivered to your inbox
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="modal-email" className="block text-sm font-semibold text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl glass border border-white/10 bg-white/5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all"
                      disabled={status === 'loading'}
                      required
                      autoFocus
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Subscribing...
                      </>
                    ) : (
                      <>
                        <Bell className="w-5 h-5" />
                        Subscribe Now
                      </>
                    )}
                  </motion.button>
                </form>

                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-center"
                  >
                    <CheckCircle2 className="w-6 h-6 mx-auto mb-2" />
                    <p className="font-semibold">{message}</p>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-center"
                  >
                    <AlertCircle className="w-6 h-6 mx-auto mb-2" />
                    <p className="font-semibold text-sm">{message}</p>
                  </motion.div>
                )}

                <p className="text-xs text-muted-foreground text-center mt-4">
                  We respect your privacy. Unsubscribe anytime.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-50 px-6 py-3 rounded-xl glass border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-xl shadow-lg"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="text-sm font-semibold text-foreground">
                You're already subscribed! ✓
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}