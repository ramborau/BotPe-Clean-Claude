/**
 * Signup API Route
 */

import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db/prisma";
import { sign } from "jsonwebtoken";

const JWT_SECRET = process.env.BETTER_AUTH_SECRET || "your-secret-key-change-in-production";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { businessName, name, email, phone, password } = body;

    if (!businessName || !name || !email || !phone || !password) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "Email already registered" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create tenant slug from business name
    const slug = businessName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    // Check if slug already exists
    const existingTenant = await prisma.tenant.findUnique({
      where: { slug },
    });

    if (existingTenant) {
      // Add random suffix if slug exists
      const randomSuffix = Math.random().toString(36).substring(2, 7);
      var finalSlug = `${slug}-${randomSuffix}`;
    } else {
      var finalSlug = slug;
    }

    // Create tenant and user in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create tenant
      const tenant = await tx.tenant.create({
        data: {
          name: businessName,
          slug: finalSlug,
          email: email,
          phone: phone,
          currency: "INR",
          status: "ACTIVE",
        },
      });

      // Create subscription (trial)
      const trialEndsAt = new Date();
      trialEndsAt.setDate(trialEndsAt.getDate() + 14); // 14-day trial

      await tx.subscription.create({
        data: {
          tenantId: tenant.id,
          plan: "STARTER",
          status: "ACTIVE",
          currentPeriodStart: new Date(),
          currentPeriodEnd: trialEndsAt,
          trialEndsAt,
        },
      });

      // Create owner user
      const user = await tx.user.create({
        data: {
          tenantId: tenant.id,
          email,
          emailVerified: false,
          password: hashedPassword,
          name,
          phone,
          role: "OWNER",
          status: "ACTIVE",
        },
      });

      // Create default store
      await tx.store.create({
        data: {
          tenantId: tenant.id,
          name: "Main Store",
          slug: "main-store",
          phone: phone,
          email: email,
          status: "ACTIVE",
        },
      });

      return { tenant, user };
    });

    // Create session token
    const sessionToken = sign(
      {
        userId: result.user.id,
        email: result.user.email,
        tenantId: result.user.tenantId,
        role: result.user.role,
      },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Create session in database
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await prisma.session.create({
      data: {
        userId: result.user.id,
        token: sessionToken,
        expiresAt,
      },
    });

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set("session-token", sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return NextResponse.json({
      success: true,
      message: "Account created successfully",
      user: {
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        role: result.user.role,
        tenantId: result.user.tenantId,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred during signup" },
      { status: 500 }
    );
  }
}
