/**
 * Tenant isolation middleware
 * Ensures all database queries are scoped to the current user's tenant
 */

import { getCurrentUser } from "@/lib/auth/session";
import type { User } from "@prisma/client";

/**
 * Execute callback with tenant context
 * Ensures queries are automatically scoped to the user's tenant
 */
export async function withTenant<T>(
  callback: (tenantId: string, user: User) => Promise<T>
): Promise<T> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized - Please log in");
  }

  if (!user.tenantId) {
    throw new Error("User not associated with any tenant");
  }

  // Execute callback with tenant context
  return callback(user.tenantId, user);
}

/**
 * Execute callback with optional tenant context
 * Returns null if not authenticated
 */
export async function withOptionalTenant<T>(
  callback: (tenantId: string | null, user: User | null) => Promise<T>
): Promise<T> {
  const user = await getCurrentUser();

  if (!user) {
    return callback(null, null);
  }

  return callback(user.tenantId, user);
}

/**
 * Get current tenant ID
 * Throws error if not authenticated
 */
export async function getCurrentTenantId(): Promise<string> {
  const user = await getCurrentUser();

  if (!user || !user.tenantId) {
    throw new Error("Unauthorized - No tenant context");
  }

  return user.tenantId;
}
