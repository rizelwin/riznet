import { createClient } from '@/lib/supabase/client';

const STATUS_MAP_FROM_DB: Record<string, string> = {
  pending: 'received',
  confirmed: 'checking',
  in_progress: 'repair',
  completed: 'done',
  cancelled: 'cancelled',
  no_show: 'no_show',
};

export interface ServiceBooking {
  id: string;
  tracking_number: string;
  customer_name: string;
  customer_phone: string;
  device_type: string;
  device_brand: string;
  issue_description: string;
  status: string;
  created_at: string;
}

export interface TrackingLog {
  id: string;
  booking_id: string;
  status: string;
  title: string;
  description: string;
  created_at: string;
}

/**
 * Get service by ID or tracking number (public)
 */
export async function getServiceById(id: string): Promise<{
  service: ServiceBooking;
  logs: TrackingLog[];
}> {
  const supabase = createClient();

  const { data: booking, error } = await supabase
    .from('service_bookings')
    .select('*')
    .or(`id.eq.${id},tracking_number.eq.${id}`)
    .single();

  if (error || !booking) {
    throw new Error('Service record not found');
  }

  const { data: logs } = await supabase
    .from('service_tracking_logs')
    .select('*')
    .eq('booking_id', booking.id)
    .order('created_at', { ascending: false });

  return {
    service: {
      ...booking,
      status: STATUS_MAP_FROM_DB[booking.status] || booking.status,
    },
    logs: logs || [],
  };
}

/**
 * Create new service booking (authenticated users)
 */
export async function createServiceBooking(data: {
  name: string;
  contact: string;
  device: string;
  issue: string;
}): Promise<ServiceBooking> {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const trackingNumber = `RIZ${new Date().getTime().toString().slice(-9)}`;

  const { data: service, error } = await supabase
    .from('service_bookings')
    .insert({
      customer_name: data.name,
      customer_phone: data.contact,
      device_type: data.device.toLowerCase().includes('hp') || data.device.toLowerCase().includes('phone')
        ? 'smartphone'
        : 'laptop',
      device_brand: data.device,
      issue_description: data.issue,
      status: 'pending',
      tracking_number: trackingNumber,
      preferred_date: new Date(),
      service_type: 'workshop',
      user_id: user?.id || null,
    })
    .select()
    .single();

  if (error) throw error;

  await supabase.from('service_tracking_logs').insert({
    booking_id: service.id,
    status: 'received',
    title: 'Perangkat Diterima',
    description: 'Pesanan servis baru telah diterima oleh sistem.',
    created_by: user?.id || null,
  });

  return { ...service, status: 'received' };
}

/**
 * Get all services (admin only) - pakai Edge Function
 */
export async function getAllServices(): Promise<ServiceBooking[]> {
  const response = await callEdgeFunction('services', 'GET');
  return response.services;
}

/**
 * Update service status (admin only) - pakai Edge Function
 */
export async function updateServiceStatus(
  id: string,
  status: string,
  note: string
): Promise<void> {
  await callEdgeFunction(`services/${id}`, 'PATCH', { status, note });
}

/**
 * Helper untuk call Edge Function
 */
async function callEdgeFunction(
  path: string,
  method: string,
  body?: any
): Promise<any> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/${path}`,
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
    throw new Error(error.error || 'Edge function failed');
  }

  return response.json();
}