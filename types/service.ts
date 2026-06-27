// types/service.ts

export interface Service {
  id: string;
  name: string;
  contact: string;
  user_email: string | null;
  device: string;
  issue: string;
  status: 'received' | 'checking' | 'repair' | 'done';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ServiceInsert {
  name: string;
  contact: string;
  user_email?: string | null;
  device: string;
  issue: string;
  notes?: string | null;
}