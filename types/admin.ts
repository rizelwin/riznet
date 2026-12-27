// types/admin.ts
export interface AdminAction {
  id: string;
  admin_id: string;
  action: string;
  target_type: string;
  target_id: string | null;
  details: Record<string, any>;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export type AdminActionInsert = Omit<AdminAction, 'id' | 'created_at'>;