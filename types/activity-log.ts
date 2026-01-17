export interface ActivityLog {
  id: string
  type: "view" | "comment" | "edit" | "publish" | "delete"
  description: string
  metadata?: Record<string, any>
  timestamp: string
  ipHash?: string
}
