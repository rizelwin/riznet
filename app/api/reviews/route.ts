// app/api/reviews/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { notifyNewReview } from '@/lib/notifications';

// Helper function untuk create review
async function createReview(data: {
  service_name: string;
  rating: number;
  reviewer_name: string;
  reviewer_email: string;
  content: string;
}) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => 
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: review, error } = await supabase
    .from('reviews')
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error('Error creating review:', error);
    return null;
  }

  return review;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validasi
    if (!body.service_name || !body.rating || !body.reviewer_name || !body.content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validasi rating
    if (body.rating < 1 || body.rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Create review
    const review = await createReview(body);

    if (!review) {
      return NextResponse.json(
        { error: 'Failed to create review' },
        { status: 500 }
      );
    }

    // Kirim notifikasi
    const notificationResult = await notifyNewReview(
      review.service_name,
      review.rating,
      review.reviewer_name
    );

    if (!notificationResult.success) {
      console.error('Failed to send notification:', notificationResult.error);
    }

    return NextResponse.json({
      success: true,
      message: 'Review created successfully',
      data: review,
    });
  } catch (error: any) {
    console.error('Error in POST /api/reviews:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}