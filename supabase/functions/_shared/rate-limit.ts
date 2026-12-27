// supabase/functions/_shared/rate-limit.ts
const RATE_LIMITS = new Map<string, { count: number; resetAt: number }>()

export function checkRateLimit(
  key: string, 
  limit: number = 10, 
  windowMs: number = 60000
): boolean {
  const now = Date.now()
  const record = RATE_LIMITS.get(key)
  
  if (!record || now > record.resetAt) {
    RATE_LIMITS.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  
  if (record.count >= limit) {
    return false
  }
  
  record.count++
  return true
}
