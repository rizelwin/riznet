import { createClient } from '@/lib/supabase/client';

const supabase = createClient();

export interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  type: string;
  salary_min: number | null;
  salary_max: number | null;
  salary_currency: string;
  salary_display: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  tags: string[];
  experience_level: string;
  is_remote: boolean;
  is_active: boolean;
  is_featured: boolean;
  image_url: string | null;
  views_count: number;
  applications_count: number;
  posted_at: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface JobApplication {
  id: string;
  job_id: string | null;
  applied_position: string | null;
  full_name: string;
  email: string;
  phone: string;
  location: string | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  website_url: string | null;
  github_url: string | null;
  cover_letter: string | null;
  expected_salary: string | null;
  notice_period: string | null;
  current_company: string | null;
  current_position: string | null;
  years_of_experience: number | null;
  education: string | null;
  resume_url: string;
  resume_filename: string | null;
  resume_size: number | null;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'interview' | 'offered' | 'rejected' | 'withdrawn';
  rating: number | null;
  notes: string | null;
  rejection_reason: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
  updated_at: string;
  job?: {
    title: string;
    department: string;
  };
}

export interface CareerStats {
  active_jobs: number;
  total_applications: number;
  departments: Record<string, number>;
}

export async function fetchJobs(params?: {
  department?: string;
  search?: string;
  featured?: boolean;
}): Promise<Job[]> {
  const searchParams = new URLSearchParams();
  searchParams.set('action', 'jobs');
  if (params?.department) searchParams.set('department', params.department);
  if (params?.search) searchParams.set('search', params.search);
  if (params?.featured) searchParams.set('featured', 'true');

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?${searchParams}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch jobs');
  }

  const result = await response.json();
  return result.data || [];
}

export async function fetchJobDetail(slug: string): Promise<Job> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=job-detail&slug=${slug}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch job detail');
  }

  const result = await response.json();
  return result.data;
}

export async function submitApplication(formData: FormData): Promise<JobApplication> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=apply`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to submit application');
  }

  const result = await response.json();
  return result.data;
}

export async function fetchCareerStats(): Promise<CareerStats> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=stats`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch stats');
  }

  const result = await response.json();
  return result;
}

export async function createJob(formData: FormData): Promise<Job> {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=create-job`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session?.access_token}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to create job');
  }

  const result = await response.json();
  return result.data;
}

export async function updateJob(id: string, formData: FormData): Promise<Job> {
  const { data: { session } } = await supabase.auth.getSession();
  
  formData.append('id', id);
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=update-job`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session?.access_token}`,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to update job');
  }

  const result = await response.json();
  return result.data;
}

export async function deleteJob(id: string): Promise<void> {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=delete-job`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`,
      },
      body: JSON.stringify({ id }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to delete job');
  }
}

export async function toggleJobStatus(id: string, isActive: boolean): Promise<Job> {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=toggle-job-status`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`,
      },
      body: JSON.stringify({ id, is_active: isActive }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to toggle job status');
  }

  const result = await response.json();
  return result.data;
}

export async function fetchApplications(params?: {
  job_id?: string;
  status?: string;
}): Promise<JobApplication[]> {
  const { data: { session } } = await supabase.auth.getSession();
  
  const searchParams = new URLSearchParams();
  searchParams.set('action', 'applications');
  if (params?.job_id) searchParams.set('job_id', params.job_id);
  if (params?.status) searchParams.set('status', params.status);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?${searchParams}`,
    {
      headers: {
        Authorization: `Bearer ${session?.access_token}`,
      },
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to fetch applications');
  }

  const result = await response.json();
  return result.data || [];
}

export async function updateApplicationStatus(
  id: string,
  data: {
    status: string;
    rating?: number;
    notes?: string;
    rejection_reason?: string;
  }
): Promise<JobApplication> {
  const { data: { session } } = await supabase.auth.getSession();
  
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/careers-api?action=update-application-status`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`,
      },
      body: JSON.stringify({ id, ...data }),
    }
  );

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Failed to update application status');
  }

  const result = await response.json();
  return result.data;
}