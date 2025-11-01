/**
 * Customers List Page
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";
import { Plus, Mail, Phone } from "lucide-react";
import Link from "next/link";

export default async function CustomersPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  // Fetch all customers with order counts
  const customers = await prisma.customer.findMany({
    where: { tenantId: user.tenantId },
    include: {
      _count: {
        select: { orders: true },
      },
      orders: {
        select: {
          total: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const customersWithStats = customers.map((customer) => ({
    ...customer,
    totalOrders: customer._count.orders,
    totalSpent: customer.orders.reduce(
      (sum, order) => sum + Number(order.total),
      0
    ),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Customers</h1>
          <p className="text-muted-foreground mt-1">
            Manage your customer relationships
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/customers/new">
            <Plus className="w-4 h-4 mr-2" />
            Add Customer
          </Link>
        </Button>
      </div>

      {/* Customers List */}
      <Card>
        <CardHeader>
          <CardTitle>All Customers ({customersWithStats.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {customersWithStats.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                No customers found. Add your first customer to get started!
              </p>
              <Button asChild>
                <Link href="/dashboard/customers/new">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Customer
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {customersWithStats.map((customer) => (
                <Link
                  key={customer.id}
                  href={`/dashboard/customers/${customer.id}`}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 hover:border-primary transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-lg">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {customer.name}
                        </h3>
                        <Badge
                          variant={
                            customer.status === "ACTIVE"
                              ? "default"
                              : "secondary"
                          }
                          className="mt-1"
                        >
                          {customer.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    {customer.email && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="w-4 h-4" />
                        <span className="truncate">{customer.email}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <span>{customer.phone}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Orders</span>
                      <span className="font-semibold">{customer.totalOrders}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className="text-muted-foreground">Total Spent</span>
                      <span className="font-semibold text-primary">
                        ₹{customer.totalSpent.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
