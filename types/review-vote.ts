export interface ReviewVote {
  id: string;
  review_id: string;
  user_id?: string;
  ip_hash?: string;
  value: boolean;
  page_path?: string;
  created_at?: string;
  voted_at?: string;
}