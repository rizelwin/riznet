export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string | null
  content_html: string | null
  thumbnail: string | null
  tags: string[]
  views: number
  published_at: string
  updated_at: string
  is_published: boolean
}

export interface ArticleInsert {
  slug: string
  title: string
  excerpt?: string
  content_html?: string
  thumbnail?: string
  tags?: string[]
  is_published?: boolean
}
