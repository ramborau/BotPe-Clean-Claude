/**
 * Orders List Page
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function OrdersPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  // Fetch all orders for the tenant
  const orders = await prisma.order.findMany({
    where: { tenantId: user.tenantId },
    include: {
      customer: true,
      store: true,
      items: {
        include: {
          service: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "PROCESSING":
        return "bg-blue-100 text-blue-700";
      case "READY":
        return "bg-purple-100 text-purple-700";
      case "OUT_FOR_DELIVERY":
        return "bg-indigo-100 text-indigo-700";
      case "DELIVERED":
        return "bg-emerald-100 text-emerald-700";
      case "CANCELLED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-orange-100 text-orange-700";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "PAID":
        return "bg-green-100 text-green-700";
      case "PARTIAL":
        return "bg-yellow-100 text-yellow-700";
      case "REFUNDED":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Orders</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track all your orders
          </p>
        </div>
        <Button asChild>
          <Link href="/dashboard/orders/new">
            <Plus className="w-4 h-4 mr-2" />
            New Order
          </Link>
        </Button>
      </div>

      {/* Orders List */}
      <Card>
        <CardHeader>
          <CardTitle>All Orders ({orders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                No orders found. Create your first order to get started!
              </p>
              <Button asChild>
                <Link href="/dashboard/orders/new">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Order
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Link
                        href={`/dashboard/orders/${order.id}`}
                        className="font-semibold text-lg hover:text-primary"
                      >
                        {order.orderNumber}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {order.customer.name} • {order.store.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">
                        {formatCurrency(Number(order.total))}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                    <Badge className={getPaymentStatusColor(order.paymentStatus)}>
                      {order.paymentStatus}
                    </Badge>
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <span className="font-medium">{order.items.length} items:</span>{" "}
                    {order.items.slice(0, 3).map((item, index) => (
                      <span key={item.id}>
                        {item.service.name} ({item.quantity})
                        {index < Math.min(order.items.length - 1, 2) && ", "}
                      </span>
                    ))}
                    {order.items.length > 3 && ` +${order.items.length - 3} more`}
                  </div>

                  {order.deliveryDate && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Delivery: {formatDate(order.deliveryDate)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
