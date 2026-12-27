// app/orders/[id]/fetch-orders.ts
export async function fetchOrderIds(): Promise<string[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.warn('⚠️ [ORDERS] Supabase env tidak ditemukan saat build.');
    return [];
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/orders?select=id`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        cache: 'no-store',
      }
    );

    if (!response.ok) return [];

    const orders = await response.json();
    return orders.map((order: any) => String(order.id));
  } catch (error) {
    console.error('❌ [ORDERS] Error saat fetch order IDs:', error);
    return [];
  }
}