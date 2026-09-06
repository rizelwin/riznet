export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  PAID: 'paid',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
} as const;

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  PAST_DUE: 'past_due',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired',
  PAUSED: 'paused',
} as const;

export const INVOICE_STATUS = {
  DRAFT: 'draft',
  OPEN: 'open',
  PAID: 'paid',
  VOID: 'void',
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  SUCCESS: 'success',
  FAILED: 'failed',
  EXPIRED: 'expired',
  REFUNDED: 'refunded',
} as const;

export const SERVICE_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  MAINTENANCE: 'maintenance',
  COMPLETED: 'completed',
} as const;

export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
  BANNED: 'banned',
} as const;

export const COMMENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  SPAM: 'spam',
} as const;

export const REVIEW_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;

export type OrderStatus = typeof ORDER_STATUS[keyof typeof ORDER_STATUS];
export type SubscriptionStatus = typeof SUBSCRIPTION_STATUS[keyof typeof SUBSCRIPTION_STATUS];
export type InvoiceStatus = typeof INVOICE_STATUS[keyof typeof INVOICE_STATUS];
export type PaymentStatus = typeof PAYMENT_STATUS[keyof typeof PAYMENT_STATUS];
export type ServiceStatus = typeof SERVICE_STATUS[keyof typeof SERVICE_STATUS];
export type UserStatus = typeof USER_STATUS[keyof typeof USER_STATUS];
export type CommentStatus = typeof COMMENT_STATUS[keyof typeof COMMENT_STATUS];
export type ReviewStatus = typeof REVIEW_STATUS[keyof typeof REVIEW_STATUS];

export const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  processing: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  paid: 'bg-green-500/10 text-green-600 border-green-500/20',
  failed: 'bg-red-500/10 text-red-600 border-red-500/20',
  cancelled: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
  refunded: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  
  active: 'bg-green-500/10 text-green-600 border-green-500/20',
  past_due: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  expired: 'bg-red-500/10 text-red-600 border-red-500/20',
  paused: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  
  draft: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
  open: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  void: 'bg-red-500/10 text-red-600 border-red-500/20',
  
  inactive: 'bg-gray-500/10 text-gray-600 border-gray-500/20',
  suspended: 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  banned: 'bg-red-500/10 text-red-600 border-red-500/20',
  
  approved: 'bg-green-500/10 text-green-600 border-green-500/20',
  rejected: 'bg-red-500/10 text-red-600 border-red-500/20',
  spam: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  
  maintenance: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  completed: 'bg-green-500/10 text-green-600 border-green-500/20',
};

export const STATUS_LABELS: Record<string, string> = {
  pending: 'Menunggu',
  processing: 'Diproses',
  paid: 'Dibayar',
  failed: 'Gagal',
  cancelled: 'Dibatalkan',
  refunded: 'Dikembalikan',
  active: 'Aktif',
  past_due: 'Jatuh Tempo',
  expired: 'Kedaluwarsa',
  paused: 'Dijeda',
  draft: 'Draft',
  open: 'Terbuka',
  void: 'Dibatalkan',
  inactive: 'Tidak Aktif',
  suspended: 'Ditangguhkan',
  banned: 'Diblokir',
  approved: 'Disetujui',
  rejected: 'Ditolak',
  spam: 'Spam',
  maintenance: 'Pemeliharaan',
  completed: 'Selesai',
};
