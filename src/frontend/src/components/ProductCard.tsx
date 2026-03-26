import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import type { Product } from "../backend";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/format";

const EMOJI: Record<string, string> = {
  Lassi: "🥛",
  Mithai: "🍮",
  Snacks: "🥐",
};

export function ProductCard({
  product,
  index = 0,
}: { product: Product; index?: number }) {
  const { addItem } = useCart();
  const imgSrc = product.image?.getDirectURL();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card rounded-xl shadow-card hover:shadow-card-hover transition-shadow border border-border flex flex-col overflow-hidden"
    >
      <div className="relative w-full h-44 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-6xl">{EMOJI[product.category] ?? "🍬"}</span>
        )}
        {!product.available && (
          <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center">
            <span className="bg-card text-foreground text-xs font-semibold px-2 py-1 rounded">
              Unavailable
            </span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full w-fit mb-1">
          {product.category}
        </span>
        <h3 className="font-display font-semibold text-secondary-foreground text-base leading-tight mb-1">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
          {product.description}
        </p>
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className="w-3.5 h-3.5"
              fill={s <= 4 ? "#D9A441" : "none"}
              color="#D9A441"
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">(4.0)</span>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-bold text-lg text-secondary-foreground">
            {formatPrice(product.pricePaisa)}
          </span>
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
            onClick={() => addItem(product)}
            disabled={!product.available}
            data-ocid="product.add_button"
          >
            <ShoppingCart className="w-3.5 h-3.5 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
