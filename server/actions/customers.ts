"use server";

/**
 * Customer Server Actions
 */

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";

const customerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  whatsapp: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  city: z.string().optional().or(z.literal("")),
  pincode: z.string().optional().or(z.literal("")),
  notes: z.string().optional().or(z.literal("")),
});

export async function createCustomer(input: unknown) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const data = customerSchema.parse(input);

    const customer = await prisma.customer.create({
      data: {
        tenantId: user.tenantId,
        name: data.name,
        email: data.email || null,
        phone: data.phone,
        whatsapp: data.whatsapp || null,
        address: data.address || null,
        city: data.city || null,
        pincode: data.pincode || null,
        notes: data.notes || null,
        status: "ACTIVE",
      },
    });

    revalidatePath("/dashboard/customers");
    return { success: true, customer };
  } catch (error) {
    console.error("Create customer error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to create customer" };
  }
}

export async function updateCustomer(id: string, input: unknown) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const data = customerSchema.parse(input);

    const customer = await prisma.customer.updateMany({
      where: {
        id,
        tenantId: user.tenantId,
      },
      data: {
        name: data.name,
        email: data.email || null,
        phone: data.phone,
        whatsapp: data.whatsapp || null,
        address: data.address || null,
        city: data.city || null,
        pincode: data.pincode || null,
        notes: data.notes || null,
      },
    });

    if (customer.count === 0) {
      return { success: false, error: "Customer not found" };
    }

    revalidatePath("/dashboard/customers");
    revalidatePath(`/dashboard/customers/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Update customer error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to update customer" };
  }
}

export async function deleteCustomer(id: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    await prisma.customer.deleteMany({
      where: {
        id,
        tenantId: user.tenantId,
      },
    });

    revalidatePath("/dashboard/customers");
    return { success: true };
  } catch (error) {
    console.error("Delete customer error:", error);
    return { success: false, error: "Failed to delete customer" };
  }
}
