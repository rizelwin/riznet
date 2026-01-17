// types/service.ts

/**
 * Representasi lengkap data service dari database (row)
 */
export interface Service {
  id: string;
  name: string;
  contact: string;
  user_email: string | null;
  device: string;
  issue: string;
  status: 'received' | 'checking' | 'repair' | 'done';
  notes: string | null;
  created_at: string; // ISO string, e.g. "2025-01-12T10:30:00Z"
  updated_at: string;
}

/**
 * Payload input saat membuat service baru (insert)
 * - Tidak ada `id`, `created_at`, `updated_at`, atau `status` (diatur otomatis oleh DB/server)
 * - Field opsional ditandai dengan `?`
 */
export interface ServiceInsert {
  name: string;
  contact: string;
  user_email?: string | null;
  device: string;
  issue: string;
  notes?: string | null;
}