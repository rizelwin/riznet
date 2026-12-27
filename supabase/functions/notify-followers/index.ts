import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  const { authorSlug, articleTitle, articleUrl } = await req.json();
  
  const supabaseAdmin = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  const { data: followers } = await supabaseAdmin
    .from('author_followers')
    .select('user_id, email_notifications')
    .eq('author_slug', authorSlug)
    .eq('email_notifications', true);

  for (const follower of followers || []) {
    const { data: userData } = await supabaseAdmin
      .from('users')
      .select('email')
      .eq('id', follower.user_id)
      .single();

    if (userData?.email) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
        },
        body: JSON.stringify({
          from: 'Riz.Net <noreply@riznetofficial.com>',
          to: [userData.email],
          subject: `📝 Artikel Baru dari ${authorSlug}`,
          html: `
            <h1>Artikel Baru!</h1>
            <p>${authorSlug} baru saja mempublikasikan artikel:</p>
            <h2>${articleTitle}</h2>
            <a href="${articleUrl}" style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin-top: 16px;">
              Baca Artikel
            </a>
            <p style="margin-top: 32px; font-size: 12px; color: #666;">
              Anda menerima email ini karena mengikuti ${authorSlug} di Riz.Net.
              <a href="${process.env.NEXT_PUBLIC_SITE_URL}/settings/notifications">Kelola notifikasi</a>
            </p>
          `,
        }),
      });
    }
  }

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
});