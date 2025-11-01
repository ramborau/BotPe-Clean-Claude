/**
 * Core type definitions for BotPe Clean
 */

// User roles
export type UserRole =
  | "OWNER"
  | "ADMIN"
  | "STAFF"
  | "ACCOUNTANT"
  | "DELIVERY_DRIVER"
  | "VIEWER";

// Order status
export type OrderStatus =
  | "PENDING"
  | "PROCESSING"
  | "READY"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "COMPLETED"
  | "CANCELLED";

// Payment status
export type PaymentStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED"
  | "REFUNDED";

// Payment methods
export type PaymentMethod = "CASH" | "CARD" | "UPI" | "WALLET" | "BANK_TRANSFER";

// Subscription plans
export type SubscriptionPlan = "STARTER" | "GROWTH" | "SCALE" | "ENTERPRISE";

// Subscription status
export type SubscriptionStatus = "ACTIVE" | "PAST_DUE" | "CANCELLED" | "EXPIRED";

// Service categories
export type ServiceCategory =
  | "LAUNDRY"
  | "DRY_CLEANING"
  | "IRONING"
  | "ALTERATIONS"
  | "SPECIAL";

// Delivery status
export type DeliveryStatus =
  | "PENDING"
  | "ASSIGNED"
  | "PICKED_UP"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "FAILED";

// Currency codes
export type Currency = "INR" | "USD" | "AED";

// Notification types
export type NotificationType =
  | "ORDER_UPDATE"
  | "PAYMENT_RECEIVED"
  | "DELIVERY_UPDATE"
  | "SYSTEM_ALERT"
  | "PROMOTIONAL";

// User session
export interface UserSession {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  tenantId: string;
  storeId?: string;
  image?: string;
}

// API Response wrapper
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// Filter options
export interface DateFilter {
  startDate?: Date | string;
  endDate?: Date | string;
}

export interface StatusFilter {
  status?: OrderStatus | PaymentStatus | DeliveryStatus;
}

// Form validation helpers
export type FormErrors<T> = {
  [K in keyof T]?: string;
};

export type FormState<T> = {
  values: T;
  errors: FormErrors<T>;
  touched: Record<keyof T, boolean>;
  isSubmitting: boolean;
};
