/**
 * Service Detail Page
 */

import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { ArrowLeft, Clock, Package, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function ServiceDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const service = await prisma.service.findFirst({
    where: {
      id: params.id,
      tenantId: user.tenantId,
    },
    include: {
      _count: {
        select: {
          orderItems: true,
        },
      },
    },
  });

  if (!service) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/services">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{service.name}</h1>
            <p className="text-muted-foreground mt-1">
              {service.category.replace("_", " ")}
            </p>
          </div>
        </div>
        <Badge variant={service.isActive ? "default" : "secondary"}>
          {service.isActive ? "Active" : "Inactive"}
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Base Price
            </CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              {formatCurrency(Number(service.basePrice))}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              per {service.unit}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Turnaround Time
            </CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {service.turnaround} {service.turnaround === 1 ? "day" : "days"}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Times Ordered
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {service._count.orderItems}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Service Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Service Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {service.description && (
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-semibold">{service.category.replace("_", " ")}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Unit Type</p>
                  <p className="font-semibold">{service.unit}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Base Price</p>
                  <p className="font-semibold text-primary">
                    {formatCurrency(Number(service.basePrice))} / {service.unit}
                  </p>
                </div>
                {service.minPrice && (
                  <div>
                    <p className="text-sm text-muted-foreground">Minimum Price</p>
                    <p className="font-semibold">
                      {formatCurrency(Number(service.minPrice))}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Turnaround Time</p>
                  <p className="font-semibold">
                    {service.turnaround} {service.turnaround === 1 ? "day" : "days"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge variant={service.isActive ? "default" : "secondary"}>
                    {service.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full">
                Edit Service
              </Button>
              <Button
                variant={service.isActive ? "outline" : "default"}
                className="w-full"
              >
                {service.isActive ? "Deactivate" : "Activate"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
