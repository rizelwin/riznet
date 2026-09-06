'use client';

import { useState, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Star, Share2, Check, MessageCircle, Flag, Eye, 
  ThumbsUp, Image as ImageIcon, X, ChevronLeft, 
  ChevronRight, ExternalLink, Copy, BadgeCheck,
  Clock, Smartphone, Monitor, Tablet, Loader2, Shield,
  ThumbsDown
} from 'lucide-react';
import { voteReviewAction } from '@/lib/actions/reviews';
import { useAuth } from '@/hooks/useAuth';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface ReviewImage {
  id: string;
  image_url: string;
  display_order: number;
}

interface ReviewCardProps {
  id: string;
  name: string;
  device?: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
  isAdmin?: boolean;
  helpfulCount?: number;
  images?: ReviewImage[];
  onVote?: (reviewId: string, voteType: 'helpful' | 'not_helpful') => void;
  createdAt?: string;
  status?: 'pending' | 'approved' | 'rejected' | 'spam';
}

const DEVICE_ICONS: Record<string, any> = {
  'Android': Smartphone,
  'iOS': Smartphone,
  'Desktop': Monitor,
  'Tablet': Tablet,
};

function AdminBadge() {
  return (
    <Badge className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-700 dark:text-amber-400 border-amber-500/30 text-xs font-semibold">
      <Shield className="w-3 h-3 mr-0.5" />
      Admin
    </Badge>
  );
}

interface HelpfulButtonProps {
  reviewId: string;
  initialCount: number;
  onVote?: (reviewId: string, voteType: 'helpful' | 'not_helpful') => void;
}

function HelpfulButton({ reviewId, initialCount, onVote }: HelpfulButtonProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [userVote, setUserVote] = useState<'helpful' | 'not_helpful' | null>(null);

  const handleVote = useCallback(async (voteType: 'helpful' | 'not_helpful') => {
    if (!user) {
      toast.error('Login diperlukan', {
        description: 'Silakan login untuk memberikan vote',
      });
      return;
    }

    if (loading) return;

    setLoading(true);
    try {
      const result = await voteReviewAction(reviewId, voteType === 'helpful');
      
      if (result.success) {
        if (userVote === voteType) {
          setUserVote(null);
          toast.info('Vote Anda dibatalkan');
        } else {
          setUserVote(voteType);
          toast.success('Terima kasih atas feedback Anda');
        }
        
        // Trigger parent component untuk refetch data dan memperbarui initialCount
        if (onVote) {
          onVote(reviewId, voteType);
        }
      } else {
        toast.error(result.message || 'Gagal memberikan vote');
      }
    } catch (error: any) {
      toast.error('Gagal memberikan vote', {
        description: error.message || 'Silakan coba lagi',
      });
    } finally {
      setLoading(false);
    }
  }, [reviewId, user, loading, userVote, onVote]);

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleVote('helpful')}
        disabled={loading}
        className={cn(
          "h-8 px-3 text-xs transition-all",
          userVote === 'helpful' 
            ? "bg-green-500/10 text-green-600 dark:text-green-400 hover:bg-green-500/20" 
            : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
        )}
      >
        {loading ? (
          <Loader2 className="w-3 h-3 mr-1 animate-spin" />
        ) : userVote === 'helpful' ? (
          <ThumbsUp className="w-3 h-3 mr-1 fill-current" />
        ) : (
          <ThumbsUp className="w-3 h-3 mr-1" />
        )}
        <span className="font-medium">{initialCount}</span>
        <span className="ml-1 hidden sm:inline">Membantu</span>
      </Button>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleVote('not_helpful')}
        disabled={loading}
        className={cn(
          "h-8 px-3 text-xs transition-all",
          userVote === 'not_helpful' 
            ? "bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20" 
            : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
        )}
      >
        {userVote === 'not_helpful' ? (
          <ThumbsDown className="w-3 h-3 mr-1 fill-current" />
        ) : (
          <ThumbsDown className="w-3 h-3 mr-1" />
        )}
        <span className="hidden sm:inline">Tidak Membantu</span>
      </Button>
    </div>
  );
}

export function ReviewCard({
  id,
  name,
  device,
  rating,
  comment,
  date,
  isVerified,
  isAdmin = false,
  helpfulCount = 0,
  images = [],
  onVote,
  createdAt,
  status,
}: ReviewCardProps) {
  const { user } = useAuth();
  const supabase = useMemo(() => createClient(), []);
  
  const [copied, setCopied] = useState(false);
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [isReporting, setIsReporting] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const shareUrl = useMemo(() => {
    return typeof window !== 'undefined' 
      ? window.location.href 
      : 'https://riznetofficial.com/reviews';
  }, []);

  const shareText = useMemo(() => {
    const truncatedComment = comment.length > 100 
      ? `${comment.substring(0, 100)}...` 
      : comment;
    return `Review dari ${name} (${rating}⭐): "${truncatedComment}"`;
  }, [name, rating, comment]);

  const DeviceIcon = useMemo(() => {
    if (!device) return null;
    return DEVICE_ICONS[device] || Smartphone;
  }, [device]);

  const handleShare = useCallback(async (platform: string) => {
    if (id) {
      try {
        await supabase.from('review_shares').insert({
          review_id: id,
          platform,
          shared_at: new Date().toISOString(),
        });
      } catch (err) {
        console.warn('Share tracking failed:', err);
      }
    }

    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(shareUrl);

    switch (platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodedText}%0A%0A${encodedUrl}`, '_blank', 'noopener,noreferrer');
        toast.success('Membuka WhatsApp...');
        break;
      
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, '_blank', 'noopener,noreferrer');
        toast.success('Membuka Facebook...');
        break;
      
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`, '_blank', 'noopener,noreferrer');
        toast.success('Membuka Twitter...');
        break;
      
      case 'telegram':
        window.open(`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`, '_blank', 'noopener,noreferrer');
        toast.success('Membuka Telegram...');
        break;
      
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, '_blank', 'noopener,noreferrer');
        toast.success('Membuka LinkedIn...');
        break;
      
      case 'copy':
        try {
          await navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
          setCopied(true);
          toast.success('Review disalin ke clipboard!');
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error('Copy failed:', err);
          toast.error('Gagal menyalin review');
        }
        break;
    }
  }, [id, shareText, shareUrl, supabase]);

  const handleImageClick = useCallback((index: number) => {
    setCurrentImageIndex(index);
    setShowImagePreview(true);
  }, []);

  const handleNextImage = useCallback(() => {
    setCurrentImageIndex(prev => prev === images.length - 1 ? 0 : prev + 1);
  }, [images.length]);

  const handlePrevImage = useCallback(() => {
    setCurrentImageIndex(prev => prev === 0 ? images.length - 1 : prev - 1);
  }, [images.length]);

  const handleReport = useCallback(async () => {
    if (!id) return;

    if (!reportReason) {
      toast.error('Alasan diperlukan', {
        description: 'Silakan pilih alasan report',
      });
      return;
    }

    setIsReporting(true);
    try {
      const { error } = await supabase.from('review_reports').insert({
        review_id: id,
        reporter_id: user?.id || null,
        reporter_email: user?.email || null,
        reason: reportReason,
        details: reportDetails || null,
        status: 'pending',
      });

      if (error) throw error;

      toast.success('Review berhasil dilaporkan', {
        description: 'Terima kasih telah membantu kami menjaga kualitas',
      });
      setShowReportDialog(false);
      setReportReason('');
      setReportDetails('');
    } catch (error: any) {
      toast.error('Gagal melaporkan review', {
        description: error.message || 'Silakan coba lagi',
      });
    } finally {
      setIsReporting(false);
    }
  }, [id, reportReason, reportDetails, user, supabase]);

  const isLongComment = comment.length > 200;
  const displayComment = expanded || !isLongComment ? comment : `${comment.substring(0, 200)}...`;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        whileHover={{ y: -2 }}
        className="group relative border border-gray-200 dark:border-gray-700 rounded-2xl p-5 md:p-6 hover:shadow-xl hover:border-indigo-500/30 transition-all duration-300 bg-white dark:bg-gray-900/50 backdrop-blur-sm"
      >
        {status === 'pending' && (
          <div className="absolute -top-3 right-4 z-10">
            <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 gap-1.5 px-3 py-1 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5" />
              Menunggu Persetujuan
            </Badge>
          </div>
        )}

        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-800">
                <Share2 className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => handleShare('whatsapp')}>
                <MessageCircle className="w-4 h-4 mr-2 text-green-500" />
                Share to WhatsApp
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('facebook')}>
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Share to Facebook
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('twitter')}>
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                Share to Twitter
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('telegram')}>
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                Share to Telegram
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleShare('linkedin')}>
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                Share to LinkedIn
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => handleShare('copy')}>
                {copied ? (
                  <Check className="w-4 h-4 mr-2 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 mr-2" />
                )}
                {copied ? 'Copied!' : 'Copy to Clipboard'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-lg">
              {name.charAt(0).toUpperCase()}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-foreground truncate">
                  {name}
                </span>
                
                {isAdmin && <AdminBadge />}
                
                {isVerified && (
                  <Badge className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20 text-xs">
                    <BadgeCheck className="w-3 h-3 mr-0.5" />
                    Verified
                  </Badge>
                )}
              </div>
              
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                {DeviceIcon && device && (
                  <span className="flex items-center gap-1">
                    <DeviceIcon className="w-3 h-3" />
                    {device}
                  </span>
                )}
                
                {device && <span>•</span>}
                
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {date}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-shrink-0">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Star
                  size={18}
                  fill={i < rating ? 'currentColor' : 'none'}
                  className={cn(
                    'transition-colors',
                    i < rating ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'
                  )}
                />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-foreground leading-relaxed whitespace-pre-wrap break-words">
            {displayComment}
          </p>
          
          {isLongComment && !expanded && (
            <button
              onClick={() => setExpanded(true)}
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline mt-2 font-medium"
            >
              Read more
            </button>
          )}
          
          {isLongComment && expanded && (
            <button
              onClick={() => setExpanded(false)}
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline mt-2 font-medium"
            >
              Show less
            </button>
          )}
        </div>

        {images.length > 0 && (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <ImageIcon className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">
                {images.length} photo{images.length > 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
              {images.slice(0, 4).map((image, idx) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group/img"
                  onClick={() => handleImageClick(idx)}
                >
                  <img
                    src={image.image_url}
                    alt={`Review image ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform group-hover/img:scale-110"
                  />
                  
                  <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-colors flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white opacity-0 group-hover/img:opacity-100 transition-opacity" />
                  </div>
                  
                  {idx === 3 && images.length > 4 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-semibold text-lg">
                      +{images.length - 4}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <HelpfulButton 
              reviewId={id} 
              initialCount={helpfulCount}
              onVote={onVote}
            />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 px-3 text-xs hover:bg-gray-100 dark:hover:bg-gray-800">
                  <Share2 className="w-3 h-3 mr-1" />
                  Share
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem onClick={() => handleShare('whatsapp')}>
                  <MessageCircle className="w-4 h-4 mr-2 text-green-500" />
                  WhatsApp
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare('facebook')}>
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare('twitter')}>
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  Twitter
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleShare('copy')}>
                  {copied ? (
                    <Check className="w-4 h-4 mr-2 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 mr-2" />
                  )}
                  {copied ? 'Copied!' : 'Copy Link'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowReportDialog(true)}
            className="h-8 px-3 text-xs text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
          >
            <Flag className="w-3 h-3 mr-1" />
            Report
          </Button>
        </div>
      </motion.div>

      <Dialog open={showImagePreview} onOpenChange={setShowImagePreview}>
        <DialogContent className="max-w-4xl p-0 bg-black/95 border-none">
          <div className="relative">
            {images.length > 0 && (
              <>
                <img
                  src={images[currentImageIndex].image_url}
                  alt={`Preview ${currentImageIndex + 1}`}
                  className="w-full h-auto max-h-[80vh] object-contain"
                />
                
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(images[currentImageIndex].image_url, '_blank')}
                    className="bg-black/50 hover:bg-black/70 text-white h-9 w-9 p-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowImagePreview(false)}
                    className="bg-black/50 hover:bg-black/70 text-white h-9 w-9 p-0"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white h-10 w-10 p-0"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white h-10 w-10 p-0"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </Button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-medium">
                      {currentImageIndex + 1} / {images.length}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <Flag className="w-5 h-5" />
              Report Review
            </DialogTitle>
            <DialogDescription>
              Bantu kami menjaga kualitas dengan melaporkan review yang tidak sesuai.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Alasan Report <span className="text-red-500">*</span>
              </label>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50"
              >
                <option value="">Pilih alasan...</option>
                <option value="spam">Spam atau iklan</option>
                <option value="inappropriate">Konten tidak pantas</option>
                <option value="fake">Review palsu</option>
                <option value="offensive">Kata-kata kasar</option>
                <option value="irrelevant">Tidak relevan</option>
                <option value="other">Lainnya</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Detail Tambahan (Opsional)
              </label>
              <textarea
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Berikan detail lebih lanjut..."
                rows={3}
                maxLength={500}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 resize-none"
              />
              <p className="text-xs text-muted-foreground text-right">
                {reportDetails.length}/500
              </p>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setShowReportDialog(false);
                  setReportReason('');
                  setReportDetails('');
                }}
                disabled={isReporting}
                className="flex-1"
              >
                Batal
              </Button>
              <Button
                onClick={handleReport}
                disabled={!reportReason || isReporting}
                className="flex-1 bg-red-600 hover:bg-red-700"
              >
                {isReporting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Reporting...
                  </>
                ) : (
                  <>
                    <Flag className="w-4 h-4 mr-2" />
                    Report
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}