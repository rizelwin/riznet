'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, Smartphone, Wrench, User, Calendar, Trash2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { 
  getPublicServiceTestimonials, 
  deleteServiceTestimonial,
  type ServiceTestimonial 
} from '@/lib/api/service-testimonials';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function TestimonialsClient() {
  const { isAdmin } = useAuth();
  const [testimonials, setTestimonials] = useState<ServiceTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ avgRating: '0.0', total: 0 });
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState<ServiceTestimonial | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const data = await getPublicServiceTestimonials(50);
      setTestimonials(data);

      const avg = data.length > 0
        ? (data.reduce((sum: number, r: ServiceTestimonial) => sum + r.rating, 0) / data.length).toFixed(1)
        : '0.0';

      setStats({ avgRating: avg, total: data.length });
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteClick = (testimonial: ServiceTestimonial) => {
    setTestimonialToDelete(testimonial);
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (!testimonialToDelete) return;

    try {
      setDeletingId(testimonialToDelete.id);
      await deleteServiceTestimonial(testimonialToDelete.id);
      
      toast.success('Testimoni berhasil dihapus');
      setTestimonials(prev => prev.filter(t => t.id !== testimonialToDelete.id));
      setShowDeleteDialog(false);
      setTestimonialToDelete(null);
    } catch (error: any) {
      toast.error('Gagal menghapus testimoni', { description: error.message });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <motion.header
        className="text-center mb-8"
        role="banner"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
      >
        <h1 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          Testimoni Servis HP
        </h1>
        <p className="text-muted-foreground text-lg">
          Ulasan asli dari pelanggan yang sudah menyelesaikan servis di Riz.Net
        </p>
      </motion.header>

      <motion.div
        className="flex flex-col items-center my-8 p-8 rounded-2xl glass border border-white/10 max-w-sm mx-auto shadow-xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05, duration: 0.15 }}
      >
        <div className="text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          {stats.avgRating}
        </div>
        <div className="flex gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={28}
              fill={i < Math.round(Number(stats.avgRating)) ? 'currentColor' : 'none'}
              stroke="currentColor"
              className={i < Math.round(Number(stats.avgRating)) ? 'text-indigo-400' : 'text-slate-500'}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-3">
          Based on {stats.total} verified service reviews
        </p>
      </motion.div>

      <p className="text-center max-w-2xl mx-auto mb-10 text-muted-foreground leading-relaxed">
        Lebih dari <strong className="text-foreground">1,200+ perangkat</strong> telah dipercayakan kepada teknisi Riz.Net sejak 2021.
        <br />
        Di bawah ini adalah ulasan servis asli — <em>unedited and authentic</em>.
      </p>

      <section className="testimoni-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-12">
              <div className="w-10 h-10 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
              <p className="text-muted-foreground">Loading verified testimonials...</p>
            </div>
          ) : testimonials.length > 0 ? (
            testimonials.map((review, index) => (
              <motion.div
                key={review.id}
                className="group relative glass p-6 rounded-xl border border-white/10 shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-500/30 transition-all duration-200 flex flex-col"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.02, duration: 0.15 }}
              >
                {isAdmin && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteClick(review)}
                    disabled={deletingId === review.id}
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0 hover:bg-red-500/10 text-red-500"
                  >
                    {deletingId === review.id ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Trash2 size={14} />
                    )}
                  </Button>
                )}

                <div className="flex gap-0.5 mb-3" aria-label={`Rating: ${review.rating} out of 5`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < review.rating ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      className={i < review.rating ? 'text-indigo-400' : 'text-slate-600'}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-3 text-xs text-indigo-300/80">
                  <Smartphone size={14} />
                  <span className="font-medium">{review.device_model || 'Unknown Device'}</span>
                  <span className="text-slate-500">•</span>
                  <Wrench size={14} />
                  <span>{review.service_type || 'General Service'}</span>
                </div>

                <p className="text-slate-800 dark:text-slate-200 leading-relaxed mb-4 italic text-base flex-grow">
                  &ldquo;{review.comment}&rdquo;
                </p>

                <div className="flex justify-between items-center text-sm text-muted-foreground border-t border-white/5 pt-3 mt-auto">
                  <div className="flex items-center gap-2 truncate mr-2">
                    <User size={14} />
                    <span className="font-medium text-foreground/80 truncate">
                      {review.user_name || 'Customer'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 whitespace-nowrap">
                    <Calendar size={12} />
                    <span>
                      {new Date(review.created_at).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="glass col-span-full text-center p-12 rounded-xl border border-white/10">
              <p className="text-muted-foreground text-lg">No verified testimonials yet.</p>
              <p className="text-muted-foreground mt-2 text-sm">
                We’re processing new service reviews — please check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Testimoni?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan. Testimoni akan dihapus permanen dari halaman publik.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Hapus Permanen
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}