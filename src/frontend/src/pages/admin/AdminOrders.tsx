import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { OrderStatus } from "../../backend";
import { useAllOrders, useUpdateOrderStatus } from "../../hooks/useQueries";
import { formatDate, formatPrice, orderStatusLabel } from "../../utils/format";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  preparing: "bg-blue-100 text-blue-800",
  outForDelivery: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export function AdminOrders() {
  const { data: orders = [], isLoading } = useAllOrders();
  const updateStatus = useUpdateOrderStatus();
  const [filterStatus, setFilterStatus] = useState("all");

  const sorted = useMemo(() => {
    const filtered =
      filterStatus === "all"
        ? orders
        : orders.filter((o) => o.status === filterStatus);
    return [...filtered].sort(
      (a, b) => Number(b.createdAt) - Number(a.createdAt),
    );
  }, [orders, filterStatus]);

  const handleStatusChange = async (orderId: bigint, status: OrderStatus) => {
    try {
      await updateStatus.mutateAsync({ orderId, status });
      toast.success("Order status updated");
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Orders
          </h1>
          <p className="text-muted-foreground">{orders.length} total orders</p>
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-48" data-ocid="admin.orders.select">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Orders</SelectItem>
            {Object.values(OrderStatus).map((s) => (
              <SelectItem key={s} value={s}>
                {orderStatusLabel(s)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="bg-card rounded-xl shadow-card border border-border">
        {isLoading ? (
          <div
            className="flex justify-center py-16"
            data-ocid="admin.orders.loading_state"
          >
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin.orders.empty_state"
          >
            No orders found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Order",
                    "Customer",
                    "Phone",
                    "Items",
                    "Total",
                    "Type",
                    "Status",
                    "Date",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-muted-foreground font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((order, i) => (
                  <tr
                    key={order.id.toString()}
                    className="border-b border-border last:border-0 hover:bg-muted/30"
                    data-ocid={`admin.order.item.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-primary">
                      #{order.id.toString()}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {order.customerName}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {order.phone}
                    </td>
                    <td className="px-4 py-3">
                      <ul className="text-xs text-muted-foreground">
                        {order.items.map((item) => (
                          <li key={`${item.productId}-${item.name}`}>
                            {item.name} × {Number(item.quantity)}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {formatPrice(
                        order.items.reduce(
                          (s, item) =>
                            s +
                            BigInt(
                              Math.round(
                                Number(item.pricePaisa) * Number(item.quantity),
                              ),
                            ),
                          0n,
                        ),
                      )}
                    </td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">
                      {order.deliveryType}
                    </td>
                    <td className="px-4 py-3">
                      <Select
                        value={order.status}
                        onValueChange={(val) =>
                          handleStatusChange(order.id, val as OrderStatus)
                        }
                      >
                        <SelectTrigger
                          className="w-40 h-8"
                          data-ocid={`admin.order.select.${i + 1}`}
                        >
                          <SelectValue>
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[order.status] ?? ""}`}
                            >
                              {orderStatusLabel(order.status)}
                            </span>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(OrderStatus).map((s) => (
                            <SelectItem key={s} value={s}>
                              {orderStatusLabel(s)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">
                      {formatDate(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
