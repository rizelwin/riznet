import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createAdminClient } from '../_shared/supabase.ts';
import { getUser } from '../_shared/auth.ts';
import { corsHeaders, handleCors } from '../_shared/cors.ts';
import { handleError } from '../_shared/errors.ts';
import { logAudit } from '../_shared/audit.ts';

serve(async (req) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  try {
    const user = await getUser(req);
    const admin = createAdminClient();

    const formData = await req.formData();
    const file = formData.get('avatar');

    if (!file || !(file instanceof File)) {
      throw new Error('No file provided');
    }

    if (file.size > 2 * 1024 * 1024) {
      throw new Error('File too large (max 2MB)');
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      throw new Error('Invalid file type');
    }

    const ext = file.name.split('.').pop();
    const fileName = `${user.id}-${Date.now()}.${ext}`;

    // Delete old avatar
    const { data: profile } = await admin
      .from('profiles')
      .select('avatar_url')
      .eq('id', user.id)
      .single();

    if (profile?.avatar_url) {
      const oldPath = profile.avatar_url.split('/avatars/')[1];
      if (oldPath) {
        await admin.storage.from('avatars').remove([oldPath]);
      }
    }

    // Upload new avatar
    const { data, error } = await admin.storage
      .from('avatars')
      .upload(fileName, file, { upsert: true });

    if (error) throw error;

    const { data: urlData } = admin.storage.from('avatars').getPublicUrl(data.path);
    const avatarUrl = urlData.publicUrl;

    await admin
      .from('profiles')
      .update({ avatar_url: avatarUrl, updated_at: new Date().toISOString() })
      .eq('id', user.id);

    await logAudit(user.id, 'upload_avatar', { fileName });

    return new Response(
      JSON.stringify({ avatar_url: avatarUrl }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return handleError(error);
  }
});
