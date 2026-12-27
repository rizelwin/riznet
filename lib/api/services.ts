'use client';

import { createClient } from '@/lib/supabase/client';
import { isDevMode } from '@/lib/dev-mode';

export interface ServiceCustomer {
  id: string;
  full_name: string;
  email?: string;
  phone?: string;
  address?: string;
}

export interface ServiceTechnician {
  id: string;
  full_name: string;
  email?: string;
  phone?: string;
  specialization?: string;
}

export interface Service {
  id: string;
  tracking_number: string;
  customer_id: string;
  user_id: string;
  technician_id?: string;
  device_type: string;
  device_brand: string;
  device_model: string;
  device_serial?: string;
  issue_description: string;
  status: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  diagnosis?: string;
  notes?: string;
  spare_parts_cost?: number;
  labor_cost?: number;
  total_cost?: number;
  repair_cost?: number;
  warranty_period?: number;
  estimated_completion?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
  delivered_at?: string;
  customers?: ServiceCustomer;
  technicians?: ServiceTechnician;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  customer_address?: string;
  technician_name?: string;
  technician_phone?: string;
}

export interface ServiceStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
  delivered: number;
  totalRevenue: number;
  avgCompletionTime: number;
}

export interface CreateServiceInput {
  device_type: string;
  device_brand: string;
  device_model: string;
  device_serial?: string;
  issue_description: string;
  priority?: 'low' | 'normal' | 'high' | 'urgent';
  customer_id?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string;
  customer_address?: string;
}

export interface UpdateServiceInput {
  device_type?: string;
  device_brand?: string;
  device_model?: string;
  device_serial?: string;
  issue_description?: string;
  status?: string;
  priority?: 'low' | 'normal' | 'high' | 'urgent';
  diagnosis?: string;
  notes?: string;
  technician_id?: string;
  spare_parts_cost?: number;
  labor_cost?: number;
  total_cost?: number;
  warranty_period?: number;
  estimated_completion?: string;
}

export interface ServiceFilters {
  status?: string;
  priority?: string;
  technician_id?: string;
  customer_id?: string;
  date_from?: string;
  date_to?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export class ServiceApiError extends Error {
  code: string;
  status: number;
  
  constructor(message: string, code: string = 'SERVICE_ERROR', status: number = 500) {
    super(message);
    this.name = 'ServiceApiError';
    this.code = code;
    this.status = status;
  }
}

function mapServiceData(service: any): Service {
  return {
    ...service,
    customer_name: service.customers?.full_name,
    customer_email: service.customers?.email,
    customer_phone: service.customers?.phone,
    customer_address: service.customers?.address,
    technician_name: service.technicians?.full_name,
    technician_phone: service.technicians?.phone,
  };
}

async function getCurrentUserId(): Promise<string | null> {
  if (isDevMode()) {
    const supabase = createClient();
    const { data: adminProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('role', 'admin')
      .limit(1)
      .maybeSingle();
    return adminProfile?.id || null;
  }

  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user?.id || null;
}

export async function getServices(filters: ServiceFilters = {}): Promise<Service[]> {
  try {
    const supabase = createClient();
    
    let query = supabase
      .from('services')
      .select(`
        *,
        customers:customer_id (
          id,
          full_name,
          email,
          phone,
          address
        ),
        technicians:technician_id (
          id,
          full_name,
          email,
          phone,
          specialization
        )
      `)
      .order('created_at', { ascending: false });

    if (filters.status && filters.status !== 'all') {
      query = query.eq('status', filters.status);
    }
    if (filters.priority && filters.priority !== 'all') {
      query = query.eq('priority', filters.priority);
    }
    if (filters.technician_id && filters.technician_id !== 'all') {
      query = query.eq('technician_id', filters.technician_id);
    }
    if (filters.customer_id) {
      query = query.eq('customer_id', filters.customer_id);
    }
    if (filters.date_from) {
      query = query.gte('created_at', new Date(filters.date_from).toISOString());
    }
    if (filters.date_to) {
      query = query.lte('created_at', new Date(filters.date_to).toISOString());
    }
    if (filters.search) {
      query = query.or(`tracking_number.ilike.%${filters.search}%,device_brand.ilike.%${filters.search}%,device_model.ilike.%${filters.search}%,customer_name.ilike.%${filters.search}%`);
    }
    if (filters.limit) {
      query = query.limit(filters.limit);
    }
    if (filters.offset) {
      query = query.range(filters.offset, filters.offset + (filters.limit || 50) - 1);
    }

    const { data, error } = await query;

    if (error) throw error;

    return (data || []).map(mapServiceData);
  } catch (error) {
    console.error('[Services API] getServices failed:', error);
    throw new ServiceApiError(
      'Failed to fetch services',
      'FETCH_SERVICES_FAILED'
    );
  }
}

export async function getUserServices(): Promise<Service[]> {
  try {
    const supabase = createClient();
    const userId = await getCurrentUserId();

    if (!userId) {
      throw new ServiceApiError('Not authenticated', 'UNAUTHORIZED', 401);
    }

    if (isDevMode()) {
      return await getServices({ limit: 50 });
    }

    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        customers:customer_id (
          id,
          full_name,
          email,
          phone,
          address
        ),
        technicians:technician_id (
          id,
          full_name,
          email,
          phone,
          specialization
        )
      `)
      .eq('customer_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(mapServiceData);
  } catch (error) {
    console.error('[Services API] getUserServices failed:', error);
    throw new ServiceApiError(
      'Failed to fetch user services',
      'FETCH_USER_SERVICES_FAILED'
    );
  }
}

export async function getServiceById(id: string): Promise<Service | null> {
  try {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        customers:customer_id (
          id,
          full_name,
          email,
          phone,
          address
        ),
        technicians:technician_id (
          id,
          full_name,
          email,
          phone,
          specialization
        )
      `)
      .eq('id', id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return null;

    return mapServiceData(data);
  } catch (error) {
    console.error('[Services API] getServiceById failed:', error);
    throw new ServiceApiError(
      'Failed to fetch service',
      'FETCH_SERVICE_FAILED'
    );
  }
}

export async function trackServiceByNumber(trackingNumber: string): Promise<Service | null> {
  try {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        customers:customer_id (
          id,
          full_name,
          email,
          phone,
          address
        ),
        technicians:technician_id (
          id,
          full_name,
          email,
          phone,
          specialization
        )
      `)
      .eq('tracking_number', trackingNumber.trim())
      .maybeSingle();

    if (error) throw error;
    if (!data) return null;

    return mapServiceData(data);
  } catch (error) {
    console.error('[Services API] trackServiceByNumber failed:', error);
    throw new ServiceApiError(
      'Failed to track service',
      'TRACK_SERVICE_FAILED'
    );
  }
}

export async function generateTrackingNumber(deviceType: string, deviceBrand: string): Promise<string> {
  try {
    const supabase = createClient();
    
    const { data, error } = await supabase.rpc('generate_tracking_number', {
      p_device_type: deviceType,
      p_brand: deviceBrand,
    });

    if (error) throw error;
    if (!data) throw new Error('Failed to generate tracking number');

    return data;
  } catch (error) {
    console.error('[Services API] generateTrackingNumber failed:', error);
    throw new ServiceApiError(
      'Failed to generate tracking number',
      'GENERATE_TRACKING_FAILED'
    );
  }
}

export async function createService(input: CreateServiceInput): Promise<Service> {
  try {
    const supabase = createClient();
    const userId = await getCurrentUserId();

    if (!userId) {
      throw new ServiceApiError('Not authenticated', 'UNAUTHORIZED', 401);
    }

    let customerId = input.customer_id;
    
    if (!customerId && input.customer_phone) {
      const { data: existingCustomer } = await supabase
        .from('customers')
        .select('id')
        .eq('phone', input.customer_phone)
        .maybeSingle();

      if (existingCustomer) {
        customerId = existingCustomer.id;
      } else {
        const { data: newCustomer, error: customerError } = await supabase
          .from('customers')
          .insert({
            full_name: input.customer_name || 'Unknown Customer',
            phone: input.customer_phone,
            email: input.customer_email,
            address: input.customer_address,
          })
          .select('id')
          .single();

        if (customerError) throw customerError;
        customerId = newCustomer.id;
      }
    }

    if (!customerId) {
      throw new ServiceApiError('Customer ID is required', 'INVALID_INPUT', 400);
    }

    const trackingNumber = await generateTrackingNumber(
      input.device_type,
      input.device_brand
    );

    const { data, error } = await supabase
      .from('services')
      .insert({
        device_type: input.device_type,
        device_brand: input.device_brand,
        device_model: input.device_model,
        device_serial: input.device_serial,
        issue_description: input.issue_description,
        priority: input.priority || 'normal',
        status: 'pending',
        tracking_number: trackingNumber,
        customer_id: customerId,
        user_id: userId,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select(`
        *,
        customers:customer_id (
          id,
          full_name,
          email,
          phone,
          address
        ),
        technicians:technician_id (
          id,
          full_name,
          email,
          phone,
          specialization
        )
      `)
      .single();

    if (error) throw error;

    await supabase.rpc('log_service_change', {
      p_service_id: data.id,
      p_action: 'created',
      p_old_status: null,
      p_new_status: 'pending',
      p_notes: `Service created with tracking ${trackingNumber}`,
      p_performed_by: userId,
    });

    return mapServiceData(data);
  } catch (error) {
    console.error('[Services API] createService failed:', error);
    if (error instanceof ServiceApiError) throw error;
    throw new ServiceApiError(
      'Failed to create service',
      'CREATE_SERVICE_FAILED'
    );
  }
}

export async function updateService(id: string, input: UpdateServiceInput): Promise<Service> {
  try {
    const supabase = createClient();
    const userId = await getCurrentUserId();
    
    const { data: oldService } = await supabase
      .from('services')
      .select('status')
      .eq('id', id)
      .single();
    
    const updates: any = {
      ...input,
      updated_at: new Date().toISOString(),
    };

    if (input.status === 'completed' || input.status === 'delivered') {
      updates.completed_at = new Date().toISOString();
    }

    if (input.spare_parts_cost !== undefined || input.labor_cost !== undefined) {
      const current = await getServiceById(id);
      const spare = input.spare_parts_cost ?? current?.spare_parts_cost ?? 0;
      const labor = input.labor_cost ?? current?.labor_cost ?? 0;
      updates.total_cost = spare + labor;
    }

    const { data, error } = await supabase
      .from('services')
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        customers:customer_id (
          id,
          full_name,
          email,
          phone,
          address
        ),
        technicians:technician_id (
          id,
          full_name,
          email,
          phone,
          specialization
        )
      `)
      .single();

    if (error) throw error;

    if (input.status && input.status !== oldService?.status) {
      await supabase.rpc('log_service_change', {
        p_service_id: id,
        p_action: 'status_changed',
        p_old_status: oldService?.status,
        p_new_status: input.status,
        p_notes: input.notes || null,
        p_performed_by: userId,
      });
    }

    return mapServiceData(data);
  } catch (error) {
    console.error('[Services API] updateService failed:', error);
    throw new ServiceApiError(
      'Failed to update service',
      'UPDATE_SERVICE_FAILED'
    );
  }
}

export async function updateServiceStatus(id: string, status: string): Promise<Service> {
  return updateService(id, { status });
}

export async function assignTechnician(serviceId: string, technicianId: string): Promise<Service> {
  return updateService(serviceId, { technician_id: technicianId });
}

export async function deleteService(id: string): Promise<void> {
  try {
    const supabase = createClient();
    
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id);

    if (error) throw error;
  } catch (error) {
    console.error('[Services API] deleteService failed:', error);
    throw new ServiceApiError(
      'Failed to delete service',
      'DELETE_SERVICE_FAILED'
    );
  }
}

export async function getServiceStats(): Promise<ServiceStats> {
  try {
    const services = await getServices();
    
    const total = services.length;
    const pending = services.filter(s => s.status === 'pending').length;
    const inProgress = services.filter(s => 
      ['received', 'diagnosing', 'in-progress', 'quotation', 'quality-check'].includes(s.status)
    ).length;
    const completed = services.filter(s => s.status === 'completed').length;
    const delivered = services.filter(s => s.status === 'delivered').length;
    const cancelled = services.filter(s => s.status === 'cancelled').length;
    const totalRevenue = services
      .filter(s => s.status === 'completed' || s.status === 'delivered')
      .reduce((sum, s) => sum + (s.total_cost || 0), 0);

    const completedServices = services.filter(s => s.completed_at && s.created_at);
    const totalDays = completedServices.reduce((sum, s) => {
      const created = new Date(s.created_at).getTime();
      const completed = new Date(s.completed_at!).getTime();
      const diffDays = Math.ceil(Math.abs(completed - created) / (1000 * 60 * 60 * 24));
      return sum + diffDays;
    }, 0);
    const avgCompletionTime = completedServices.length > 0 
      ? Math.round((totalDays / completedServices.length) * 10) / 10 
      : 0;

    return {
      total,
      pending,
      inProgress,
      completed,
      cancelled,
      delivered,
      totalRevenue,
      avgCompletionTime,
    };
  } catch (error) {
    console.error('[Services API] getServiceStats failed:', error);
    throw new ServiceApiError(
      'Failed to fetch service stats',
      'FETCH_STATS_FAILED'
    );
  }
}

export async function getAvailableTechnicians(): Promise<ServiceTechnician[]> {
  try {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, email, phone, specialization')
      .eq('role', 'technician')
      .eq('is_available', true)
      .order('full_name');

    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error('[Services API] getAvailableTechnicians failed:', error);
    return [];
  }
}

export async function getServiceLogs(serviceId: string): Promise<any[]> {
  try {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('service_logs')
      .select('*')
      .eq('service_id', serviceId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data || [];
  } catch (error) {
    console.error('[Services API] getServiceLogs failed:', error);
    return [];
  }
}