// supabase/functions/settings-delete-account/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders } from '../_shared/cors.ts'
import { audit } from '../_shared/audit.ts'
import { randomBytes } from 'https://deno.std/crypto/mod.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabase.auth.getUser(token)
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const { action, reason, confirmation_token } = await req.json()

    // ============================================
    // STEP 1: Request deletion (with 30-day grace period)
    // ============================================
    if (action === 'request') {
      // Check for active deletion request
      const { data: existing } = await supabase
        .from('account_deletion_requests')
        .select('*')
        .eq('user_id', user.id)
        .in('status', ['pending', 'confirmed'])
        .maybeSingle()

      if (existing) {
        return new Response(JSON.stringify({
          error: 'You already have a pending deletion request',
          scheduled_deletion_at: existing.scheduled_deletion_at,
          confirmation_token: existing.confirmation_token
        }), {
          status: 409,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      // Generate confirmation token (sent via email)
      const confirmToken = Array.from(randomBytes(32))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('')

      const { data: deletionReq, error: insertError } = await supabase
        .from('account_deletion_requests')
        .insert({
          user_id: user.id,
          reason: reason || null,
          status: 'pending',
          confirmation_token: confirmToken,
          grace_period_days: 30
        })
        .select()
        .single()

      if (insertError) throw insertError

      // Send confirmation email (Supabase Edge Function can call Resend/SendGrid)
      // For now, return token (in production, send via email)
      await supabase.functions.invoke('notifications', {
        body: {
          type: 'deletion_confirmation',
          userId: user.id,
          email: user.email,
          token: confirmToken,
          graceDays: 30
        }
      })

      await audit.log({
        userId: user.id,
        action: 'DELETION_REQUESTED',
        ip: req.headers.get('x-forwarded-for') || 'unknown',
        metadata: { reason, request_id: deletionReq.id }
      })

      return new Response(JSON.stringify({
        success: true,
        message: 'Deletion request created. Please check your email to confirm.',
        grace_period_days: 30,
        scheduled_deletion_at: deletionReq.scheduled_deletion_at
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // ============================================
    // STEP 2: Confirm deletion (via email token)
    // ============================================
    if (action === 'confirm') {
      if (!confirmation_token) {
        return new Response(JSON.stringify({ error: 'Confirmation token required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      const { data: deletionReq, error: fetchError } = await supabase
        .from('account_deletion_requests')
        .select('*')
        .eq('user_id', user.id)
        .eq('confirmation_token', confirmation_token)
        .eq('status', 'pending')
        .maybeSingle()

      if (fetchError || !deletionReq) {
        return new Response(JSON.stringify({ error: 'Invalid or expired token' }), {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      // Mark as confirmed (will be deleted by cron job after grace period)
      await supabase
        .from('account_deletion_requests')
        .update({
          status: 'confirmed',
          confirmed_at: new Date().toISOString()
        })
        .eq('id', deletionReq.id)

      await audit.log({
        userId: user.id,
        action: 'DELETION_CONFIRMED',
        ip: req.headers.get('x-forwarded-for') || 'unknown',
        metadata: { request_id: deletionReq.id }
      })

      return new Response(JSON.stringify({
        success: true,
        message: `Account scheduled for deletion in 30 days. You can cancel anytime in Settings.`,
        scheduled_deletion_at: deletionReq.scheduled_deletion_at
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // ============================================
    // STEP 3: Cancel deletion (within grace period)
    // ============================================
    if (action === 'cancel') {
      const { data: deletionReq, error: fetchError } = await supabase
        .from('account_deletion_requests')
        .select('*')
        .eq('user_id', user.id)
        .in('status', ['pending', 'confirmed'])
        .maybeSingle()

      if (fetchError || !deletionReq) {
        return new Response(JSON.stringify({ error: 'No active deletion request' }), {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      await supabase
        .from('account_deletion_requests')
        .update({
          status: 'cancelled',
          cancelled_at: new Date().toISOString()
        })
        .eq('id', deletionReq.id)

      await audit.log({
        userId: user.id,
        action: 'DELETION_CANCELLED',
        ip: req.headers.get('x-forwarded-for') || 'unknown',
        metadata: { request_id: deletionReq.id }
      })

      return new Response(JSON.stringify({
        success: true,
        message: 'Account deletion cancelled. Your account is safe.'
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (error) {
    console.error('Deletion error:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})