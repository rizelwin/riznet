// app/api/subscribers/route.ts
import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

// Mock data untuk sementara (bisa diganti dengan fetch dari DB nanti)
const mockData = {
  count: 1874,
  profile: {
    name: "Rizelwinhaner",
    avatar: "/foto-teknisi.jpg",
    bio: "Professional Full-Stack Web Developer building secure, scalable applications with modern technologies.",
  },
};

export async function GET() {
  // Nantinya bisa ganti dengan:
  // const { count } = await supabase.from('subscribers').count();
  return NextResponse.json(mockData);
}

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Cek duplikat
    const { data: existing } = await supabase
      .from('subscribers')
      .select('id')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ error: 'Already subscribed' }, { status: 409 });
    }

    // Simpan ke database
    const { error } = await supabase
      .from('subscribers')
      .insert([{ email: email.trim().toLowerCase() }]);

    if (error) throw error;

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err: any) {
    console.error('Subscribe API error:', err);
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again later.' },
      { status: 500 }
    );
  }
}