import { Button } from "@/components/ui/button";
import {
  Clock,
  DollarSign,
  Loader2,
  Package,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { useMemo } from "react";
import { toast } from "sonner";
import { OrderStatus } from "../../backend";
import {
  useAllOrders,
  useAllProducts,
  useSeedData,
} from "../../hooks/useQueries";
import { formatDate, formatPrice, orderStatusLabel } from "../../utils/format";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  preparing: "bg-blue-100 text-blue-800",
  outForDelivery: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export function AdminDashboard() {
  const { data: orders = [], isLoading: ordersLoading } = useAllOrders();
  const { data: products = [], isLoading: productsLoading } = useAllProducts();
  const seedData = useSeedData();

  const stats = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status !== OrderStatus.cancelled)
      .reduce(
        (sum, o) =>
          sum +
          o.items.reduce(
            (s, item) => s + Number(item.pricePaisa) * Number(item.quantity),
            0,
          ),
        0,
      );
    return {
      totalOrders: orders.length,
      totalRevenue,
      pendingOrders: orders.filter((o) => o.status === OrderStatus.pending)
        .length,
      totalProducts: products.length,
    };
  }, [orders, products]);

  const recentOrders = useMemo(
    () =>
      [...orders]
        .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
        .slice(0, 10),
    [orders],
  );

  const handleSeed = async () => {
    try {
      await seedData.mutateAsync();
      toast.success("Sample data added!");
    } catch {
      toast.error("Failed to seed data");
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Dashboard
          </h1>
          <p className="text-muted-foreground">Welcome back, Admin</p>
        </div>
        <Button
          onClick={handleSeed}
          disabled={seedData.isPending}
          className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full"
          data-ocid="admin.primary_button"
        >
          {seedData.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : (
            <Zap className="w-4 h-4 mr-2" />
          )}
          Seed Sample Data
        </Button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Total Orders",
            value: stats.totalOrders,
            icon: ShoppingBag,
            color: "text-primary",
          },
          {
            label: "Revenue",
            value: `₹${(stats.totalRevenue / 100).toFixed(0)}`,
            icon: DollarSign,
            color: "text-green-600",
          },
          {
            label: "Pending Orders",
            value: stats.pendingOrders,
            icon: Clock,
            color: "text-amber-600",
          },
          {
            label: "Products",
            value: stats.totalProducts,
            icon: Package,
            color: "text-blue-600",
          },
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="bg-card rounded-xl shadow-card border border-border p-5"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{label}</span>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="font-display font-bold text-2xl text-foreground">
              {ordersLoading || productsLoading ? "—" : value}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-card rounded-xl shadow-card border border-border">
        <div className="p-5 border-b border-border">
          <h2 className="font-display font-semibold text-lg text-foreground">
            Recent Orders
          </h2>
        </div>
        {ordersLoading ? (
          <div
            className="flex justify-center py-12"
            data-ocid="admin.loading_state"
          >
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : recentOrders.length === 0 ? (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="admin.empty_state"
          >
            No orders yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {[
                    "Order ID",
                    "Customer",
                    "Items",
                    "Total",
                    "Status",
                    "Date",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3 text-muted-foreground font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr
                    key={order.id.toString()}
                    className="border-b border-border last:border-0 hover:bg-muted/30"
                    data-ocid={`admin.order.item.${i + 1}`}
                  >
                    <td className="px-5 py-3 font-mono text-xs text-primary">
                      #{order.id.toString()}
                    </td>
                    <td className="px-5 py-3 font-medium">
                      {order.customerName}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {order.items.length} item(s)
                    </td>
                    <td className="px-5 py-3 font-semibold">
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
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[order.status] ?? ""}`}
                      >
                        {orderStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground text-xs">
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
