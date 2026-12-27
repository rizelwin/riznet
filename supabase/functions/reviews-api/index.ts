import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
};

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_IMAGES_PER_REVIEW = 5;
const BUCKET_NAME = 'user-data';

const TOXIC_KEYWORDS = [
  'bajingan', 'bangsat', 'anjing', 'kontol', 'memek', 'tolol', 'goblok',
  'idiot', 'stupid', 'fuck', 'shit', 'damn', 'bitch', 'asshole',
];

function isToxicContent(content: string): boolean {
  const lowerContent = content.toLowerCase();
  return TOXIC_KEYWORDS.some((keyword) => lowerContent.includes(keyword));
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { 
      headers: corsHeaders,
      status: 200 
    });
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  );

  try {
    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'list-public': {
        const limit = parseInt(searchParams.get('limit') || '50');
        const offset = parseInt(searchParams.get('offset') || '0');
        const rating = searchParams.get('rating');
        const sort = searchParams.get('sort') || 'newest';

        let query = supabase
          .from('reviews')
          .select(`*, images:review_images(id, image_url, display_order)`)
          .eq('is_approved', true)
          .order('created_at', { ascending: sort === 'oldest' })
          .range(offset, offset + limit - 1);

        if (rating) {
          query = query.eq('rating', parseInt(rating));
        }

        if (sort === 'helpful') {
          query = query.order('helpful_count', { ascending: false });
        } else if (sort === 'rating') {
          query = query.order('rating', { ascending: false });
        }

        const { data, error, count } = await query;
        if (error) throw error;

        return new Response(
          JSON.stringify({ data: data || [], count: count || 0, limit, offset }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'list-admin': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const status = searchParams.get('status') || 'all';
        const limit = parseInt(searchParams.get('limit') || '50');
        const offset = parseInt(searchParams.get('offset') || '0');

        let query = supabase
          .from('reviews')
          .select(`*, images:review_images(id, image_url, display_order)`)
          .order('created_at', { ascending: false })
          .range(offset, offset + limit - 1);

        if (status !== 'all') {
          query = query.eq('status', status);
        }

        const { data, error, count } = await query;
        if (error) throw error;

        return new Response(
          JSON.stringify({ data: data || [], count: count || 0, limit, offset }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'create': {
        const contentType = req.headers.get('content-type') || '';
        let userName = '';
        let userEmail = '';
        let rating = 0;
        let comment = '';
        let deviceType = '';
        let pagePath = '';
        let ipAddress = '';
        let userAgent = '';
        let images: string[] = [];

        if (contentType.includes('multipart/form-data')) {
          const formData = await req.formData();
          userName = formData.get('user_name') as string || '';
          userEmail = formData.get('user_email') as string || '';
          rating = parseInt(formData.get('rating') as string || '5');
          comment = formData.get('comment') as string || '';
          deviceType = formData.get('device_type') as string || '';
          pagePath = formData.get('page_path') as string || '';
          ipAddress = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '';
          userAgent = req.headers.get('user-agent') || '';

          const imageFiles = formData.getAll('images') as File[];
          
          if (imageFiles.length > MAX_IMAGES_PER_REVIEW) {
            throw new Error(`Maximum ${MAX_IMAGES_PER_REVIEW} images allowed`);
          }

          for (const file of imageFiles) {
            if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
              throw new Error('Invalid image type. Only JPG, PNG, WebP, and GIF are allowed');
            }
            if (file.size > MAX_IMAGE_SIZE) {
              throw new Error('Image size must be less than 5MB');
            }

            const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
            const fileName = `reviews/images/${Date.now()}_${crypto.randomUUID()}.${ext}`;

            const { error: uploadError } = await supabase.storage
              .from(BUCKET_NAME)
              .upload(fileName, file, { contentType: file.type, upsert: false, cacheControl: '31536000' });

            if (uploadError) throw new Error('Failed to upload image: ' + uploadError.message);

            const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(fileName);
            images.push(urlData.publicUrl);
          }
        } else {
          const body = await req.json();
          userName = body.user_name || '';
          userEmail = body.user_email || '';
          rating = body.rating || 5;
          comment = body.comment || '';
          deviceType = body.device_type || '';
          pagePath = body.page_path || '';
          ipAddress = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '';
          userAgent = req.headers.get('user-agent') || '';
        }

        if (!userName || userName.trim().length < 2) throw new Error('User name is required (minimum 2 characters)');
        if (!comment || comment.trim().length < 20) throw new Error('Comment is required (minimum 20 characters)');
        if (rating < 1 || rating > 5) throw new Error('Rating must be between 1 and 5');

        const containsToxic = isToxicContent(comment);
        const initialStatus = containsToxic ? 'pending' : 'approved';
        const initialIsApproved = !containsToxic;

        const { data: review, error } = await supabase
          .from('reviews')
          .insert({
            user_name: userName.trim(),
            user_email: userEmail.trim() || null,
            rating,
            comment: comment.trim(),
            device_type: deviceType,
            page_path: pagePath,
            status: initialStatus,
            is_approved: initialIsApproved,
            ip_address: ipAddress,
            user_agent: userAgent,
          })
          .select()
          .single();

        if (error) throw error;

        if (images.length > 0) {
          const imageRecords = images.map((url, index) => ({
            review_id: review.id,
            image_url: url,
            image_path: url.split('/').slice(-2).join('/'),
            file_name: url.split('/').pop(),
            display_order: index,
          }));

          const { error: imageError } = await supabase.from('review_images').insert(imageRecords);
          if (imageError) console.error('Failed to insert image records:', imageError);
        }

        return new Response(
          JSON.stringify({ 
            success: true, 
            data: review, 
            message: containsToxic ? 'Review submitted. Awaiting approval due to content moderation.' : 'Review submitted successfully.' 
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'approve': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const body = await req.json();
        const { id } = body;
        if (!id) throw new Error('Review ID is required');

        const { data: review, error } = await supabase
          .from('reviews')
          .update({
            status: 'approved',
            is_approved: true,
            reviewed_by: user.id,
            reviewed_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true, data: review, message: 'Review approved successfully' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'reject': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const body = await req.json();
        const { id, reason } = body;
        if (!id) throw new Error('Review ID is required');

        const { data: review, error } = await supabase
          .from('reviews')
          .update({
            status: 'rejected',
            is_approved: false,
            rejection_reason: reason || null,
            reviewed_by: user.id,
            reviewed_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true, data: review, message: 'Review rejected' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'delete': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const body = await req.json();
        const { id } = body;
        if (!id) throw new Error('Review ID is required');

        const { data: images } = await supabase
          .from('review_images')
          .select('image_path')
          .eq('review_id', id);

        if (images && images.length > 0) {
          const pathsToDelete = images.map(img => img.image_path);
          await supabase.storage.from(BUCKET_NAME).remove(pathsToDelete);
        }

        const { error } = await supabase
          .from('reviews')
          .delete()
          .eq('id', id);

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true, message: 'Review deleted successfully' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'vote': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const body = await req.json();
        const { review_id, vote_type } = body;

        if (!review_id) throw new Error('Review ID is required');
        if (vote_type !== 'helpful' && vote_type !== 'not_helpful') {
          throw new Error('Invalid vote type');
        }

        const { data: existingVote } = await supabase
          .from('review_votes')
          .select('id, vote_type')
          .eq('review_id', review_id)
          .eq('user_id', user.id)
          .maybeSingle();

        if (existingVote) {
          if (existingVote.vote_type === vote_type) {
            const { error } = await supabase.from('review_votes').delete().eq('id', existingVote.id);
            if (error) throw error;
          } else {
            const { error } = await supabase.from('review_votes').update({ vote_type }).eq('id', existingVote.id);
            if (error) throw error;
          }
        } else {
          const { error } = await supabase.from('review_votes').insert({
            review_id,
            user_id: user.id,
            vote_type,
          });
          if (error) throw error;
        }

        const { data: votes } = await supabase.from('review_votes').select('vote_type').eq('review_id', review_id);
        const helpful_count = votes?.filter(v => v.vote_type === 'helpful').length || 0;
        const not_helpful_count = votes?.filter(v => v.vote_type === 'not_helpful').length || 0;

        await supabase.from('reviews').update({ helpful_count, not_helpful_count }).eq('id', review_id);

        return new Response(
          JSON.stringify({ success: true, helpful_count, not_helpful_count, message: 'Vote updated successfully' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'stats': {
        const authHeader = req.headers.get('Authorization');
        if (!authHeader) throw new Error('Unauthorized');

        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const { data: allReviews } = await supabase
          .from('reviews')
          .select('id, rating, status, is_approved, helpful_count, not_helpful_count');

        const stats = {
          total: allReviews?.length || 0,
          pending: allReviews?.filter(r => r.status === 'pending').length || 0,
          approved: allReviews?.filter(r => r.status === 'approved' || r.is_approved).length || 0,
          rejected: allReviews?.filter(r => r.status === 'rejected').length || 0,
          avgRating: allReviews && allReviews.length > 0
            ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1)
            : '0.0',
          totalHelpful: allReviews?.reduce((sum, r) => sum + (r.helpful_count || 0), 0) || 0,
        };

        return new Response(
          JSON.stringify(stats),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      default:
        throw new Error('Invalid action');
    }
  } catch (error: any) {
    console.error('Reviews API Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }, 
        status: error.message === 'Unauthorized' ? 401 : 400 
      }
    );
  }
});