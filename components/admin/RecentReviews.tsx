// components/admin/RecentReviews.tsx
'use client';

import { useMemo } from 'react';
import styles from '@/app/admin/admin.module.css';

interface ReviewItem {
  id: string;
  service: string;
  rating: number;
  comment: string;
}

// Mock data – replace with real Supabase/fetch data in production
const MOCK_REVIEWS: ReviewItem[] = [
  {
    id: 'rev_01',
    service: 'Laptop repair service',
    rating: 5,
    comment: 'Fast and reliable service. Highly recommended!',
  },
  {
    id: 'rev_02',
    service: 'Smartphone screen replacement',
    rating: 5,
    comment: 'Fixed my cracked screen in under an hour. Great job!',
  },
];

export function RecentReviews() {
  const reviewItems = useMemo(() => {
    return MOCK_REVIEWS.map((review) => (
      <div
        key={review.id}
        className="border-b border-gray-700/50 pb-4 last:border-0 last:pb-0"
      >
        <div className="flex justify-between items-start">
          <div>
            <p className="font-medium text-white">{review.service}</p>
            <p className="mt-0.5 text-sm text-yellow-400">
              {'★'.repeat(review.rating)}
            </p>
          </div>
          <button
            className="rounded-md border border-gray-600 bg-gray-800/50 px-3 py-1.5 text-xs font-medium text-gray-200 transition-colors hover:bg-gray-700/50 hover:text-white"
            onClick={(e) => {
              e.stopPropagation();
              // TODO: Connect to approveReview API later
              console.log('Approve review:', review.id);
            }}
          >
            Approve
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-400">{review.comment}</p>
      </div>
    ));
  }, []);

  return (
    <div className={`${styles.glassCard} ${styles.fadeIn}`}>
      <div className="p-5 pb-3">
        <h3 className="text-lg font-semibold text-white">Recent Reviews</h3>
      </div>
      <div className="px-5 pb-5">
        <div className="space-y-4">{reviewItems}</div>
      </div>
    </div>
  );
}