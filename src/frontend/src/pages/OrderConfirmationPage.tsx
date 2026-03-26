import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import { CheckCircle2, Home, Loader2, Package } from "lucide-react";
import { motion } from "motion/react";
import { useOrder } from "../hooks/useQueries";
import { formatDate, formatPrice, orderStatusLabel } from "../utils/format";

export function OrderConfirmationPage() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };
  const orderIdBigInt = orderId ? BigInt(orderId) : null;
  const { data: order, isLoading } = useOrder(orderIdBigInt);

  if (isLoading)
    return (
      <main
        className="flex justify-center items-center min-h-[60vh]"
        data-ocid="order.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </main>
    );

  return (
    <main className="max-w-2xl mx-auto px-4 py-16 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-4" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="font-display font-bold text-3xl text-secondary-foreground mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your order. We&apos;ll start preparing it right away!
        </p>
        <div className="bg-card rounded-2xl shadow-card border border-border p-6 text-left mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-5 h-5 text-primary" />
            <span className="font-semibold text-secondary-foreground">
              Order Details
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-mono font-semibold text-primary">
                #{orderId}
              </span>
            </div>
            {order && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer</span>
                  <span className="font-medium">{order.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium">{order.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-medium capitalize">
                    {order.deliveryType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="font-medium text-amber-600">
                    {orderStatusLabel(order.status)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-medium">
                    {formatDate(order.createdAt)}
                  </span>
                </div>
                {order.items.length > 0 && (
                  <div className="pt-3 border-t border-border mt-3">
                    <div className="font-semibold text-secondary-foreground mb-2">
                      Items
                    </div>
                    {order.items.map((item) => (
                      <div
                        key={`${item.productId}-${item.name}`}
                        className="flex justify-between"
                      >
                        <span className="text-muted-foreground">
                          {item.name} × {Number(item.quantity)}
                        </span>
                        <span>
                          {formatPrice(
                            BigInt(
                              Math.round(
                                Number(item.pricePaisa) * Number(item.quantity),
                              ),
                            ),
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <div className="font-semibold text-amber-800">
            ⏱ Estimated Delivery: 30–45 minutes
          </div>
          <p className="text-sm text-amber-700 mt-1">
            Our team will call you before delivery
          </p>
        </div>
        <Link to="/">
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
            data-ocid="order.primary_button"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </main>
  );
}
