import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const body = await req.json();
    const { page_path, page_title, feedback, comment, user_agent, screen_resolution } = body;

    if (!page_path || !feedback) {
      throw new Error('Missing required fields');
    }

    if (!['helpful', 'not-helpful'].includes(feedback)) {
      throw new Error('Invalid feedback type');
    }

    const timestamp = new Date().toISOString();

    // Get IP hash
    const forwarded = req.headers.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0] : 'unknown';
    let ipHash = 'unknown';
    try {
      let hash = 0;
      for (let i = 0; i < ip.length; i++) {
        const char = ip.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
      }
      ipHash = Math.abs(hash).toString(36);
    } catch (e) {
      ipHash = 'unknown';
    }

    const data = {
      timestamp,
      page_path,
      page_title: page_title || 'Unknown',
      feedback_type: feedback,
      comment: comment || '',
      user_agent: user_agent || '',
      screen_resolution: screen_resolution || '',
      ip_hash: ipHash,
    };

    // Save to database
    const admin = createAdminClient();
    const { error } = await admin.from('page_feedback').insert({
      page_path: data.page_path,
      page_title: data.page_title,
      feedback_type: data.feedback_type,
      comment: data.comment,
      user_agent: data.user_agent,
      screen_resolution: data.screen_resolution,
      ip_hash: data.ip_hash,
      created_at: data.timestamp,
    });

    if (error) throw error;

    // Optional: Save to Google Sheets
    const sheetsId = Deno.env.get('GOOGLE_SHEETS_ID');
    const serviceKey = Deno.env.get('GOOGLE_SERVICE_ACCOUNT_KEY');

    if (sheetsId && serviceKey) {
      try {
        // Import Google Sheets API
        const { google } = await import('https://esm.sh/googleapis@126.0.1');

        const credentials = JSON.parse(serviceKey);
        const auth = new google.auth.GoogleAuth({
          credentials,
          scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });

        const sheets = google.sheets({ version: 'v4', auth });

        await sheets.spreadsheets.values.append({
          spreadsheetId: sheetsId,
          range: 'Sheet1!A:I',
          valueInputOption: 'USER_ENTERED',
          insertDataOption: 'INSERT_ROWS',
          requestBody: {
            values: [[
              data.timestamp,
              data.page_path,
              data.page_title,
              data.feedback_type,
              data.comment,
              data.user_agent,
              data.screen_resolution,
              data.ip_hash,
              new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
            ]],
          },
        });
      } catch (sheetsError) {
        console.error('Google Sheets error:', sheetsError);
        // Continue even if Sheets fails
      }
    }

    return new Response(
      JSON.stringify({ success: true, message: 'Feedback submitted successfully' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || 'Failed to save feedback' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});