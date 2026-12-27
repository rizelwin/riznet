import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const BUCKET_NAME = 'user-data';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Unauthorized');
    }

    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    );

    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'upload': {
        const contentType = req.headers.get('content-type') || '';
        
        if (!contentType.includes('multipart/form-data')) {
          throw new Error('Invalid content type');
        }

        const formData = await req.formData();
        const file = formData.get('avatar') as File | null;

        if (!file) {
          throw new Error('No file provided');
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
          throw new Error('Invalid file type. Only JPG, PNG, WebP, and GIF are allowed');
        }

        if (file.size > MAX_FILE_SIZE) {
          throw new Error('File size must be less than 2MB');
        }

        const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        const safeExt = ALLOWED_TYPES.includes(file.type) 
          ? file.type.split('/')[1].replace('jpeg', 'jpg')
          : ext;
        
        const fileName = `avatars/${user.id}/${Date.now()}_${crypto.randomUUID()}.${safeExt}`;

        const { data: existingFiles } = await supabase.storage
          .from(BUCKET_NAME)
          .list(`avatars/${user.id}`);

        if (existingFiles && existingFiles.length > 0) {
          const filesToDelete = existingFiles.map(f => `avatars/${user.id}/${f.name}`);
          await supabase.storage.from(BUCKET_NAME).remove(filesToDelete);
        }

        const { error: uploadError } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(fileName, file, {
            contentType: file.type,
            upsert: false,
            cacheControl: '31536000',
          });

        if (uploadError) {
          throw new Error('Failed to upload file: ' + uploadError.message);
        }

        const { data: urlData } = supabase.storage
          .from(BUCKET_NAME)
          .getPublicUrl(fileName);

        const publicUrl = urlData.publicUrl;

        const { error: updateError } = await supabase
          .from('profiles')
          .update({ 
            avatar_url: publicUrl,
            updated_at: new Date().toISOString()
          })
          .eq('id', user.id);

        if (updateError) {
          throw new Error('Failed to update profile: ' + updateError.message);
        }

        return new Response(
          JSON.stringify({ 
            success: true,
            avatar_url: publicUrl,
            file_name: fileName,
            message: 'Avatar uploaded successfully'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'delete': {
        const { data: profile } = await supabase
          .from('profiles')
          .select('avatar_url, provider_avatar_url')
          .eq('id', user.id)
          .single();

        if (profile?.avatar_url && profile.avatar_url.includes('/user-data/')) {
          const urlParts = profile.avatar_url.split('/');
          const filePath = urlParts.slice(-3).join('/');
          
          await supabase.storage.from(BUCKET_NAME).remove([filePath]);
        }

        const resetUrl = profile?.provider_avatar_url || null;

        const { error: updateError } = await supabase
          .from('profiles')
          .update({ 
            avatar_url: resetUrl,
            updated_at: new Date().toISOString()
          })
          .eq('id', user.id);

        if (updateError) {
          throw new Error('Failed to delete avatar: ' + updateError.message);
        }

        return new Response(
          JSON.stringify({ 
            success: true,
            avatar_url: resetUrl,
            message: 'Avatar deleted successfully'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'sync-provider': {
        const { data: identities } = await supabase.auth.getUserIdentities();
        
        if (!identities || !identities.identities || identities.identities.length === 0) {
          throw new Error('No identities found');
        }

        let providerAvatarUrl: string | null = null;
        let provider: string | null = null;

        for (const identity of identities.identities) {
          const identityData = identity.identity_data as any;
          
          if (identity.provider === 'google' && identityData?.picture) {
            providerAvatarUrl = identityData.picture;
            provider = 'google';
            break;
          }
          
          if (identity.provider === 'facebook' && identityData?.picture) {
            providerAvatarUrl = identityData.picture;
            provider = 'facebook';
            break;
          }
          
          if (identity.provider === 'github' && identityData?.avatar_url) {
            providerAvatarUrl = identityData.avatar_url;
            provider = 'github';
            break;
          }
        }

        if (!providerAvatarUrl) {
          throw new Error('No provider avatar found');
        }

        const { data: currentProfile } = await supabase
          .from('profiles')
          .select('avatar_url')
          .eq('id', user.id)
          .single();

        const shouldUpdate = !currentProfile?.avatar_url || 
          currentProfile.avatar_url.includes('/user-data/') === false;

        if (shouldUpdate) {
          const { error: updateError } = await supabase
            .from('profiles')
            .update({ 
              avatar_url: providerAvatarUrl,
              provider_avatar_url: providerAvatarUrl,
              auth_provider: provider,
              updated_at: new Date().toISOString()
            })
            .eq('id', user.id);

          if (updateError) {
            throw new Error('Failed to sync avatar: ' + updateError.message);
          }
        }

        return new Response(
          JSON.stringify({ 
            success: true,
            avatar_url: providerAvatarUrl,
            provider,
            message: 'Avatar synced from provider'
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'get': {
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('id, avatar_url, provider_avatar_url, auth_provider')
          .eq('id', user.id)
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: profile }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    );
  }
});