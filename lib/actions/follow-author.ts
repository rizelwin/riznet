'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getFollowStatus(authorSlug: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { count } = await supabase
    .from('author_followers')
    .select('*', { count: 'exact', head: true })
    .eq('author_slug', authorSlug);

  if (!user) {
    return { isFollowing: false, followersCount: count || 0 };
  }

  const { data: followData } = await supabase
    .from('author_followers')
    .select('*')
    .eq('user_id', user.id)
    .eq('author_slug', authorSlug)
    .single();

  return { 
    isFollowing: !!followData, 
    followersCount: count || 0 
  };
}

export async function toggleFollow(authorSlug: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, message: 'Silakan login terlebih dahulu untuk mengikuti author.', isFollowing: false, followersCount: 0 };
  }

  try {
    const { data: existing } = await supabase
      .from('author_followers')
      .select('*')
      .eq('user_id', user.id)
      .eq('author_slug', authorSlug)
      .single();

    if (existing) {
      await supabase.from('author_followers').delete().eq('user_id', user.id).eq('author_slug', authorSlug);
    } else {
      await supabase.from('author_followers').insert({ user_id: user.id, author_slug: authorSlug });
    }

    const { count } = await supabase
      .from('author_followers')
      .select('*', { count: 'exact', head: true })
      .eq('author_slug', authorSlug);

    revalidatePath(`/author/${authorSlug}`);
    
    return { 
      success: true, 
      isFollowing: !existing, 
      followersCount: count || 0,
      message: existing ? 'Berhenti mengikuti author.' : '🎉 Berhasil mengikuti author!' 
    };
  } catch (error) {
    console.error('Follow error:', error);
    return { success: false, message: 'Terjadi kesalahan saat memproses.', isFollowing: false, followersCount: 0 };
  }
}