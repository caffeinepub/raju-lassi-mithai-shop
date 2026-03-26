import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { CartProvider } from "./context/CartContext";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { HomePage } from "./pages/HomePage";
import { OrderConfirmationPage } from "./pages/OrderConfirmationPage";
import { ProductsPage } from "./pages/ProductsPage";
import { AdminCategories } from "./pages/admin/AdminCategories";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminOrders } from "./pages/admin/AdminOrders";
import { AdminProducts } from "./pages/admin/AdminProducts";

function ShopLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <CartProvider>
      <Outlet />
      <Toaster richColors />
    </CartProvider>
  ),
});

const shopLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "shop",
  component: ShopLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => shopLayoutRoute,
  path: "/",
  component: HomePage,
});

const productsRoute = createRoute({
  getParentRoute: () => shopLayoutRoute,
  path: "/products",
  component: ProductsPage,
});

const cartRoute = createRoute({
  getParentRoute: () => shopLayoutRoute,
  path: "/cart",
  component: CartPage,
});

const checkoutRoute = createRoute({
  getParentRoute: () => shopLayoutRoute,
  path: "/checkout",
  component: CheckoutPage,
});

const orderConfirmationRoute = createRoute({
  getParentRoute: () => shopLayoutRoute,
  path: "/order-confirmation/$orderId",
  component: OrderConfirmationPage,
});

const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/login",
  component: AdminLoginPage,
});

const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "adminLayout",
  path: "/admin",
  component: AdminLayout,
});

const adminIndexRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: AdminDashboard,
});

const adminOrdersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/orders",
  component: AdminOrders,
});

const adminProductsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/products",
  component: AdminProducts,
});

const adminCategoriesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/categories",
  component: AdminCategories,
});

const routeTree = rootRoute.addChildren([
  shopLayoutRoute.addChildren([
    indexRoute,
    productsRoute,
    cartRoute,
    checkoutRoute,
    orderConfirmationRoute,
  ]),
  adminLoginRoute,
  adminLayoutRoute.addChildren([
    adminIndexRoute,
    adminOrdersRoute,
    adminProductsRoute,
    adminCategoriesRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
