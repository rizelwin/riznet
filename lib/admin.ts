import { callEdgeFunction } from '@/lib/api/edge-function';

async function callAdminFunction(functionName: string, method: string, body?: any) {
  return callEdgeFunction(functionName, {
    method: method as 'GET' | 'POST' | 'PATCH' | 'DELETE',
    body,
    requireAuth: true,
  });
}

export const adminApi = {
  getDashboard: () => callAdminFunction('admin-dashboard', 'GET'),

  getUsers: () => callAdminFunction('admin-users', 'GET'),
  updateUserRole: (userId: string, role: string) =>
    callAdminFunction('admin-users', 'PATCH', { userId, role }),
  deleteUser: (userId: string) =>
    callAdminFunction('admin-users', 'DELETE', { userId }),

  getServices: () => callAdminFunction('admin-services', 'GET'),
  updateServiceStatus: (serviceId: string, status: string, note: string) =>
    callAdminFunction('admin-services', 'PATCH', { serviceId, status, note }),

  getReviews: () => callAdminFunction('admin-reviews', 'GET'),
  moderateReview: (reviewId: string, action: 'approve' | 'reject' | 'feature' | 'delete') =>
    callAdminFunction('admin-reviews', 'PATCH', { reviewId, action }),

  getComments: () => callAdminFunction('admin-comments', 'GET'),
  moderateComment: (commentId: string, action: string, value?: boolean) =>
    callAdminFunction('admin-comments', 'PATCH', { commentId, action, value }),
};