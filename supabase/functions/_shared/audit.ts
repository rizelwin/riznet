// supabase/functions/_shared/audit.ts
import { createAdminClient } from './supabase.ts' 

export async function logAudit(
  userId: string | null,
  action: string,
  payload: any,
  ipHash?: string
) {
  try {
    const admin = createAdminClient()
    await admin.from('audit_logs').insert({
      user_id: userId,
      action,
      payload: { ...payload, ip_hash: ipHash },
      created_at: new Date().toISOString(),
    })
  } catch (err) {
    console.error('[Audit] Error:', err)
  }
}