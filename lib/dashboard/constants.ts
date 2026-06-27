// lib/dashboard/constants.ts

// ============================================================
// CORE CONFIGURATION
// ============================================================
export const DASHBOARD_CONFIG = {
  APP_NAME: "Riz.Net Enterprise",
  VERSION: "2.0.0",
  AUTHOR: "Rizel Winhaner",
  REFRESH_INTERVAL: 30000, // 30 seconds
  MAX_RETRIES: 3,
  ITEMS_PER_PAGE: 10,
  DEBOUNCE_DELAY: 300,
  TOAST_DURATION: 4000,
  ANIMATION_DURATION: 300,
} as const;

// ============================================================
// API ENDPOINTS
// ============================================================
export const API_ENDPOINTS = {
  // Dashboard
  STATS: "/api/admin/dashboard",
  ANALYTICS: "/api/admin/analytics",
  ACTIVITY: "/api/admin/activity",
  
  // Management
  USERS: "/api/admin/users",
  REVIEWS: "/api/admin/reviews",
  SERVICES: "/api/admin/services",
  COMMENTS: "/api/admin/comments",
  
  // Communication
  NOTIFICATIONS: "/api/admin/notifications",
  ANNOUNCEMENTS: "/api/admin/announcements",
  FEEDBACK: "/api/admin/feedback",
  
  // System
  DATABASE: "/api/admin/database",
  PROMOS: "/api/admin/promos",
  MAINTENANCE: "/api/admin/maintenance",
  SETTINGS: "/api/admin/settings",
  
  // Public
  INTERACTIONS: "/api/interactions",
} as const;

// ============================================================
// SERVICE STATUS
// ============================================================
export const SERVICE_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

export type ServiceStatus = typeof SERVICE_STATUS[keyof typeof SERVICE_STATUS];

export const SERVICE_STATUS_LABELS: Record<ServiceStatus, string> = {
  [SERVICE_STATUS.PENDING]: "Pending",
  [SERVICE_STATUS.IN_PROGRESS]: "In Progress",
  [SERVICE_STATUS.COMPLETED]: "Completed",
  [SERVICE_STATUS.CANCELLED]: "Cancelled",
};

export const SERVICE_STATUS_COLORS: Record<ServiceStatus, string> = {
  [SERVICE_STATUS.PENDING]: "amber",
  [SERVICE_STATUS.IN_PROGRESS]: "blue",
  [SERVICE_STATUS.COMPLETED]: "green",
  [SERVICE_STATUS.CANCELLED]: "red",
};

// ============================================================
// USER ROLES
// ============================================================
export const USER_ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  TECHNICIAN: "technician",
  STAFF: "staff",
  CUSTOMER: "customer",
  USER: "user",
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export const USER_ROLES_LABELS: Record<UserRole, string> = {
  [USER_ROLES.SUPER_ADMIN]: "Super Administrator",
  [USER_ROLES.ADMIN]: "Administrator",
  [USER_ROLES.TECHNICIAN]: "Technician",
  [USER_ROLES.STAFF]: "Staff",
  [USER_ROLES.CUSTOMER]: "Customer",
  [USER_ROLES.USER]: "User",
};

export const USER_ROLES_COLORS: Record<UserRole, string> = {
  [USER_ROLES.SUPER_ADMIN]: "purple",
  [USER_ROLES.ADMIN]: "blue",
  [USER_ROLES.TECHNICIAN]: "green",
  [USER_ROLES.STAFF]: "orange",
  [USER_ROLES.CUSTOMER]: "cyan",
  [USER_ROLES.USER]: "gray",
};

export const USER_ROLES_PERMISSIONS: Record<UserRole, string[]> = {
  [USER_ROLES.SUPER_ADMIN]: ["*"], 
  [USER_ROLES.ADMIN]: ["read", "write", "delete", "manage_users", "manage_services"],
  [USER_ROLES.TECHNICIAN]: ["read", "write", "manage_services"],
  [USER_ROLES.STAFF]: ["read", "write"],
  [USER_ROLES.CUSTOMER]: ["read_own_data"],
  [USER_ROLES.USER]: ["read"],
};



// ============================================================
// REVIEW STATUS
// ============================================================
export const REVIEW_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
} as const;

export type ReviewStatus = typeof REVIEW_STATUS[keyof typeof REVIEW_STATUS];

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  [REVIEW_STATUS.PENDING]: "Pending",
  [REVIEW_STATUS.APPROVED]: "Approved",
  [REVIEW_STATUS.REJECTED]: "Rejected",
};

// ============================================================
// PRIORITY LEVELS
// ============================================================
export const PRIORITY_LEVELS = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  URGENT: "urgent",
} as const;

export type PriorityLevel = typeof PRIORITY_LEVELS[keyof typeof PRIORITY_LEVELS];

export const PRIORITY_LABELS: Record<PriorityLevel, string> = {
  [PRIORITY_LEVELS.LOW]: "Low",
  [PRIORITY_LEVELS.MEDIUM]: "Medium",
  [PRIORITY_LEVELS.HIGH]: "High",
  [PRIORITY_LEVELS.URGENT]: "Urgent",
};

export const PRIORITY_COLORS: Record<PriorityLevel, string> = {
  [PRIORITY_LEVELS.LOW]: "gray",
  [PRIORITY_LEVELS.MEDIUM]: "blue",
  [PRIORITY_LEVELS.HIGH]: "orange",
  [PRIORITY_LEVELS.URGENT]: "red",
};

// ============================================================
// DEVICE TYPES
// ============================================================
export const DEVICE_TYPES = {
  SMARTPHONE: "smartphone",
  LAPTOP: "laptop",
  PC: "pc",
  OTHER: "other",
} as const;

export type DeviceType = typeof DEVICE_TYPES[keyof typeof DEVICE_TYPES];

export const DEVICE_TYPE_LABELS: Record<DeviceType, string> = {
  [DEVICE_TYPES.SMARTPHONE]: "Smartphone",
  [DEVICE_TYPES.LAPTOP]: "Laptop",
  [DEVICE_TYPES.PC]: "PC",
  [DEVICE_TYPES.OTHER]: "Other",
};

// ============================================================
// NOTIFICATION TYPES
// ============================================================
export const NOTIFICATION_TYPES = {
  INFO: "info",
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error",
} as const;

export type NotificationType = typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES];

// ============================================================
// SORT OPTIONS
// ============================================================
export const SORT_OPTIONS = {
  NEWEST: "newest",
  OLDEST: "oldest",
  MOST_LIKED: "most_liked",
  NAME_ASC: "name_asc",
  NAME_DESC: "name_desc",
} as const;

export type SortOption = typeof SORT_OPTIONS[keyof typeof SORT_OPTIONS];

export const SORT_LABELS: Record<SortOption, string> = {
  [SORT_OPTIONS.NEWEST]: "Newest First",
  [SORT_OPTIONS.OLDEST]: "Oldest First",
  [SORT_OPTIONS.MOST_LIKED]: "Most Liked",
  [SORT_OPTIONS.NAME_ASC]: "Name (A-Z)",
  [SORT_OPTIONS.NAME_DESC]: "Name (Z-A)",
};

// ============================================================
// DATE FORMATS
// ============================================================
export const DATE_FORMATS = {
  DISPLAY: "DD MMMM YYYY",
  SHORT: "DD/MM/YYYY",
  ISO: "YYYY-MM-DD",
  TIME: "HH:mm",
  DATETIME: "DD MMMM YYYY HH:mm",
  RELATIVE: "relative",
} as const;

// ============================================================
// FILE UPLOAD
// ============================================================
export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  MAX_FILES: 5,
} as const;

// ============================================================
// VALIDATION
// ============================================================
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^(\+62|62|0)[0-9]{9,12}$/,
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  COMMENT_MIN_LENGTH: 3,
  COMMENT_MAX_LENGTH: 2000,
  REVIEW_MIN_LENGTH: 20,
  REVIEW_MAX_LENGTH: 2000,
} as const;

// ============================================================
// ERROR MESSAGES
// ============================================================
export const ERROR_MESSAGES = {
  // Auth
  UNAUTHORIZED: "You must be logged in to perform this action",
  FORBIDDEN: "You don't have permission to perform this action",
  
  // Network
  NETWORK_ERROR: "Network error. Please check your connection",
  TIMEOUT: "Request timeout. Please try again",
  
  // Validation
  INVALID_EMAIL: "Please enter a valid email address",
  INVALID_PHONE: "Please enter a valid phone number",
  REQUIRED_FIELD: "This field is required",
  MIN_LENGTH: (min: number) => `Minimum ${min} characters required`,
  MAX_LENGTH: (max: number) => `Maximum ${max} characters allowed`,
  
  // Data
  NOT_FOUND: "Resource not found",
  ALREADY_EXISTS: "This item already exists",
  DELETE_FAILED: "Failed to delete item",
  UPDATE_FAILED: "Failed to update item",
  CREATE_FAILED: "Failed to create item",
  
  // Rate Limit
  RATE_LIMIT: "Too many requests. Please try again later",
  
  // Generic
  GENERIC_ERROR: "An error occurred. Please try again",
  UNKNOWN_ERROR: "Unknown error occurred",
} as const;

// ============================================================
// SUCCESS MESSAGES
// ============================================================
export const SUCCESS_MESSAGES = {
  // Auth
  LOGIN_SUCCESS: "Successfully logged in",
  LOGOUT_SUCCESS: "Successfully logged out",
  REGISTER_SUCCESS: "Account created successfully",
  
  // CRUD
  CREATE_SUCCESS: "Item created successfully",
  UPDATE_SUCCESS: "Item updated successfully",
  DELETE_SUCCESS: "Item deleted successfully",
  
  // Actions
  APPROVE_SUCCESS: "Item approved successfully",
  REJECT_SUCCESS: "Item rejected successfully",
  SUBMIT_SUCCESS: "Submitted successfully",
  
  // Generic
  SAVED_SUCCESS: "Changes saved successfully",
  SENT_SUCCESS: "Sent successfully",
} as const;

// ============================================================
// UI CONSTANTS
// ============================================================
export const UI = {
  // Breakpoints
  BREAKPOINTS: {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280,
    "2XL": 1536,
  },
  
  // Z-Index Layers
  Z_INDEX: {
    DROPDOWN: 1000,
    STICKY: 1020,
    FIXED: 1030,
    MODAL_BACKDROP: 1040,
    MODAL: 1050,
    POPOVER: 1060,
    TOOLTIP: 1070,
    TOAST: 1080,
  },
  
  // Spacing
  SPACING: {
    XS: "0.25rem",
    SM: "0.5rem",
    MD: "1rem",
    LG: "1.5rem",
    XL: "2rem",
    "2XL": "3rem",
  },
  
  // Border Radius
  RADIUS: {
    SM: "0.25rem",
    MD: "0.5rem",
    LG: "0.75rem",
    XL: "1rem",
    "2XL": "1.5rem",
    FULL: "9999px",
  },
  
  // Shadows
  SHADOWS: {
    SM: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    MD: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
    LG: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
    XL: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
    "2XL": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  },
  
  // Transitions
  TRANSITIONS: {
    FAST: "150ms",
    NORMAL: "300ms",
    SLOW: "500ms",
  },
} as const;

// ============================================================
// CHART CONFIGURATIONS
// ============================================================
export const CHART_CONFIG = {
  COLORS: {
    PRIMARY: "#3b82f6",
    SECONDARY: "#8b5cf6",
    SUCCESS: "#10b981",
    WARNING: "#f59e0b",
    ERROR: "#ef4444",
    INFO: "#06b6d4",
  },
  
  ANIMATION_DURATION: 800,
  GRID_COLOR: "rgba(148, 163, 184, 0.1)",
  TOOLTIP_BG: "rgba(15, 23, 42, 0.95)",
} as const;

// ============================================================
// TABLE CONFIGURATIONS
// ============================================================
export const TABLE_CONFIG = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
  MAX_PAGE_SIZE: 100,
  MIN_SEARCH_LENGTH: 2,
} as const;

// ============================================================
// FORM CONFIGURATIONS
// ============================================================
export const FORM_CONFIG = {
  AUTOSAVE_DELAY: 1000,
  VALIDATION_DELAY: 300,
  SUBMIT_TIMEOUT: 10000,
} as const;

// ============================================================
// CACHE CONFIGURATIONS
// ============================================================
export const CACHE_CONFIG = {
  STATS_TTL: 60000, // 1 minute
  USERS_TTL: 300000, // 5 minutes
  REVIEWS_TTL: 300000, // 5 minutes
  SERVICES_TTL: 60000, // 1 minute
} as const;

// ============================================================
// EXPORT ALL
// ============================================================
export const DASHBOARD_CONSTANTS = {
  CONFIG: DASHBOARD_CONFIG,
  API: API_ENDPOINTS,
  STATUS: {
    SERVICE: SERVICE_STATUS,
    REVIEW: REVIEW_STATUS,
  },
  ROLES: USER_ROLES,
  PRIORITY: PRIORITY_LEVELS,
  DEVICES: DEVICE_TYPES,
  NOTIFICATIONS: NOTIFICATION_TYPES,
  SORT: SORT_OPTIONS,
  DATES: DATE_FORMATS,
  UPLOAD: FILE_UPLOAD,
  VALIDATION,
  MESSAGES: {
    ERROR: ERROR_MESSAGES,
    SUCCESS: SUCCESS_MESSAGES,
  },
  UI,
  CHART: CHART_CONFIG,
  TABLE: TABLE_CONFIG,
  FORM: FORM_CONFIG,
  CACHE: CACHE_CONFIG,
} as const;