/**
 * Role-based access control (RBAC) permissions
 */

import type { User } from "@prisma/client";

export type Permission =
  // Order permissions
  | "orders.read"
  | "orders.create"
  | "orders.update"
  | "orders.delete"
  | "orders.cancel"
  // Customer permissions
  | "customers.read"
  | "customers.create"
  | "customers.update"
  | "customers.delete"
  // Service permissions
  | "services.read"
  | "services.create"
  | "services.update"
  | "services.delete"
  // Payment permissions
  | "payments.read"
  | "payments.create"
  | "payments.refund"
  // Delivery permissions
  | "deliveries.read"
  | "deliveries.assign"
  | "deliveries.update"
  // Staff permissions
  | "staff.read"
  | "staff.create"
  | "staff.update"
  | "staff.delete"
  // Store permissions
  | "stores.read"
  | "stores.create"
  | "stores.update"
  | "stores.delete"
  // Reports permissions
  | "reports.view"
  | "reports.export"
  // Settings permissions
  | "settings.read"
  | "settings.update"
  // Billing permissions
  | "billing.read"
  | "billing.manage";

/**
 * Permission matrix by role
 */
const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  OWNER: [
    // Full access to everything
    "orders.read",
    "orders.create",
    "orders.update",
    "orders.delete",
    "orders.cancel",
    "customers.read",
    "customers.create",
    "customers.update",
    "customers.delete",
    "services.read",
    "services.create",
    "services.update",
    "services.delete",
    "payments.read",
    "payments.create",
    "payments.refund",
    "deliveries.read",
    "deliveries.assign",
    "deliveries.update",
    "staff.read",
    "staff.create",
    "staff.update",
    "staff.delete",
    "stores.read",
    "stores.create",
    "stores.update",
    "stores.delete",
    "reports.view",
    "reports.export",
    "settings.read",
    "settings.update",
    "billing.read",
    "billing.manage",
  ],
  ADMIN: [
    // Most permissions except billing and store deletion
    "orders.read",
    "orders.create",
    "orders.update",
    "orders.delete",
    "orders.cancel",
    "customers.read",
    "customers.create",
    "customers.update",
    "customers.delete",
    "services.read",
    "services.create",
    "services.update",
    "services.delete",
    "payments.read",
    "payments.create",
    "payments.refund",
    "deliveries.read",
    "deliveries.assign",
    "deliveries.update",
    "staff.read",
    "staff.create",
    "staff.update",
    "stores.read",
    "stores.update",
    "reports.view",
    "reports.export",
    "settings.read",
    "settings.update",
  ],
  STAFF: [
    // Order and customer management
    "orders.read",
    "orders.create",
    "orders.update",
    "customers.read",
    "customers.create",
    "customers.update",
    "services.read",
    "payments.read",
    "payments.create",
    "deliveries.read",
    "staff.read",
    "stores.read",
  ],
  ACCOUNTANT: [
    // Financial operations
    "orders.read",
    "customers.read",
    "payments.read",
    "payments.create",
    "payments.refund",
    "reports.view",
    "reports.export",
    "billing.read",
  ],
  DELIVERY_DRIVER: [
    // Delivery operations only
    "deliveries.read",
    "deliveries.update",
    "orders.read", // Can view assigned orders
  ],
  VIEWER: [
    // Read-only access
    "orders.read",
    "customers.read",
    "services.read",
    "payments.read",
    "deliveries.read",
    "stores.read",
    "reports.view",
  ],
};

/**
 * Check if user has specific permission
 */
export function hasPermission(user: User, permission: Permission): boolean {
  const rolePermissions = ROLE_PERMISSIONS[user.role] || [];
  return rolePermissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
export function hasAnyPermission(
  user: User,
  permissions: Permission[]
): boolean {
  return permissions.some((permission) => hasPermission(user, permission));
}

/**
 * Check if user has all of the specified permissions
 */
export function hasAllPermissions(
  user: User,
  permissions: Permission[]
): boolean {
  return permissions.every((permission) => hasPermission(user, permission));
}

/**
 * Require permission (throw error if not authorized)
 */
export function requirePermission(user: User, permission: Permission): void {
  if (!hasPermission(user, permission)) {
    throw new Error(`Forbidden - Missing permission: ${permission}`);
  }
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(role: string): Permission[] {
  return ROLE_PERMISSIONS[role] || [];
}
