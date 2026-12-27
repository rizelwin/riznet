// supabase/functions/settings-export-data/index.ts
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import { corsHeaders } from '../_shared/cors.ts'
import { audit } from '../_shared/audit.ts'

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

    // Rate limit: 1 export per 7 days (GDPR allows reasonable limits)
    const { data: recentExports } = await supabase
      .from('data_export_requests')
      .select('id')
      .eq('user_id', user.id)
      .eq('status', 'completed')
      .gte('completed_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())

    if (recentExports && recentExports.length > 0) {
      return new Response(JSON.stringify({ 
        error: 'You can only request one export per 7 days',
        retryAfter: 7 * 24 * 60 * 60
      }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Create export request
    const { data: exportReq, error: reqError } = await supabase
      .from('data_export_requests')
      .insert({ user_id: user.id, status: 'processing' })
      .select()
      .single()

    if (reqError) throw reqError

    // Collect ALL user data (GDPR Art. 20 - Portability)
    const [
      { data: profile },
      { data: consents },
      { data: comments },
      { data: reviews },
      { data: services },
      { data: feedback },
      { data: subscribers }
    ] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('gdpr_consents').select('*').eq('user_id', user.id),
      supabase.from('comments').select('*').eq('user_id', user.id),
      supabase.from('reviews').select('*').eq('user_id', user.id),
      supabase.from('services').select('*').eq('user_id', user.id),
      supabase.from('feedback').select('*').eq('user_id', user.id),
      supabase.from('subscribers').select('*').eq('user_id', user.id)
    ])

    // Build GDPR-compliant export package
    const exportData = {
      export_metadata: {
        user_id: user.id,
        email: user.email,
        exported_at: new Date().toISOString(),
        format_version: '1.0',
        legal_basis: 'GDPR Article 20 - Right to Data Portability',
        data_controller: 'CV Rizelwinhaner Teknologi',
        dpo_contact: 'dpo@riznetofficial.com'
      },
      account: {
        id: user.id,
        email: user.email,
        phone: user.phone,
        created_at: user.created_at,
        last_sign_in_at: user.last_sign_in_at,
        email_confirmed_at: user.email_confirmed_at,
        user_metadata: user.user_metadata
      },
      profile: profile || null,
      consents: consents || [],
      comments: comments || [],
      reviews: reviews || [],
      services: services || [],
      feedback: feedback || [],
      subscriptions: subscribers || []
    }

    // Upload to Supabase Storage (signed URL, 24h expiry)
    const fileName = `exports/${user.id}/${exportReq.id}.json`
    const { error: uploadError } = await supabase.storage
      .from('user-data')
      .upload(fileName, JSON.stringify(exportData, null, 2), {
        contentType: 'application/json',
        upsert: true
      })

    if (uploadError) throw uploadError

    // Create signed URL (24h expiry per GDPR best practice)
    const { data: signedUrl } = await supabase.storage
      .from('user-data')
      .createSignedUrl(fileName, 60 * 60 * 24) // 24 hours

    // Update request
    await supabase
      .from('data_export_requests')
      .update({
        status: 'completed',
        download_url: signedUrl?.signedUrl,
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        file_size_bytes: JSON.stringify(exportData).length,
        completed_at: new Date().toISOString()
      })
      .eq('id', exportReq.id)

    // Audit log
    await audit.log({
      userId: user.id,
      action: 'DATA_EXPORT_COMPLETED',
      ip: req.headers.get('x-forwarded-for') || 'unknown',
      metadata: { export_id: exportReq.id, size_bytes: JSON.stringify(exportData).length }
    })

    return new Response(JSON.stringify({
      success: true,
      download_url: signedUrl?.signedUrl,
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      message: 'Your data export is ready. Download link expires in 24 hours.'
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (error) {
    console.error('Export error:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})