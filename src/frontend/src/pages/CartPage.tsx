import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

export function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const deliveryFee = 30;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <main
        className="max-w-2xl mx-auto px-4 py-20 text-center"
        data-ocid="cart.empty_state"
      >
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="font-display text-2xl font-bold text-secondary-foreground mb-2">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground mb-6">
          Add some delicious sweets and lassi to your cart.
        </p>
        <Link to="/products">
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
            data-ocid="cart.primary_button"
          >
            Browse Products
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display font-bold text-3xl text-secondary-foreground mb-8">
        Your Cart
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item, i) => (
            <div
              key={item.product.id}
              className="bg-card rounded-xl shadow-card border border-border p-4 flex gap-4"
              data-ocid={`cart.item.${i + 1}`}
            >
              <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-3xl shrink-0 overflow-hidden">
                {item.product.image?.getDirectURL() ? (
                  <img
                    src={item.product.image.getDirectURL()}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                ) : item.product.category === "Lassi" ? (
                  "🥛"
                ) : item.product.category === "Mithai" ? (
                  "🍮"
                ) : (
                  "🥐"
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-secondary-foreground">
                  {item.product.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.product.category}
                </div>
                <div className="font-bold text-primary mt-1">
                  {formatPrice(item.product.pricePaisa)}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => removeItem(item.product.id)}
                  data-ocid={`cart.delete_button.${i + 1}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                    data-ocid={`cart.toggle.${i + 1}`}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-6 text-center font-semibold">
                    {item.quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                    data-ocid={`cart.toggle.${i + 1}`}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-card rounded-xl shadow-card border border-border p-6 h-fit">
          <h2 className="font-display font-bold text-lg text-secondary-foreground mb-4">
            Order Summary
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">₹{subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="font-medium">₹{deliveryFee}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-primary">₹{total.toFixed(0)}</span>
            </div>
          </div>
          <Link to="/checkout">
            <Button
              className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
              data-ocid="cart.primary_button"
            >
              Proceed to Checkout <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
