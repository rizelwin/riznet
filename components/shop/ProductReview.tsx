'use client';

import { Star, ThumbsUp } from 'lucide-react';
import { Card } from '@/components/common/Card';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

interface ProductReviewProps {
  reviews: Review[];
}

export function ProductReview({ reviews }: ProductReviewProps) {
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="text-center">
          <p className="text-4xl font-bold text-white">{avgRating.toFixed(1)}</p>
          <div className="flex gap-1 my-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${star <= avgRating ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-600'}`}
              />
            ))}
          </div>
          <p className="text-xs text-zinc-500">{reviews.length} reviews</p>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} variant="glass" className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-semibold text-white">{review.author}</p>
                <div className="flex gap-1 my-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-3 h-3 ${star <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-600'}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-zinc-500">{review.date}</p>
              </div>
              <button className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white">
                <ThumbsUp className="w-3 h-3" /> {review.helpful}
              </button>
            </div>
            <p className="text-sm text-zinc-300">{review.comment}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}