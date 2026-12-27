import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const { searchParams } = new URL(req.url);
    const action = searchParams.get('action');

    switch (action) {
      case 'jobs': {
        const department = searchParams.get('department');
        const search = searchParams.get('search');
        const featured = searchParams.get('featured');

        let query = supabase
          .from('careers_jobs')
          .select('*')
          .eq('is_active', true)
          .order('is_featured', { ascending: false })
          .order('posted_at', { ascending: false });

        if (department && department !== 'all') {
          query = query.eq('department', department);
        }

        if (search) {
          query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
        }

        if (featured === 'true') {
          query = query.eq('is_featured', true);
        }

        const { data, error } = await query;
        if (error) throw error;

        return new Response(
          JSON.stringify({ data: data || [] }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'job-detail': {
        const slug = searchParams.get('slug');
        if (!slug) throw new Error('Slug is required');

        const { data: job, error } = await supabase
          .from('careers_jobs')
          .select('*')
          .eq('slug', slug)
          .eq('is_active', true)
          .single();

        if (error || !job) throw new Error('Job not found');

        await supabase
          .from('careers_jobs')
          .update({ views_count: job.views_count + 1 })
          .eq('id', job.id);

        return new Response(
          JSON.stringify({ data: job }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'apply': {
        const contentType = req.headers.get('content-type') || '';
        let job_id: string | null = null;
        let applied_position = '';
        let full_name = '';
        let email = '';
        let phone = '';
        let location = '';
        let linkedin_url = '';
        let portfolio_url = '';
        let website_url = '';
        let github_url = '';
        let cover_letter = '';
        let expected_salary = '';
        let notice_period = '';
        let current_company = '';
        let current_position = '';
        let years_of_experience: number | null = null;
        let education = '';
        let resume_url = '';
        let resume_filename = '';
        let resume_size = 0;

        if (contentType.includes('multipart/form-data')) {
          const formData = await req.formData();
          job_id = formData.get('job_id') as string || null;
          applied_position = formData.get('applied_position') as string || '';
          full_name = formData.get('full_name') as string || '';
          email = formData.get('email') as string || '';
          phone = formData.get('phone') as string || '';
          location = formData.get('location') as string || '';
          linkedin_url = formData.get('linkedin_url') as string || '';
          portfolio_url = formData.get('portfolio_url') as string || '';
          website_url = formData.get('website_url') as string || '';
          github_url = formData.get('github_url') as string || '';
          cover_letter = formData.get('cover_letter') as string || '';
          expected_salary = formData.get('expected_salary') as string || '';
          notice_period = formData.get('notice_period') as string || '';
          current_company = formData.get('current_company') as string || '';
          current_position = formData.get('current_position') as string || '';
          const yoe = formData.get('years_of_experience');
          years_of_experience = yoe ? parseInt(yoe as string) : null;
          education = formData.get('education') as string || '';

          const resumeFile = formData.get('resume') as File | null;
          if (!resumeFile) throw new Error('Resume file is required');

          const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
          if (!allowedTypes.includes(resumeFile.type)) {
            throw new Error('Only PDF, DOC, and DOCX files are allowed');
          }

          if (resumeFile.size > 10 * 1024 * 1024) {
            throw new Error('File size must be less than 10MB');
          }

          const ext = resumeFile.name.split('.').pop() || 'pdf';
          const safeName = full_name.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 30);
          const fileName = `careers/resumes/${Date.now()}_${safeName}.${ext}`;

          const { error: uploadError } = await supabase.storage
            .from('user-data')
            .upload(fileName, resumeFile, {
              contentType: resumeFile.type,
              upsert: false,
              cacheControl: '3600',
            });

          if (uploadError) throw new Error('Failed to upload resume: ' + uploadError.message);

          const { data: urlData } = supabase.storage
            .from('user-data')
            .getPublicUrl(fileName);

          resume_url = urlData.publicUrl;
          resume_filename = resumeFile.name;
          resume_size = resumeFile.size;
        } else {
          const body = await req.json();
          job_id = body.job_id || null;
          applied_position = body.applied_position || '';
          full_name = body.full_name || '';
          email = body.email || '';
          phone = body.phone || '';
          location = body.location || '';
          linkedin_url = body.linkedin_url || '';
          portfolio_url = body.portfolio_url || '';
          website_url = body.website_url || '';
          github_url = body.github_url || '';
          cover_letter = body.cover_letter || '';
          expected_salary = body.expected_salary || '';
          notice_period = body.notice_period || '';
          current_company = body.current_company || '';
          current_position = body.current_position || '';
          years_of_experience = body.years_of_experience || null;
          education = body.education || '';
          resume_url = body.resume_url || '';
          resume_filename = body.resume_filename || '';
          resume_size = body.resume_size || 0;
        }

        if (!full_name || !email || !phone || !resume_url) {
          throw new Error('Full name, email, phone, and resume are required');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          throw new Error('Invalid email format');
        }

        const ip_address = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '';
        const user_agent = req.headers.get('user-agent') || '';

        const { data: application, error } = await supabase
          .from('job_applications')
          .insert({
            job_id: job_id || null,
            applied_position: applied_position || null,
            full_name,
            email,
            phone,
            location: location || null,
            linkedin_url: linkedin_url || null,
            portfolio_url: portfolio_url || null,
            website_url: website_url || null,
            github_url: github_url || null,
            cover_letter: cover_letter || null,
            expected_salary: expected_salary || null,
            notice_period: notice_period || null,
            current_company: current_company || null,
            current_position: current_position || null,
            years_of_experience,
            education: education || null,
            resume_url,
            resume_filename,
            resume_size,
            ip_address,
            user_agent,
            status: 'pending',
          })
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({
            data: application,
            message: 'Application submitted successfully',
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'stats': {
        const { data: activeJobs } = await supabase
          .from('careers_jobs')
          .select('id', { count: 'exact', head: true })
          .eq('is_active', true);

        const { data: totalApplications } = await supabase
          .from('job_applications')
          .select('id', { count: 'exact', head: true });

        const { data: departments } = await supabase
          .from('careers_jobs')
          .select('department')
          .eq('is_active', true);

        const departmentCounts: Record<string, number> = {};
        (departments || []).forEach((d: any) => {
          departmentCounts[d.department] = (departmentCounts[d.department] || 0) + 1;
        });

        return new Response(
          JSON.stringify({
            active_jobs: activeJobs?.length || 0,
            total_applications: totalApplications?.length || 0,
            departments: departmentCounts,
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'create-job': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const contentType = req.headers.get('content-type') || '';
        let title = '';
        let department = '';
        let location = '';
        let type = 'Full-time';
        let salary_min: number | null = null;
        let salary_max: number | null = null;
        let salary_display = '';
        let description = '';
        let requirements: string[] = [];
        let responsibilities: string[] = [];
        let tags: string[] = [];
        let experience_level = 'mid';
        let is_remote = true;
        let is_featured = false;
        let image_url = '';

        if (contentType.includes('multipart/form-data')) {
          const formData = await req.formData();
          title = formData.get('title') as string || '';
          department = formData.get('department') as string || '';
          location = formData.get('location') as string || '';
          type = formData.get('type') as string || 'Full-time';
          const smin = formData.get('salary_min');
          salary_min = smin ? parseInt(smin as string) : null;
          const smax = formData.get('salary_max');
          salary_max = smax ? parseInt(smax as string) : null;
          salary_display = formData.get('salary_display') as string || '';
          description = formData.get('description') as string || '';
          const reqStr = formData.get('requirements') as string || '';
          requirements = reqStr.split('\n').filter(Boolean);
          const respStr = formData.get('responsibilities') as string || '';
          responsibilities = respStr.split('\n').filter(Boolean);
          const tagsStr = formData.get('tags') as string || '';
          tags = tagsStr.split(',').map(t => t.trim()).filter(Boolean);
          experience_level = formData.get('experience_level') as string || 'mid';
          is_remote = formData.get('is_remote') === 'true';
          is_featured = formData.get('is_featured') === 'true';

          const imageFile = formData.get('image') as File | null;
          if (imageFile && imageFile.size > 0) {
            const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!allowedImageTypes.includes(imageFile.type)) {
              throw new Error('Only JPG, PNG, and WebP images are allowed');
            }

            if (imageFile.size > 5 * 1024 * 1024) {
              throw new Error('Image size must be less than 5MB');
            }

            const ext = imageFile.name.split('.').pop() || 'jpg';
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            const fileName = `careers/images/${Date.now()}_${slug}.${ext}`;

            const { error: uploadError } = await supabase.storage
              .from('user-data')
              .upload(fileName, imageFile, {
                contentType: imageFile.type,
                upsert: false,
                cacheControl: '31536000',
              });

            if (uploadError) throw new Error('Failed to upload image: ' + uploadError.message);

            const { data: urlData } = supabase.storage
              .from('user-data')
              .getPublicUrl(fileName);

            image_url = urlData.publicUrl;
          }
        } else {
          const body = await req.json();
          title = body.title || '';
          department = body.department || '';
          location = body.location || '';
          type = body.type || 'Full-time';
          salary_min = body.salary_min || null;
          salary_max = body.salary_max || null;
          salary_display = body.salary_display || '';
          description = body.description || '';
          requirements = body.requirements || [];
          responsibilities = body.responsibilities || [];
          tags = body.tags || [];
          experience_level = body.experience_level || 'mid';
          is_remote = body.is_remote !== false;
          is_featured = body.is_featured || false;
          image_url = body.image_url || '';
        }

        if (!title || !department || !description) {
          throw new Error('Title, department, and description are required');
        }

        const slug = title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');

        const { data: existing } = await supabase
          .from('careers_jobs')
          .select('id')
          .eq('slug', slug)
          .maybeSingle();

        if (existing) {
          throw new Error('Job with this title already exists');
        }

        const { data: job, error } = await supabase
          .from('careers_jobs')
          .insert({
            title,
            slug,
            department,
            location: location || 'Remote',
            type,
            salary_min,
            salary_max,
            salary_display,
            description,
            requirements,
            responsibilities,
            tags,
            experience_level,
            is_remote,
            is_active: true,
            is_featured,
            image_url: image_url || null,
          })
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: job }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 201 }
        );
      }

      case 'update-job': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const contentType = req.headers.get('content-type') || '';
        let id = '';
        let updateData: any = {};

        if (contentType.includes('multipart/form-data')) {
          const formData = await req.formData();
          id = formData.get('id') as string || '';
          
          if (formData.get('title')) updateData.title = formData.get('title');
          if (formData.get('department')) updateData.department = formData.get('department');
          if (formData.get('location')) updateData.location = formData.get('location');
          if (formData.get('type')) updateData.type = formData.get('type');
          if (formData.get('salary_min')) updateData.salary_min = parseInt(formData.get('salary_min') as string);
          if (formData.get('salary_max')) updateData.salary_max = parseInt(formData.get('salary_max') as string);
          if (formData.get('salary_display')) updateData.salary_display = formData.get('salary_display');
          if (formData.get('description')) updateData.description = formData.get('description');
          if (formData.get('requirements')) {
            updateData.requirements = (formData.get('requirements') as string).split('\n').filter(Boolean);
          }
          if (formData.get('responsibilities')) {
            updateData.responsibilities = (formData.get('responsibilities') as string).split('\n').filter(Boolean);
          }
          if (formData.get('tags')) {
            updateData.tags = (formData.get('tags') as string).split(',').map(t => t.trim()).filter(Boolean);
          }
          if (formData.get('experience_level')) updateData.experience_level = formData.get('experience_level');
          if (formData.get('is_remote')) updateData.is_remote = formData.get('is_remote') === 'true';
          if (formData.get('is_featured')) updateData.is_featured = formData.get('is_featured') === 'true';

          const imageFile = formData.get('image') as File | null;
          if (imageFile && imageFile.size > 0) {
            const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
            if (!allowedImageTypes.includes(imageFile.type)) {
              throw new Error('Only JPG, PNG, and WebP images are allowed');
            }

            if (imageFile.size > 5 * 1024 * 1024) {
              throw new Error('Image size must be less than 5MB');
            }

            const ext = imageFile.name.split('.').pop() || 'jpg';
            const title = (formData.get('title') as string) || '';
            const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            const fileName = `careers/images/${Date.now()}_${slug}.${ext}`;

            const { error: uploadError } = await supabase.storage
              .from('user-data')
              .upload(fileName, imageFile, {
                contentType: imageFile.type,
                upsert: false,
                cacheControl: '31536000',
              });

            if (uploadError) throw new Error('Failed to upload image: ' + uploadError.message);

            const { data: urlData } = supabase.storage
              .from('user-data')
              .getPublicUrl(fileName);

            updateData.image_url = urlData.publicUrl;
          }
        } else {
          const body = await req.json();
          id = body.id || '';
          const { id: _, ...rest } = body;
          updateData = rest;
        }

        if (!id) throw new Error('Job ID is required');

        const { data: job, error } = await supabase
          .from('careers_jobs')
          .update(updateData)
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: job }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'delete-job': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const body = await req.json();
        const { id } = body;

        if (!id) throw new Error('Job ID is required');

        const { data: job } = await supabase
          .from('careers_jobs')
          .select('image_url')
          .eq('id', id)
          .single();

        if (job?.image_url) {
          const urlParts = job.image_url.split('/');
          const filePath = urlParts.slice(-2).join('/');
          await supabase.storage.from('user-data').remove([filePath]);
        }

        const { error } = await supabase
          .from('careers_jobs')
          .delete()
          .eq('id', id);

        if (error) throw error;

        return new Response(
          JSON.stringify({ success: true }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'toggle-job-status': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const body = await req.json();
        const { id, is_active } = body;

        if (!id) throw new Error('Job ID is required');

        const { data: job, error } = await supabase
          .from('careers_jobs')
          .update({ is_active })
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: job }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'applications': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const jobId = searchParams.get('job_id');
        const status = searchParams.get('status');

        let query = supabase
          .from('job_applications')
          .select('*, job:careers_jobs(title, department)')
          .order('created_at', { ascending: false });

        if (jobId) {
          query = query.eq('job_id', jobId);
        }

        if (status && status !== 'all') {
          query = query.eq('status', status);
        }

        const { data, error } = await query;
        if (error) throw error;

        return new Response(
          JSON.stringify({ data: data || [] }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      case 'update-application-status': {
        const authHeader = req.headers.get('Authorization')!;
        const { data: { user } } = await supabase.auth.getUser(authHeader.replace('Bearer ', ''));
        
        if (!user) throw new Error('Unauthorized');

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin')) {
          throw new Error('Admin access required');
        }

        const body = await req.json();
        const { id, status, rating, notes, rejection_reason } = body;

        if (!id || !status) throw new Error('Application ID and status are required');

        const { data: application, error } = await supabase
          .from('job_applications')
          .update({
            status,
            rating: rating || null,
            notes: notes || null,
            rejection_reason: rejection_reason || null,
            reviewed_by: user.id,
            reviewed_at: new Date().toISOString(),
          })
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;

        return new Response(
          JSON.stringify({ data: application }),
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