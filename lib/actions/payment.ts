'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'bank_transfer' | 'ewallet' | 'qris';
  account_number: string;
  account_holder: string;
}

export interface Payment {
  id: string;
  plan_id: string;
  amount: number;
  status: 'pending' | 'paid' | 'verified' | 'rejected' | 'expired';
  proof_url?: string;
  admin_notes?: string;
  created_at: string;
  paid_at?: string;
}

export async function getActivePaymentMethods(): Promise<PaymentMethod[]> {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('payment_methods')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching payment methods:', error);
    return [];
  }

  return data || [];
}

export async function createPayment(planId: string, amount: number, paymentMethodId: string): Promise<{ success: boolean; paymentId?: string; message: string }> {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, message: 'Silakan login terlebih dahulu.' };
  }

  const { data, error } = await supabase
    .from('payments')
    .insert({
      user_id: user.id,
      plan_id: planId,
      amount,
      payment_method_id: paymentMethodId,
      status: 'pending',
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating payment:', error);
    return { success: false, message: 'Gagal membuat pembayaran.' };
  }

  revalidatePath('/account/billing');
  return { success: true, paymentId: data.id, message: 'Pembayaran berhasil dibuat.' };
}

export async function uploadPaymentProof(paymentId: string, proofUrl: string): Promise<{ success: boolean; message: string }> {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, message: 'Unauthorized' };
  }

  const { error } = await supabase
    .from('payments')
    .update({ 
      proof_url: proofUrl, 
      status: 'paid',
      paid_at: new Date().toISOString() 
    })
    .eq('id', paymentId)
    .eq('user_id', user.id);

  if (error) {
    console.error('Error uploading proof:', error);
    return { success: false, message: 'Gagal mengupload bukti.' };
  }

  revalidatePath('/account/billing');
  return { success: true, message: 'Bukti pembayaran berhasil diupload. Menunggu verifikasi admin.' };
}

export async function getUserPayments(): Promise<Payment[]> {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching payments:', error);
    return [];
  }

  return data || [];
}


export interface CurrentSubscription {
  id: string;
  plan_id: string;
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  current_period_start: string;
  current_period_end: string;
  amount: number;
  created_at: string;
}

export async function getCurrentSubscription(): Promise<CurrentSubscription | null> {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .eq('status', 'active')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  if (error) {
    console.error('Error fetching current subscription:', error);
    return null;
  }

  return data;
}


export interface Invoice {
  id: string;
  invoice_number: string;
  plan_id: string;
  amount: number;
  status: 'pending' | 'paid' | 'verified' | 'rejected' | 'expired';
  created_at: string;
  paid_at?: string;
  proof_url?: string;
}

export async function getUserInvoices(): Promise<Invoice[]> {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', user.id)
    .in('status', ['paid', 'verified'])
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching invoices:', error);
    return [];
  }

  return (data || []).map((payment, index) => ({
    id: payment.id,
    invoice_number: `INV/${new Date(payment.created_at).getFullYear()}${String(new Date(payment.created_at).getMonth() + 1).padStart(2, '0')}/${String(data.length - index).padStart(3, '0')}`,
    plan_id: payment.plan_id,
    amount: payment.amount,
    status: payment.status,
    created_at: payment.created_at,
    paid_at: payment.paid_at,
    proof_url: payment.proof_url,
  }));
}
