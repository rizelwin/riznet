// supabase/functions/_shared/auth.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

export async function getUser(req: Request) {
  const authHeader = req.headers.get('Authorization')
  if (!authHeader) return null
  
  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { 
        global: { 
          headers: { Authorization: authHeader },
          fetch: (url, options) => {
            return fetch(url, { 
              ...options, 
              signal: AbortSignal.timeout(10000) 
            })
          }
        } 
      }
    )
    
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error || !user) return null
    return user
  } catch (err) {
    console.error('[Auth] getUser error:', err)
    return null
  }
}

export async function checkAdmin(user: any): Promise<boolean> {
  if (!user) return false
  
  const adminEmails = ['rizelwinhaner@gmail.com']
  if (adminEmails.includes(user.email?.toLowerCase() || '')) {
    return true
  }
  
  return false
}

export function getIpHash(req: Request): string {
  const headers = req.headers
  const forwarded = headers.get('x-forwarded-for')
  const realIp = headers.get('x-real-ip')
  const cfIp = headers.get('cf-connecting-ip')
  
  const ip = forwarded?.split(',')[0]?.trim() || realIp || cfIp || 'unknown'

  let hash = 0
  const str = ip + '-' + Deno.env.get('IP_HASH_SALT')
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  
  return 'ip-' + Math.abs(hash).toString(16).padStart(16, '0')
}