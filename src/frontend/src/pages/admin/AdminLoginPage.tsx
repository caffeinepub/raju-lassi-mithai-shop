import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Store } from "lucide-react";
import { useEffect } from "react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import { useIsAdmin } from "../../hooks/useQueries";

export function AdminLoginPage() {
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity && isAdmin) navigate({ to: "/admin" });
  }, [identity, isAdmin, navigate]);

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="bg-card rounded-2xl shadow-card-hover border border-border p-8 w-full max-w-md text-center">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
          <Store className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="font-display font-bold text-2xl text-secondary-foreground mb-1">
          Admin Panel
        </h1>
        <p className="text-muted-foreground text-sm mb-8">
          Raju Lassi & Mithai Shop
        </p>
        {identity && isAdmin === false && (
          <div
            className="bg-destructive/10 text-destructive rounded-xl p-4 mb-6"
            data-ocid="admin.error_state"
          >
            <p className="font-semibold">Access Denied</p>
            <p className="text-sm mt-1">
              Your account does not have admin privileges.
            </p>
          </div>
        )}
        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full py-6"
          onClick={login}
          disabled={isLoggingIn || isInitializing}
          data-ocid="admin.primary_button"
        >
          {isLoggingIn ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : null}
          {isLoggingIn ? "Connecting..." : "Login with Internet Identity"}
        </Button>
        <p className="text-xs text-muted-foreground mt-4">
          Use your Internet Identity to securely access the admin panel.
        </p>
      </div>
    </main>
  );
}
