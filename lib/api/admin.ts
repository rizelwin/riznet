import { callEdgeFunction } from './edge-function';

export const adminApi = {
  getDashboard: () => 
    callEdgeFunction('admin-dashboard', { method: 'GET', requireAuth: true }),

  getActivities: (params?: {
    page?: number;
    limit?: number;
    action?: string;
    timeRange?: string;
    userId?: string;
  }) => 
    callEdgeFunction('admin-activities', { 
      method: 'POST', 
      requireAuth: true,
      body: { action: 'get_activities', payload: params || {} }
    }),

  getAnalytics: (timeRange: '7d' | '30d' | '90d' = '7d') => 
    callEdgeFunction('admin-analytics', { 
      method: 'POST', 
      requireAuth: true,
      body: { action: 'get_analytics', payload: { timeRange } }
    }),

  getUsers: () => 
    callEdgeFunction('admin-users', { method: 'GET', requireAuth: true }),
  
  updateUserRole: (userId: string, role: string) =>
    callEdgeFunction('admin-users', {
      method: 'PATCH',
      requireAuth: true,
      body: { userId, role },
    }),
  
  deleteUser: (userId: string) =>
    callEdgeFunction('admin-users', {
      method: 'DELETE',
      requireAuth: true,
      body: { userId },
    }),

  getServices: (params?: { status?: string }) => 
    callEdgeFunction('admin-services', { 
      method: 'GET', 
      requireAuth: true,
      body: params 
    }),
  
  createService: (data: any) =>
    callEdgeFunction('admin-services', {
      method: 'POST',
      requireAuth: true,
      body: data,
    }),
  
  updateServiceStatus: (serviceId: string, status: string, note: string) =>
    callEdgeFunction('admin-services', {
      method: 'PATCH',
      requireAuth: true,
      body: { serviceId, status, note },
    }),
  
  deleteService: (serviceId: string) =>
    callEdgeFunction('admin-services', {
      method: 'DELETE',
      requireAuth: true,
      body: { serviceId },
    }),

  getReviews: (params?: { status?: string }) => 
    callEdgeFunction('admin-reviews', { 
      method: 'GET', 
      requireAuth: true,
      body: params 
    }),
  
  moderateReview: (reviewId: string, action: 'approve' | 'reject' | 'feature' | 'unfeature' | 'pin' | 'unpin' | 'delete', value?: boolean) =>
    callEdgeFunction('admin-reviews', {
      method: 'PATCH',
      requireAuth: true,
      body: { reviewId, action, value },
    }),

  getComments: (params?: { filter?: string }) => 
    callEdgeFunction('admin-comments', { 
      method: 'GET', 
      requireAuth: true,
      body: params 
    }),
  
  moderateComment: (commentId: string, action: string, value?: boolean, hardDelete?: boolean) =>
  callEdgeFunction('admin-comments', {
    method: 'PATCH',
    requireAuth: true,
    body: { commentId, action, value, hard_delete: hardDelete },
  }),

  getTestimonials: (params?: { limit?: number }) => 
    callEdgeFunction('admin-testimonials', { 
      method: 'GET', 
      requireAuth: true,
      body: params 
    }),
  
  deleteTestimonial: (testimonialId: string) =>
    callEdgeFunction('admin-testimonials', {
      method: 'DELETE',
      requireAuth: true,
      body: { testimonialId },
    }),

  getNotifications: () => 
    callEdgeFunction('admin-notifications', { method: 'GET', requireAuth: true }),
  
  markAsRead: (notificationId: string) =>
    callEdgeFunction('admin-notifications', {
      method: 'PATCH',
      requireAuth: true,
      body: { notificationId, action: 'read' },
    }),
  
  deleteNotification: (notificationId: string) =>
    callEdgeFunction('admin-notifications', {
      method: 'DELETE',
      requireAuth: true,
      body: { notificationId },
    }),

  getFeedbacks: () => 
    callEdgeFunction('admin-feedback', { method: 'GET', requireAuth: true }),
  
  resolveFeedback: (feedbackId: string, response: string) =>
    callEdgeFunction('admin-feedback', {
      method: 'PATCH',
      requireAuth: true,
      body: { feedbackId, response },
    }),
  
  deleteFeedback: (feedbackId: string) =>
    callEdgeFunction('admin-feedback', {
      method: 'DELETE',
      requireAuth: true,
      body: { feedbackId },
    }),

  getAnnouncements: () => 
    callEdgeFunction('admin-announcements', { method: 'GET', requireAuth: true }),
  
  createAnnouncement: (data: any) =>
    callEdgeFunction('admin-announcements', {
      method: 'POST',
      requireAuth: true,
      body: data,
    }),
  
  updateAnnouncement: (id: string, data: any) =>
    callEdgeFunction('admin-announcements', {
      method: 'PATCH',
      requireAuth: true,
      body: { id, ...data },
    }),
  
  deleteAnnouncement: (id: string) =>
    callEdgeFunction('admin-announcements', {
      method: 'DELETE',
      requireAuth: true,
      body: { id },
    }),

  getPromos: () => 
    callEdgeFunction('admin-promos', { method: 'GET', requireAuth: true }),
  
  createPromo: (data: any) =>
    callEdgeFunction('admin-promos', {
      method: 'POST',
      requireAuth: true,
      body: data,
    }),
  
  updatePromo: (id: string, data: any) =>
    callEdgeFunction('admin-promos', {
      method: 'PATCH',
      requireAuth: true,
      body: { id, ...data },
    }),
  
  deletePromo: (id: string) =>
    callEdgeFunction('admin-promos', {
      method: 'DELETE',
      requireAuth: true,
      body: { id },
    }),
};
