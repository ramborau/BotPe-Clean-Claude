/**
 * Better Auth API Route
 * Handles all authentication endpoints
 */

import { auth } from "@/lib/auth/auth";

export const { GET, POST } = auth.handler;
