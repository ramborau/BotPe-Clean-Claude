"use server";

/**
 * Service Server Actions
 */

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";

const serviceSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().optional().or(z.literal("")),
  category: z.enum(["LAUNDRY", "DRY_CLEANING", "IRONING", "ALTERATIONS", "SPECIAL"]),
  unit: z.enum(["PIECE", "KG", "SET"]),
  basePrice: z.number().positive("Base price must be greater than 0"),
  minPrice: z.number().optional(),
  turnaround: z.number().int().positive("Turnaround must be at least 1 day"),
  isActive: z.boolean().default(true),
});

export async function createService(input: unknown) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const data = serviceSchema.parse(input);

    const service = await prisma.service.create({
      data: {
        tenantId: user.tenantId,
        name: data.name,
        description: data.description || null,
        category: data.category,
        unit: data.unit,
        basePrice: data.basePrice,
        minPrice: data.minPrice || null,
        turnaround: data.turnaround,
        isActive: data.isActive,
      },
    });

    revalidatePath("/dashboard/services");
    return { success: true, service };
  } catch (error) {
    console.error("Create service error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to create service" };
  }
}

export async function updateService(id: string, input: unknown) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const data = serviceSchema.parse(input);

    const service = await prisma.service.updateMany({
      where: {
        id,
        tenantId: user.tenantId,
      },
      data: {
        name: data.name,
        description: data.description || null,
        category: data.category,
        unit: data.unit,
        basePrice: data.basePrice,
        minPrice: data.minPrice || null,
        turnaround: data.turnaround,
        isActive: data.isActive,
      },
    });

    if (service.count === 0) {
      return { success: false, error: "Service not found" };
    }

    revalidatePath("/dashboard/services");
    revalidatePath(`/dashboard/services/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Update service error:", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: error.errors[0].message };
    }
    return { success: false, error: "Failed to update service" };
  }
}

export async function toggleServiceStatus(id: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    const service = await prisma.service.findFirst({
      where: { id, tenantId: user.tenantId },
    });

    if (!service) {
      return { success: false, error: "Service not found" };
    }

    await prisma.service.update({
      where: { id },
      data: { isActive: !service.isActive },
    });

    revalidatePath("/dashboard/services");
    revalidatePath(`/dashboard/services/${id}`);
    return { success: true };
  } catch (error) {
    console.error("Toggle service status error:", error);
    return { success: false, error: "Failed to update service status" };
  }
}

export async function deleteService(id: string) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Unauthorized" };
    }

    await prisma.service.deleteMany({
      where: {
        id,
        tenantId: user.tenantId,
      },
    });

    revalidatePath("/dashboard/services");
    return { success: true };
  } catch (error) {
    console.error("Delete service error:", error);
    return { success: false, error: "Failed to delete service" };
  }
}
