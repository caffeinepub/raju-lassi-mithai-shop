import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, MapPin, Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import {
  DeliveryType,
  PaymentMethod,
  useCreateOrder,
} from "../hooks/useQueries";
import { formatPrice } from "../utils/format";

export function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const createOrder = useCreateOrder();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(
    DeliveryType.delivery,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const deliveryFee = deliveryType === DeliveryType.delivery ? 30 : 0;
  const total = subtotal + deliveryFee;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim() || !/^[0-9]{10}$/.test(phone.trim()))
      e.phone = "Valid 10-digit phone required";
    if (deliveryType === DeliveryType.delivery && !address.trim())
      e.address = "Address is required for delivery";
    return e;
  };

  const handlePlaceOrder = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    try {
      const orderId = await createOrder.mutateAsync({
        customerName: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        deliveryType,
        paymentMethod: PaymentMethod.cod,
        items: items.map((i) => ({
          name: i.product.name,
          pricePaisa: i.product.pricePaisa,
          productId: i.product.id,
          quantity: BigInt(i.quantity),
        })),
      });
      clearCart();
      navigate({
        to: "/order-confirmation/$orderId",
        params: { orderId: orderId.toString() },
      });
    } catch {
      toast.error("Failed to place order. Please try again.");
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display font-bold text-3xl text-secondary-foreground mb-8">
        Checkout
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-xl shadow-card border border-border p-6">
            <h2 className="font-display font-semibold text-lg text-secondary-foreground mb-4">
              Customer Details
            </h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Raju Sharma"
                  data-ocid="checkout.input"
                />
                {errors.name && (
                  <p
                    className="text-destructive text-xs mt-1"
                    data-ocid="checkout.name_error"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9999999999"
                  type="tel"
                  data-ocid="checkout.input"
                />
                {errors.phone && (
                  <p
                    className="text-destructive text-xs mt-1"
                    data-ocid="checkout.phone_error"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
              {deliveryType === DeliveryType.delivery && (
                <div>
                  <Label htmlFor="address">Delivery Address *</Label>
                  <Textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House No., Street, Mohalla, Jagdishpur..."
                    rows={3}
                    data-ocid="checkout.textarea"
                  />
                  {errors.address && (
                    <p
                      className="text-destructive text-xs mt-1"
                      data-ocid="checkout.address_error"
                    >
                      {errors.address}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="bg-card rounded-xl shadow-card border border-border p-6">
            <h2 className="font-display font-semibold text-lg text-secondary-foreground mb-4">
              Delivery Option
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  type: DeliveryType.delivery,
                  label: "Home Delivery",
                  icon: MapPin,
                  desc: "₹30 delivery fee",
                },
                {
                  type: DeliveryType.pickup,
                  label: "Pickup",
                  icon: Package,
                  desc: "No extra charge",
                },
              ].map(({ type, label, icon: Icon, desc }) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setDeliveryType(type)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${deliveryType === type ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/50"}`}
                  data-ocid={`checkout.${type}.toggle`}
                >
                  <Icon
                    className={`w-5 h-5 ${deliveryType === type ? "text-primary" : "text-muted-foreground"}`}
                  />
                  <span
                    className={`font-semibold text-sm ${deliveryType === type ? "text-primary" : "text-foreground"}`}
                  >
                    {label}
                  </span>
                  <span className="text-xs text-muted-foreground">{desc}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-xl shadow-card border border-border p-6">
            <h2 className="font-display font-semibold text-lg text-secondary-foreground mb-4">
              Payment Method
            </h2>
            <div className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary bg-primary/10">
              <div className="w-5 h-5 rounded-full border-2 border-primary bg-primary flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-primary-foreground" />
              </div>
              <div>
                <div className="font-semibold text-sm">Cash on Delivery</div>
                <div className="text-xs text-muted-foreground">
                  Pay when your order arrives
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-card border border-border p-6 h-fit">
          <h2 className="font-display font-bold text-lg text-secondary-foreground mb-4">
            Order Summary
          </h2>
          <div className="space-y-2 mb-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex justify-between text-sm"
              >
                <span className="text-muted-foreground truncate max-w-[160px]">
                  {item.product.name} × {item.quantity}
                </span>
                <span className="font-medium">
                  {formatPrice(
                    BigInt(
                      Math.round(
                        Number(item.product.pricePaisa) * item.quantity,
                      ),
                    ),
                  )}
                </span>
              </div>
            ))}
          </div>
          <Separator className="my-3" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>₹{subtotal.toFixed(0)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              <span>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-primary">₹{total.toFixed(0)}</span>
            </div>
          </div>
          <Button
            className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
            onClick={handlePlaceOrder}
            disabled={createOrder.isPending}
            data-ocid="checkout.submit_button"
          >
            {createOrder.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : null}
            Place Order
          </Button>
        </div>
      </div>
    </main>
  );
}
