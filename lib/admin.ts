import { createClient } from '@/lib/supabase/client';

async function callAdminFunction(functionName: string, method: string, body?: any) {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/${functionName}`,
    {
      method,
      headers: {
        Authorization: `Bearer ${session?.access_token}`,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Admin function failed');
  }

  return response.json();
}

export const adminApi = {
  // Dashboard
  getDashboard: () => callAdminFunction('admin-dashboard', 'GET'),

  // Users
  getUsers: () => callAdminFunction('admin-users', 'GET'),
  updateUserRole: (userId: string, role: string) =>
    callAdminFunction('admin-users', 'PATCH', { userId, role }),
  deleteUser: (userId: string) =>
    callAdminFunction('admin-users', 'DELETE', null),

  // Services
  getServices: () => callAdminFunction('admin-services', 'GET'),
  updateServiceStatus: (serviceId: string, status: string, note: string) =>
    callAdminFunction('admin-services', 'PATCH', { serviceId, status, note }),

  // Reviews
  getReviews: () => callAdminFunction('admin-reviews', 'GET'),
  moderateReview: (reviewId: string, action: 'approve' | 'reject' | 'feature' | 'delete') =>
    callAdminFunction('admin-reviews', 'PATCH', { reviewId, action }),

  // Comments
  getComments: () => callAdminFunction('admin-comments', 'GET'),
  moderateComment: (commentId: string, action: string, value?: boolean) =>
    callAdminFunction('admin-comments', 'PATCH', { commentId, action, value }),
};