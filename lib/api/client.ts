// lib/api/client.ts
import { createClient } from '@/lib/supabase/client';
import { 
  callEdgeFunction,
  type EdgeFunctionOptions, 
  EdgeFunctionError 
} from './edge-function';

export { 
  EdgeFunctionError,
  callEdgeFunction,
  type EdgeFunctionOptions 
} from './edge-function';


export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  count?: number;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

export interface SubscriberData {
  email: string;
  name?: string;
  phone?: string;
  plan?: string;
  subscribed_at?: string;
}

export interface PaymentData {
  invoice_number: string;
  queue_number: string;
  reference: string;
  plan: string;
  amount: number;
  sender_name: string;
  sender_phone: string;
  payment_method: string;
  notes?: string;
}

export interface InvoiceData {
  invoice_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  customer_address?: string;
  items: Array<{
    description: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  tax?: number;
  discount?: number;
  total: number;
  notes?: string;
  due_date?: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: string;
  status: 'active' | 'inactive' | 'expired' | 'pending';
  start_date: string;
  end_date: string;
  auto_renew: boolean;
  created_at: string;
  updated_at: string;
}



export async function isAuthenticated(): Promise<boolean> {
  try {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return !!session?.user;
  } catch {
    return false;
  }
}


export async function getCurrentUser() {
  const supabase = createClient();
  const { data: { session }, error } = await supabase.auth.getSession();
  
  if (error || !session?.user) {
    return null;
  }
  
  return session.user;
}


export async function getAccessToken(): Promise<string | null> {
  try {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    return session?.access_token || null;
  } catch {
    return null;
  }
}


export async function authenticatedFetch<T = any>(
  functionName: string,
  options: EdgeFunctionOptions = {}
): Promise<T> {
  return callEdgeFunction<T>(functionName, {
    ...options,
    requireAuth: true,
  });
}


export async function publicFetch<T = any>(
  functionName: string,
  options: EdgeFunctionOptions = {}
): Promise<T> {
  return callEdgeFunction<T>(functionName, {
    ...options,
    requireAuth: false,
  });
}


export const subscribersApi = {

  async subscribe(data: SubscriberData): Promise<ApiResponse<SubscriberData>> {
    try {
      if (!data.email) {
        throw new Error('Email is required');
      }
      
      const result = await publicFetch<{ success: boolean; data: SubscriberData }>(
        'subscribers',
        {
          method: 'POST',
          body: { action: 'subscribe', data },
        }
      );
      
      return {
        success: true,
        data: result.data,
        message: 'Subscription successful',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to subscribe',
      };
    }
  },

  async unsubscribe(email: string): Promise<ApiResponse> {
    try {
      if (!email) {
        throw new Error('Email is required');
      }
      
      await publicFetch('subscribers', {
        method: 'POST',
        body: { action: 'unsubscribe', email },
      });
      
      return {
        success: true,
        message: 'Unsubscribed successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to unsubscribe',
      };
    }
  },

 
  async checkStatus(email: string): Promise<ApiResponse<{ subscribed: boolean; plan?: string }>> {
    try {
      if (!email) {
        throw new Error('Email is required');
      }
      
      const result = await publicFetch<{ subscribed: boolean; plan?: string }>(
        'subscribers',
        {
          method: 'POST',
          body: { action: 'check', email },
        }
      );
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to check status',
      };
    }
  },


  async getCount(): Promise<ApiResponse<{ count: number }>> {
    try {
      const result = await authenticatedFetch<{ count: number }>(
        'subscribers',
        {
          method: 'POST',
          body: { action: 'count' },
        }
      );
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to get count',
      };
    }
  },

  
  async list(page = 1, limit = 20): Promise<PaginatedResponse<SubscriberData>> {
    try {
      const result = await authenticatedFetch<{
        data: SubscriberData[];
        total: number;
      }>('subscribers', {
        method: 'POST',
        body: { action: 'list', page, limit },
      });
      
      return {
        success: true,
        data: result.data,
        total: result.total,
        page,
        limit,
        hasMore: page * limit < result.total,
      };
    } catch (error: any) {
      return {
        success: false,
        data: [],
        total: 0,
        page,
        limit,
        hasMore: false,
      };
    }
  },
};



export const settingsApi = {
  async verifySubscription(): Promise<ApiResponse<Subscription>> {
    try {
      const result = await authenticatedFetch<Subscription>(
        'settings-verify-subscription',
        { method: 'GET' }
      );
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to verify subscription',
      };
    }
  },


  async createPayment(data: PaymentData): Promise<ApiResponse<{ payment_id: string; status: string }>> {
    try {
      const requiredFields: (keyof PaymentData)[] = [
        'invoice_number',
        'queue_number',
        'reference',
        'plan',
        'amount',
        'sender_name',
        'sender_phone',
        'payment_method',
      ];
      
      for (const field of requiredFields) {
        if (!data[field]) {
          throw new Error(`${field} is required`);
        }
      }
      
      if (data.amount <= 0) {
        throw new Error('Amount must be greater than 0');
      }
      
      const result = await authenticatedFetch<{ payment_id: string; status: string }>(
        'settings-create-payment',
        {
          method: 'POST',
          body: data,
        }
      );
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to create payment',
      };
    }
  },

 
  async checkPayment(reference: string): Promise<ApiResponse<{ status: string; payment?: any }>> {
    try {
      if (!reference) {
        throw new Error('Payment reference is required');
      }
      
      const result = await authenticatedFetch<{ status: string; payment?: any }>(
        'settings-check-payment',
        {
          method: 'POST',
          body: { reference },
        }
      );
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to check payment',
      };
    }
  },


  async generateInvoice(data: InvoiceData): Promise<Blob> {
    if (!data.invoice_number || !data.customer_name || !data.customer_email) {
      throw new Error('Invoice number, customer name, and email are required');
    }
    
    if (!data.items || data.items.length === 0) {
      throw new Error('At least one item is required');
    }
    
    if (data.total <= 0) {
      throw new Error('Total must be greater than 0');
    }
    
    return authenticatedFetch<Blob>('settings-invoice', {
      method: 'POST',
      body: data,
      requireJson: false,
    });
  },


  async updateProfile(data: { full_name?: string; avatar_url?: string }): Promise<ApiResponse> {
    try {
      await authenticatedFetch('settings-profile', {
        method: 'PATCH',
        body: data,
      });
      
      return {
        success: true,
        message: 'Profile updated successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to update profile',
      };
    }
  },

 
  async updatePassword(currentPassword: string, newPassword: string): Promise<ApiResponse> {
    try {
      if (!currentPassword || !newPassword) {
        throw new Error('Current and new password are required');
      }
      
      if (newPassword.length < 8) {
        throw new Error('New password must be at least 8 characters');
      }
      
      await authenticatedFetch('settings-password', {
        method: 'POST',
        body: { current_password: currentPassword, new_password: newPassword },
      });
      
      return {
        success: true,
        message: 'Password updated successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to update password',
      };
    }
  },

  async getSessions(): Promise<ApiResponse<any[]>> {
    try {
      const result = await authenticatedFetch<any[]>('settings-sessions', {
        method: 'GET',
      });
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to get sessions',
      };
    }
  },

 
  async revokeSession(sessionId: string): Promise<ApiResponse> {
    try {
      if (!sessionId) {
        throw new Error('Session ID is required');
      }
      
      await authenticatedFetch('settings-sessions', {
        method: 'DELETE',
        body: { session_id: sessionId },
      });
      
      return {
        success: true,
        message: 'Session revoked successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to revoke session',
      };
    }
  },
};


export const notificationsApi = {

  async getNotifications(limit = 20): Promise<ApiResponse<any[]>> {
    try {
      const result = await authenticatedFetch<any[]>('notifications', {
        method: 'GET',
      });
      
      return {
        success: true,
        data: result.slice(0, limit),
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to get notifications',
      };
    }
  },

  async markAsRead(notificationId: string): Promise<ApiResponse> {
    try {
      await authenticatedFetch('notifications', {
        method: 'PATCH',
        body: { notification_id: notificationId, read: true },
      });
      
      return {
        success: true,
        message: 'Notification marked as read',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to mark as read',
      };
    }
  },


  async markAllAsRead(): Promise<ApiResponse> {
    try {
      await authenticatedFetch('notifications', {
        method: 'PATCH',
        body: { mark_all: true },
      });
      
      return {
        success: true,
        message: 'All notifications marked as read',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to mark all as read',
      };
    }
  },
};

export const feedbackApi = {
  async submitFeedback(data: {
    page_url: string;
    rating: number;
    comment?: string;
    category?: string;
  }): Promise<ApiResponse> {
    try {
      if (!data.page_url || !data.rating) {
        throw new Error('Page URL and rating are required');
      }
      
      if (data.rating < 1 || data.rating > 5) {
        throw new Error('Rating must be between 1 and 5');
      }
      
      await publicFetch('feedback', {
        method: 'POST',
        body: data,
      });
      
      return {
        success: true,
        message: 'Feedback submitted successfully',
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to submit feedback',
      };
    }
  },
};


export const aiChatApi = {
  async sendMessage(message: string, context?: any): Promise<ApiResponse<{ reply: string }>> {
    try {
      if (!message || message.trim().length === 0) {
        throw new Error('Message is required');
      }
      
      if (message.length > 1000) {
        throw new Error('Message too long (max 1000 characters)');
      }
      
      const result = await authenticatedFetch<{ reply: string }>('ai-chat', {
        method: 'POST',
        body: { message, context },
        timeout: 60000,
      });
      
      return {
        success: true,
        data: result,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to send message',
      };
    }
  },
};


export default {
  subscribers: subscribersApi,
  settings: settingsApi,
  notifications: notificationsApi,
  feedback: feedbackApi,
  aiChat: aiChatApi,
  isAuthenticated,
  getCurrentUser,
  getAccessToken,
};