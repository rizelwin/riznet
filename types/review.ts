export interface Review {
  id: string
  service_id: string
  rating: number
  comment: string
  device_type: string
  user_email: string | null
  is_verified: boolean
  created_at: string
}

export interface ReviewInsert {
  service_id: string
  rating: number
  comment: string
  device_type: string
  user_email?: string
}

export interface Review {
  id: string;
  service_id: string;
  rating: number;
  comment: string;
  device_type: string;
  user_email: string | null;
  is_verified: boolean;
  created_at: string;
  helpful_count?: number;
}