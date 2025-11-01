/**
 * Session management utilities
 */

import { cookies } from "next/headers";
import { cache } from "react";
import { verify } from "jsonwebtoken";
import prisma from "@/lib/db/prisma";
import type { User } from "@prisma/client";

const JWT_SECRET = process.env.BETTER_AUTH_SECRET || "your-secret-key-change-in-production";

interface SessionPayload {
  userId: string;
  email: string;
  tenantId: string;
  role: string;
}

/**
 * Get current session (server-side only)
 * Cached to avoid multiple database calls per request
 */
export const getSession = cache(async () => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session-token")?.value;

  if (!sessionToken) {
    return null;
  }

  try {
    // Verify JWT token
    const payload = verify(sessionToken, JWT_SECRET) as SessionPayload;

    // Check if session exists in database and is not expired
    const session = await prisma.session.findFirst({
      where: {
        token: sessionToken,
        expiresAt: { gt: new Date() },
      },
      include: {
        user: true,
      },
    });

    if (!session) {
      return null;
    }

    return {
      user: payload,
      token: sessionToken,
      expiresAt: session.expiresAt,
    };
  } catch (error) {
    console.error("Failed to get session:", error);
    return null;
  }
});

/**
 * Get current user with full details
 */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const session = await getSession();

  if (!session?.user?.userId) {
    return null;
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.user.userId },
    });

    return user;
  } catch (error) {
    console.error("Failed to get current user:", error);
    return null;
  }
});

/**
 * Require authentication (throw error if not authenticated)
 */
export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized - Please log in");
  }

  return session;
}

/**
 * Require specific role
 */
export async function requireRole(
  allowedRoles: string[]
): Promise<User> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized - Please log in");
  }

  if (!allowedRoles.includes(user.role)) {
    throw new Error("Forbidden - Insufficient permissions");
  }

  return user;
}
