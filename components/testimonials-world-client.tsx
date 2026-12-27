'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Smartphone, Wrench, User, Calendar, Trash2, Loader2, Image as ImageIcon, X, CheckCircle2, AlertCircle, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { getPublicWorldTestimonials, type WorldTestimonial } from '@/lib/api/world-testimonials';
import { submitWorldTestimonialAction, deleteWorldTestimonialAction } from '@/lib/actions/testimonials';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from '@/components/ui/dialog';

const MAX_PHOTOS = 3;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function TestimonialsWorldClient() {
  const { isAdmin } = useAuth();
  const [testimonials, setTestimonials] = useState<WorldTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ avgRating: '0.0', total: 0 });
  
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [testimonialToDelete, setTestimonialToDelete] = useState<WorldTestimonial | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getPublicWorldTestimonials(50);
      setTestimonials(data);

      const avg = data.length > 0
        ? (data.reduce((sum: number, r: WorldTestimonial) => sum + r.rating, 0) / data.length).toFixed(1)
        : '0.0';

      setStats({ avgRating: avg, total: data.length });
    } catch (err) {
      console.error('Failed to load testimonials:', err);
      toast.error('Failed to load testimonials');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleDeleteClick = (testimonial: WorldTestimonial) => {
    setTestimonialToDelete(testimonial);
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = async () => {
    if (!testimonialToDelete) return;
    try {
      setDeletingId(testimonialToDelete.id);
      const result = await deleteWorldTestimonialAction(testimonialToDelete.id);
      if (result.success) {
        toast.success('Testimonial deleted successfully');
        setTestimonials(prev => prev.filter(t => t.id !== testimonialToDelete.id));
        setShowDeleteDialog(false);
        setTestimonialToDelete(null);
      } else {
        toast.error('Failed to delete', { description: result.message });
      }
    } catch (error: any) {
      toast.error('Failed to delete', { description: error.message });
    } finally {
      setDeletingId(null);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (photos.length + files.length > MAX_PHOTOS) {
      toast.error(`Maximum ${MAX_PHOTOS} photos allowed`);
      return;
    }

    const validFiles: File[] = [];
    const newPreviews: string[] = [];

    files.forEach(file => {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`File ${file.name} exceeds 5MB limit`);
        return;
      }
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        toast.error(`File ${file.name} is not a valid image`);
        return;
      }
      validFiles.push(file);
      newPreviews.push(URL.createObjectURL(file));
    });

    setPhotos(prev => [...prev, ...validFiles]);
    setPhotoPreviews(prev => [...prev, ...newPreviews]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
    setPhotoPreviews(prev => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    try {
      photos.forEach(photo => formData.append('photos', photo));
      const result = await submitWorldTestimonialAction(formData);
      
      if (result.success) {
        toast.success(result.message);
        setShowSubmitDialog(false);
        setPhotos([]);
        setPhotoPreviews([]);
        fetchData();
      } else {
        toast.error(result.message);
      }
    } catch (error: any) {
      toast.error('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <motion.header className="text-center mb-12" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
          World-Class Service Testimonials
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Authentic reviews from our valued clientele. Over <strong className="text-foreground">1,200+ devices</strong> trusted to Riz.Net technicians since 2021.
        </p>
        
        <div className="mt-8">
          <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
            <DialogTrigger asChild>
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20">
                <Plus className="w-5 h-5 mr-2"/>
                Share Your Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Submit a Testimonial</DialogTitle>
                <DialogDescription>
                  Share your service experience with us. Your review will be visible after admin approval.
                </DialogDescription>
              </DialogHeader>
              
              <form action={handleSubmit} className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name *</label>
                    <Input name="user_name" required minLength={2} placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email (Optional)</label>
                    <Input name="user_email" type="email" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Device Model</label>
                    <Input name="device_model" placeholder="e.g., iPhone 14 Pro, MacBook Air M2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Service Type</label>
                    <Input name="service_type" placeholder="e.g., Screen Replacement, Data Recovery" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Rating *</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <label key={star} className="cursor-pointer">
                        <input type="radio" name="rating" value={star} defaultChecked={star === 5} className="sr-only peer" required />
                        <Star className="w-8 h-8 text-slate-300 peer-checked:text-indigo-500 peer-checked:fill-indigo-500 transition-colors" />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Review *</label>
                  <Textarea name="comment" required minLength={10} rows={4} placeholder="Describe your experience with our service..." />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Photos (Max {MAX_PHOTOS})</label>
                  <div className="flex flex-wrap gap-3">
                    {photoPreviews.map((preview, idx) => (
                      <div key={idx} className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                        <img src={preview} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                        <button type="button" onClick={() => removePhoto(idx)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {photos.length < MAX_PHOTOS && (
                      <button type="button" onClick={() => fileInputRef.current?.click()} className="w-20 h-20 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center text-slate-500 hover:border-indigo-500 hover:text-indigo-500 transition-colors">
                        <ImageIcon className="w-6 h-6" />
                        <span className="text-xs mt-1">Add</span>
                      </button>
                    )}
                  </div>
                  <input ref={fileInputRef} type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple onChange={handlePhotoChange} className="hidden" />
                  <p className="text-xs text-muted-foreground">Max 5MB per image. JPG, PNG, or WebP.</p>
                </div>

                <DialogFooter className="mt-6">
                  <Button type="button" variant="outline" onClick={() => setShowSubmitDialog(false)} disabled={isSubmitting}>Cancel</Button>
                  <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700">
                    {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
                    Submit Testimonial
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </motion.header>

      <motion.div className="flex flex-col items-center my-8 p-8 rounded-2xl glass border border-white/10 max-w-sm mx-auto shadow-xl" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1, duration: 0.5 }}>
        <div className="text-6xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">{stats.avgRating}</div>
        <div className="flex gap-1 mt-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={28} fill={i < Math.round(Number(stats.avgRating)) ? 'currentColor' : 'none'} stroke="currentColor" className={i < Math.round(Number(stats.avgRating)) ? 'text-indigo-400' : 'text-slate-500'} />
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-3">Based on {stats.total} verified service reviews</p>
      </motion.div>

      <section className="testimoni-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-12">
              <Loader2 size={32} className="animate-spin text-indigo-500 mb-4" />
              <p className="text-muted-foreground">Loading verified testimonials...</p>
            </div>
          ) : testimonials.length > 0 ? (
            testimonials.map((review, index) => (
              <motion.div key={review.id} className="group relative glass p-6 rounded-xl border border-white/10 shadow-lg hover:shadow-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300 flex flex-col" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05, duration: 0.4 }}>
                {isAdmin && (
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(review)} disabled={deletingId === review.id} className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0 hover:bg-red-500/10 text-red-500 z-10">
                    {deletingId === review.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                  </Button>
                )}

                <div className="flex gap-0.5 mb-3" aria-label={`Rating: ${review.rating} out of 5`}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < review.rating ? 'currentColor' : 'none'} stroke="currentColor" className={i < review.rating ? 'text-indigo-400' : 'text-slate-600'} />
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-3 text-xs text-indigo-300/80">
                  <Smartphone size={14} />
                  <span className="font-medium">{review.device_model || 'General Device'}</span>
                  <span className="text-slate-500">•</span>
                  <Wrench size={14} />
                  <span>{review.service_type || 'Professional Service'}</span>
                </div>

                <p className="text-slate-800 dark:text-slate-200 leading-relaxed mb-4 italic text-base flex-grow">
                  &ldquo;{review.comment}&rdquo;
                </p>

                {review.photos && review.photos.length > 0 && (
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                    {review.photos.map((photo, idx) => (
                      <img key={idx} src={photo} alt={`Testimonial photo ${idx + 1}`} className="w-20 h-20 rounded-lg object-cover border border-white/10 hover:scale-105 transition-transform cursor-pointer" onClick={() => window.open(photo, '_blank')} />
                    ))}
                  </div>
                )}

                <div className="flex justify-between items-center text-sm text-muted-foreground border-t border-white/5 pt-3 mt-auto">
                  <div className="flex items-center gap-2 truncate mr-2">
                    <User size={14} />
                    <span className="font-medium text-foreground/80 truncate">{review.user_name || 'Valued Customer'}</span>
                  </div>
                  <div className="flex items-center gap-1 whitespace-nowrap">
                    <Calendar size={12} />
                    <span>{new Date(review.created_at).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="glass col-span-full text-center p-12 rounded-xl border border-white/10">
              <AlertCircle size={48} className="mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground text-lg font-medium">No verified testimonials yet.</p>
              <p className="text-muted-foreground mt-2 text-sm">We’re processing new service reviews. Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </section>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Testimonial?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone. This will permanently delete the testimonial and its associated photos from the public page.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-red-600 hover:bg-red-700">
              {deletingId ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Trash2 className="w-4 h-4 mr-2" />}
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}