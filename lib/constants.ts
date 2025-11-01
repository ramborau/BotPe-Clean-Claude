/**
 * Application-wide constants
 */

// Brand colors
export const BRAND_COLORS = {
  primary: "#00c307",
  primaryDark: "#00a006",
  secondary: "#64748b",
  accent: "#f97316",
} as const;

// Subscription plans
export const SUBSCRIPTION_PLANS = {
  STARTER: {
    name: "Starter",
    price: { INR: 3999, USD: 49, AED: 179 },
    features: {
      stores: 1,
      orders: 500,
      storage: "5GB",
      support: "Email",
    },
  },
  GROWTH: {
    name: "Growth",
    price: { INR: 7999, USD: 99, AED: 359 },
    features: {
      stores: 3,
      orders: 2000,
      storage: "25GB",
      support: "Priority",
    },
  },
  SCALE: {
    name: "Scale",
    price: { INR: 15999, USD: 199, AED: 729 },
    features: {
      stores: 10,
      orders: "unlimited",
      storage: "100GB",
      support: "24/7 Priority",
    },
  },
  ENTERPRISE: {
    name: "Enterprise",
    price: { INR: 32999, USD: 399, AED: 1459 },
    features: {
      stores: "unlimited",
      orders: "unlimited",
      storage: "unlimited",
      support: "Dedicated",
    },
  },
} as const;

// Order statuses with display labels
export const ORDER_STATUSES = {
  PENDING: { label: "Pending", color: "secondary" },
  PROCESSING: { label: "Processing", color: "warning" },
  READY: { label: "Ready", color: "success" },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", color: "primary" },
  DELIVERED: { label: "Delivered", color: "success" },
  COMPLETED: { label: "Completed", color: "success" },
  CANCELLED: { label: "Cancelled", color: "destructive" },
} as const;

// Payment statuses
export const PAYMENT_STATUSES = {
  PENDING: { label: "Pending", color: "secondary" },
  PROCESSING: { label: "Processing", color: "warning" },
  COMPLETED: { label: "Completed", color: "success" },
  FAILED: { label: "Failed", color: "destructive" },
  REFUNDED: { label: "Refunded", color: "warning" },
} as const;

// Payment methods
export const PAYMENT_METHODS = {
  CASH: { label: "Cash", icon: "💵" },
  CARD: { label: "Card", icon: "💳" },
  UPI: { label: "UPI", icon: "📱" },
  WALLET: { label: "Wallet", icon: "👛" },
  BANK_TRANSFER: { label: "Bank Transfer", icon: "🏦" },
} as const;

// User roles with permissions
export const USER_ROLES = {
  OWNER: { label: "Owner", level: 5 },
  ADMIN: { label: "Admin", level: 4 },
  STAFF: { label: "Staff", level: 3 },
  ACCOUNTANT: { label: "Accountant", level: 2 },
  DELIVERY_DRIVER: { label: "Delivery Driver", level: 1 },
  VIEWER: { label: "Viewer", level: 0 },
} as const;

// Service categories
export const SERVICE_CATEGORIES = {
  LAUNDRY: { label: "Laundry", icon: "👕" },
  DRY_CLEANING: { label: "Dry Cleaning", icon: "🧥" },
  IRONING: { label: "Ironing", icon: "🪮" },
  ALTERATIONS: { label: "Alterations", icon: "✂️" },
  SPECIAL: { label: "Special Service", icon: "⭐" },
} as const;

// Delivery statuses
export const DELIVERY_STATUSES = {
  PENDING: { label: "Pending", color: "secondary" },
  ASSIGNED: { label: "Assigned", color: "primary" },
  PICKED_UP: { label: "Picked Up", color: "warning" },
  IN_TRANSIT: { label: "In Transit", color: "primary" },
  DELIVERED: { label: "Delivered", color: "success" },
  FAILED: { label: "Failed", color: "destructive" },
} as const;

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
} as const;

// Date formats
export const DATE_FORMATS = {
  short: "MMM dd, yyyy",
  long: "MMMM dd, yyyy",
  full: "EEEE, MMMM dd, yyyy",
  time: "HH:mm",
  datetime: "MMM dd, yyyy HH:mm",
} as const;

// File upload limits
export const UPLOAD_LIMITS = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedImageTypes: ["image/jpeg", "image/png", "image/webp"],
  allowedDocumentTypes: ["application/pdf"],
} as const;

// App metadata
export const APP_METADATA = {
  name: "BotPe Clean",
  description: "Complete SaaS platform for laundry business management",
  version: "0.1.0",
  author: "BotPe Team",
  website: "https://botpeclean.com",
  support: "support@botpeclean.com",
} as const;
