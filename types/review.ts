export interface Review {
  id: string;
  service_id?: string;
  rating: number;
  comment: string;
  review_text?: string;
  device_type?: string;
  user_email: string | null;
  user_name?: string;
  user_id?: string;
  is_verified: boolean;
  created_at: string;
  helpful_count?: number;
  page_path?: string;
}

export interface ReviewInsert {
  service_id?: string;
  rating: number;
  comment: string;
  review_text?: string;
  device_type?: string;
  user_email?: string;
  user_name?: string;
  user_id?: string;
  page_path?: string;
}

export interface ReviewVote {
  id: string;
  review_id: string;
  user_id?: string;
  ip_hash?: string;
  value: boolean;
  page_path?: string;
  created_at: string;
}

export interface ReviewStats {
  totalReviews: number;
  totalHelpfulVotes: number;
  averageRating: number;
  verifiedReviews: number;
}