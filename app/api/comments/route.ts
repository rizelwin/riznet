// app/api/comments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { notifyNewComment } from '@/lib/notifications';

// Helper function untuk create comment
async function createComment(data: {
  article_id: string;
  author_name: string;
  author_email: string;
  content: string;
  parent_id?: string;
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

  const { data: comment, error } = await supabase
    .from('comments')
    .insert(data)
    .select()
    .single();

  if (error) {
    console.error('Error creating comment:', error);
    return null;
  }

  return comment;
}

// Helper function untuk get article
async function getArticle(articleId: string) {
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

  const { data: article, error } = await supabase
    .from('articles')
    .select('title, slug')
    .eq('id', articleId)
    .single();

  if (error) {
    console.error('Error fetching article:', error);
    return null;
  }

  return article;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validasi
    if (!body.article_id || !body.author_name || !body.content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create comment
    const comment = await createComment(body);

    if (!comment) {
      return NextResponse.json(
        { error: 'Failed to create comment' },
        { status: 500 }
      );
    }

    // Get article info
    const article = await getArticle(body.article_id);

    if (article) {
      // Kirim notifikasi
      const notificationResult = await notifyNewComment(
        article.title,
        article.slug,
        comment.author_name
      );

      if (!notificationResult.success) {
        console.error('Failed to send notification:', notificationResult.error);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Comment created successfully',
      data: comment,
    });
  } catch (error: any) {
    console.error('Error in POST /api/comments:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}