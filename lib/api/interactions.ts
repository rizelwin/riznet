import { createClient } from '@/lib/supabase/client';

export async function interact(action: string, payload: any): Promise<any> {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/interactions`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${session?.access_token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ action, payload }),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Interaction failed');
  }

  const data = await response.json();
  return data;
}

// Convenience functions
export const commentActions = {
  getComments: (pagePath: string, sort = 'newest', limit = 20, offset = 0) =>
    interact('get_comments_with_replies', { page_path: pagePath, sort, limit, offset }),
  
  createComment: (data: any) => interact('create_comment', data),
  
  likeComment: (commentId: string) => interact('like_comment', { comment_id: commentId }),
  
  editComment: (commentId: string, content: string) =>
    interact('edit_comment', { comment_id: commentId, content }),
  
  deleteComment: (commentId: string, hardDelete = false) =>
    interact('delete_comment', { comment_id: commentId, hard_delete: hardDelete }),
  
  pinComment: (commentId: string, value: boolean) =>
    interact('pin_comment', { comment_id: commentId, value }),
  
  highlightComment: (commentId: string, value: boolean) =>
    interact('highlight_comment', { comment_id: commentId, value }),
  
  reportComment: (commentId: string, reason: string) =>
    interact('report_comment', { comment_id: commentId, reason }),
  
  markAsSpam: (commentId: string, value: boolean) =>
    interact('mark_as_spam', { comment_id: commentId, value }),
};

export const reviewActions = {
  voteReview: (reviewId: string, value: boolean) =>
    interact('vote_review', { review_id: reviewId, value }),
  
  createReview: (data: any) => interact('create_review', data),
  
  getReviewStats: () => interact('get_review_stats', {}),
  
  getPublicReviews: () => interact('get_public_reviews', {}),
  
  deleteReview: (reviewId: string) =>
    interact('delete_review', { review_id: reviewId }),
  
  approveReview: (reviewId: string) =>
    interact('approve_review', { review_id: reviewId }),
  
  rejectReview: (reviewId: string) =>
    interact('reject_review', { review_id: reviewId }),
  
  featureReview: (reviewId: string, value: boolean) =>
    interact('feature_review', { comment_id: reviewId, value }),
};