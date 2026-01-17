export interface Review {
  id: string
  userId: string
  userName: string
  productId: string
  rating: number
  title: string
  content: string
  createdAt: string
  helpful: number
}

export interface Comment {
  id: string
  userId: string
  userName: string
  reviewId: string
  content: string
  createdAt: string
}

export function getAllReviews(): Review[] {
  if (typeof window === "undefined") return []

  const reviewsStr = localStorage.getItem("reviews")
  if (!reviewsStr) return []

  try {
    return JSON.parse(reviewsStr)
  } catch {
    return []
  }
}

export function getReviewsByProduct(productId: string): Review[] {
  return getAllReviews().filter((r) => r.productId === productId)
}

export function saveReview(review: Review) {
  const reviews = getAllReviews()
  reviews.push(review)
  localStorage.setItem("reviews", JSON.stringify(reviews))
}

export function updateReviewHelpful(reviewId: string) {
  const reviews = getAllReviews()
  const review = reviews.find((r) => r.id === reviewId)

  if (review) {
    review.helpful = (review.helpful || 0) + 1
    localStorage.setItem("reviews", JSON.stringify(reviews))
  }
}

export function getAllComments(): Comment[] {
  if (typeof window === "undefined") return []

  const commentsStr = localStorage.getItem("comments")
  if (!commentsStr) return []

  try {
    return JSON.parse(commentsStr)
  } catch {
    return []
  }
}

export function getCommentsByReview(reviewId: string): Comment[] {
  return getAllComments().filter((c) => c.reviewId === reviewId)
}

export function saveComment(comment: Comment) {
  const comments = getAllComments()
  comments.push(comment)
  localStorage.setItem("comments", JSON.stringify(comments))
}
