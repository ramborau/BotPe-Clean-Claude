/**
 * Services List Page
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";
import { formatCurrency } from "@/lib/utils";
import { Plus, Shirt, Package } from "lucide-react";
import Link from "next/link";

export default async function ServicesPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  // Fetch all services
  const services = await prisma.service.findMany({
    where: { tenantId: user.tenantId },
    orderBy: { category: "asc" },
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "LAUNDRY":
      case "DRY_CLEANING":
        return Shirt;
      default:
        return Package;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "LAUNDRY":
        return "bg-blue-100 text-blue-700";
      case "DRY_CLEANING":
        return "bg-purple-100 text-purple-700";
      case "IRONING":
        return "bg-orange-100 text-orange-700";
      case "ALTERATIONS":
        return "bg-pink-100 text-pink-700";
      case "SPECIAL":
        return "bg-indigo-100 text-indigo-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Services</h1>
          <p className="text-muted-foreground mt-1">
            Manage your service offerings and pricing
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/services/new">
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </Link>
        </Button>
      </div>

      {/* Services List */}
      <Card>
        <CardHeader>
          <CardTitle>All Services ({services.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {services.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                No services found. Add your first service to get started!
              </p>
              <Button asChild>
                <Link href="/dashboard/services/new">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Service
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => {
                const Icon = getCategoryIcon(service.category);

                return (
                  <Link
                    key={service.id}
                    href={`/dashboard/services/${service.id}`}
                    className="p-4 border border-border rounded-lg hover:bg-muted/50 hover:border-primary transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {service.name}
                          </h3>
                          <Badge
                            className={`${getCategoryColor(service.category)} mt-1`}
                          >
                            {service.category.replace("_", " ")}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {service.description && (
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {service.description}
                      </p>
                    )}

                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Price</p>
                          <p className="font-bold text-lg text-primary">
                            {formatCurrency(Number(service.basePrice))} / {service.unit}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Turnaround</p>
                          <p className="font-semibold">{service.turnaround} days</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <Badge
                        variant={service.isActive ? "default" : "secondary"}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
