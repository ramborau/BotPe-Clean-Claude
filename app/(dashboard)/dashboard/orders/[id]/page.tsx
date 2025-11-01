/**
 * Order Detail Page
 */

import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Phone, Mail, MapPin, Package, DollarSign } from "lucide-react";
import Link from "next/link";

export default async function OrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const order = await prisma.order.findFirst({
    where: {
      id: params.id,
      tenantId: user.tenantId,
    },
    include: {
      customer: true,
      store: true,
      user: true,
      items: {
        include: {
          service: true,
        },
      },
      payments: true,
      delivery: {
        include: {
          driver: true,
        },
      },
    },
  });

  if (!order) {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-700";
      case "PROCESSING":
        return "bg-blue-100 text-blue-700";
      case "READY":
        return "bg-purple-100 text-purple-700";
      case "CANCELLED":
        return "bg-red-100 text-red-700";
      default:
        return "bg-orange-100 text-orange-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/orders">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{order.orderNumber}</h1>
            <p className="text-muted-foreground mt-1">
              Created {formatDate(order.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={getStatusColor(order.status)} className="text-sm px-3 py-1">
            {order.status}
          </Badge>
          <Badge
            variant={order.paymentStatus === "PAID" ? "default" : "secondary"}
            className="text-sm px-3 py-1"
          >
            {order.paymentStatus}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Order Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-semibold">{item.service.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.service.category} • {formatCurrency(Number(item.unitPrice))} per {item.service.unit}
                      </p>
                      {item.notes && (
                        <p className="text-sm text-muted-foreground mt-1">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {formatCurrency(Number(item.total))}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="mt-6 pt-4 border-t border-border space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(Number(order.subtotal))}</span>
                </div>
                {Number(order.tax) > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span>{formatCurrency(Number(order.tax))}</span>
                  </div>
                )}
                {Number(order.discount) > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-{formatCurrency(Number(order.discount))}</span>
                  </div>
                )}
                {Number(order.deliveryCharge) > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Charge</span>
                    <span>{formatCurrency(Number(order.deliveryCharge))}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary">
                    {formatCurrency(Number(order.total))}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payments */}
          {order.payments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Payment History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {order.payments.map((payment) => (
                    <div
                      key={payment.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div>
                        <p className="font-semibold">
                          {formatCurrency(Number(payment.amount))}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {payment.method} • {payment.paidAt ? formatDate(payment.paidAt) : "Pending"}
                        </p>
                      </div>
                      <Badge
                        variant={
                          payment.status === "COMPLETED" ? "default" : "secondary"
                        }
                      >
                        {payment.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-semibold text-lg">{order.customer.name}</p>
              </div>
              {order.customer.phone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{order.customer.phone}</span>
                </div>
              )}
              {order.customer.email && (
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{order.customer.email}</span>
                </div>
              )}
              <Button variant="outline" className="w-full mt-2" asChild>
                <Link href={`/dashboard/customers/${order.customer.id}`}>
                  View Customer
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Store Info */}
          <Card>
            <CardHeader>
              <CardTitle>Store</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold">{order.store.name}</p>
              {order.store.phone && (
                <p className="text-sm text-muted-foreground mt-1">
                  {order.store.phone}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Delivery Info */}
          {order.delivery && (
            <Card>
              <CardHeader>
                <CardTitle>Delivery</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Badge variant="outline">{order.delivery.status}</Badge>
                {order.delivery.pickupAddress && (
                  <div>
                    <p className="text-sm font-medium mb-1">Pickup</p>
                    <div className="flex gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{order.delivery.pickupAddress}</span>
                    </div>
                  </div>
                )}
                {order.delivery.deliveryAddress && (
                  <div>
                    <p className="text-sm font-medium mb-1">Delivery</p>
                    <div className="flex gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{order.delivery.deliveryAddress}</span>
                    </div>
                  </div>
                )}
                {order.delivery.driver && (
                  <div className="pt-3 border-t">
                    <p className="text-sm font-medium">Driver</p>
                    <p className="text-sm text-muted-foreground">
                      {order.delivery.driver.name}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Dates */}
          <Card>
            <CardHeader>
              <CardTitle>Important Dates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {order.pickupDate && (
                <div>
                  <span className="text-muted-foreground">Pickup:</span>
                  <p className="font-medium">{formatDate(order.pickupDate)}</p>
                </div>
              )}
              {order.deliveryDate && (
                <div>
                  <span className="text-muted-foreground">Delivery:</span>
                  <p className="font-medium">{formatDate(order.deliveryDate)}</p>
                </div>
              )}
              {order.completedAt && (
                <div>
                  <span className="text-muted-foreground">Completed:</span>
                  <p className="font-medium">{formatDate(order.completedAt)}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
