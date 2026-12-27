export const COMMENT_LIMITS = {
  MAX_LENGTH: 2000,
  MIN_LENGTH: 3,
  MAX_NAME_LENGTH: 50,
  INITIAL_LIMIT: 50,
  LOAD_MORE_LIMIT: 20,
} as const;

export const RATE_LIMITS = {
  COMMENT_SUBMIT: { maxRequests: 3, windowMs: 60_000 },
  LIKE: { maxRequests: 30, windowMs: 60_000 },
  REPORT: { maxRequests: 5, windowMs: 300_000 },
} as const;

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Terbaru' },
  { value: 'oldest', label: 'Terlama' },
  { value: 'most_liked', label: 'Paling Disukai' },
] as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Koneksi internet terputus. Periksa koneksi Anda.',
  SERVER_ERROR: 'Terjadi kesalahan pada server. Silakan coba lagi.',
  RATE_LIMITED: 'Terlalu banyak permintaan. Silakan tunggu beberapa saat.',
  UNAUTHORIZED: 'Sesi Anda telah berakhir. Silakan login kembali.',
  UNKNOWN: 'Terjadi kesalahan yang tidak terduga.',
} as const;

export const SUCCESS_MESSAGES = {
  COMMENT_SUBMITTED: 'Komentar berhasil dikirim!',
  COMMENT_DELETED: 'Komentar berhasil dihapus.',
  LIKE_TOGGLED: 'Like berhasil diperbarui.',
  COMMENT_PINNED: 'Komentar berhasil dipin.',
  COMMENT_UNPINNED: 'Pin komentar berhasil dihapus.',
  COMMENT_HIGHLIGHTED: 'Komentar berhasil di-highlight.',
  REPORT_SENT: 'Laporan berhasil dikirim. Terima kasih.',
  REPLY_SENT: 'Balasan berhasil dikirim!',
} as const;

export const TOXIC_PREVIEW_WORDS = [
  'anjing',
  'babi',
  'tolol',
  'idiot',
  'kontol',
  'bangsat',
  'goblok',
  'setan',
  'brengsek',
] as const;