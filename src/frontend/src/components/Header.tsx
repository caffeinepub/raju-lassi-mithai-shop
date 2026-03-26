import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { ShoppingCart, Store, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function Header() {
  const { totalItems } = useCart();
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-50 bg-card shadow-xs border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0"
          data-ocid="header.link"
        >
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <Store className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="hidden sm:block">
            <div className="font-display font-bold text-sm leading-tight text-secondary-foreground">
              Raju Lassi &
            </div>
            <div className="font-display font-bold text-sm leading-tight text-primary">
              Mithai Shop
            </div>
          </div>
        </Link>

        {!isAdmin && (
          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: "Mithai", href: "/products" },
              { label: "Lassi", href: "/products" },
              { label: "Snacks", href: "/products" },
              { label: "About", href: "/" },
            ].map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                data-ocid="header.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {!isAdmin && (
            <Link to="/cart" data-ocid="header.link">
              <Button
                variant="default"
                size="sm"
                className="relative bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-4"
                data-ocid="cart.button"
              >
                <ShoppingCart className="w-4 h-4 mr-1" />
                Cart
                {totalItems > 0 && (
                  <span className="ml-1 bg-accent text-accent-foreground rounded-full text-xs font-bold w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
          )}
          {identity ? (
            <div className="flex items-center gap-2">
              <Link to="/admin" data-ocid="header.link">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full"
                  data-ocid="admin.button"
                >
                  Admin
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={clear}
                className="rounded-full"
                data-ocid="logout.button"
              >
                <User className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={login}
              disabled={isLoggingIn}
              className="rounded-full"
              data-ocid="login.button"
            >
              <User className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
