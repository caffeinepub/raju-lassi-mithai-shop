import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
  Store,
  Tag,
} from "lucide-react";
import { RequireAdmin } from "../../components/RequireAdmin";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";

const NAV = [
  { label: "Dashboard", href: "/admin" as const, exact: true },
  { label: "Orders", href: "/admin/orders" as const, exact: false },
  { label: "Products", href: "/admin/products" as const, exact: false },
  { label: "Categories", href: "/admin/categories" as const, exact: false },
];

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Dashboard: LayoutDashboard,
  Orders: ShoppingBag,
  Products: Package,
  Categories: Tag,
};

export function AdminLayout() {
  const { clear } = useInternetIdentity();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <RequireAdmin>
      <div className="flex min-h-screen bg-background">
        <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shrink-0">
          <div className="p-6 flex items-center gap-3 border-b border-sidebar-border">
            <div className="w-10 h-10 rounded-full bg-sidebar-primary flex items-center justify-center">
              <Store className="w-5 h-5 text-sidebar-primary-foreground" />
            </div>
            <div>
              <div className="font-display font-bold text-sm">Raju Lassi</div>
              <div className="text-xs text-sidebar-foreground/60">
                Admin Panel
              </div>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {NAV.map(({ label, href, exact }) => {
              const Icon = ICONS[label];
              const isActive = exact
                ? pathname === href
                : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  to={href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-sidebar-accent text-sidebar-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"}`}
                  data-ocid={`admin.${label.toLowerCase()}.link`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-sidebar-border">
            <button
              type="button"
              onClick={clear}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 w-full transition-colors"
              data-ocid="admin.logout.button"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </aside>
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </RequireAdmin>
  );
}
