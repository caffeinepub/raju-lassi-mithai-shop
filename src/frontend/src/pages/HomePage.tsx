import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Shield, Truck } from "lucide-react";
import { motion } from "motion/react";
import { FloatingButtons } from "../components/FloatingButtons";
import { ProductCard } from "../components/ProductCard";
import { useAllProducts } from "../hooks/useQueries";

const CATS = [
  {
    name: "Lassi",
    emoji: "🥛",
    img: "/assets/generated/lassi-category.dim_400x300.jpg",
    desc: "Fresh & Creamy",
  },
  {
    name: "Mithai",
    emoji: "🍮",
    img: "/assets/generated/mithai-category.dim_400x300.jpg",
    desc: "Traditional Sweets",
  },
  {
    name: "Snacks",
    emoji: "🥐",
    img: "/assets/generated/snacks-category.dim_400x300.jpg",
    desc: "Savory Delights",
  },
];

export function HomePage() {
  const { data: products = [] } = useAllProducts();
  const featured = products.slice(0, 8);
  const bestsellers = products.slice(8, 12);

  return (
    <main>
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #E39A55 0%, #E9D2AE 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-secondary-foreground/70 bg-card/50 px-3 py-1 rounded-full mb-4">
              Jagdishpur, Sultanpur
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-secondary-foreground leading-tight mb-4">
              Fresh & Authentic
              <br />
              <span className="text-primary">Indian Sweets</span>
            </h1>
            <p className="text-secondary-foreground/80 text-lg mb-8 max-w-md">
              Delivered to your doorstep in Jagdishpur, Sultanpur. Made fresh
              daily with love and tradition.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" data-ocid="hero.primary_button">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
                >
                  Order Now <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/products" data-ocid="hero.secondary_button">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 border-secondary-foreground/30 text-secondary-foreground hover:bg-card/50"
                >
                  View Menu
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-8">
              {[
                { icon: Truck, label: "Free delivery above ₹200" },
                { icon: Clock, label: "30–45 min delivery" },
                { icon: Shield, label: "100% fresh & hygienic" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm text-secondary-foreground/80"
                >
                  <Icon className="w-4 h-4 text-primary" />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <img
              src="/assets/generated/hero-banner.dim_1200x500.jpg"
              alt="Raju Lassi & Mithai Shop"
              className="w-full max-w-lg rounded-2xl shadow-card-hover object-cover"
            />
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wide text-secondary-foreground text-center mb-2">
          Shop By Category
        </h2>
        <p className="text-muted-foreground text-center mb-8">
          Pick your favourite from our wide range
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {CATS.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow border border-border group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-foreground/40 to-transparent" />
                <div className="absolute bottom-3 left-3 text-2xl">
                  {cat.emoji}
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-lg text-secondary-foreground">
                    {cat.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {cat.desc}
                  </div>
                </div>
                <Link
                  to="/products"
                  data-ocid={`category.${cat.name.toLowerCase()}.button`}
                >
                  <Button
                    size="sm"
                    className="rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                  >
                    Explore
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/30 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wide text-secondary-foreground text-center mb-2">
            Featured Delights
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            Our most loved sweets and drinks
          </p>
          {featured.length === 0 ? (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="featured.empty_state"
            >
              <div className="text-5xl mb-3">🍮</div>
              <p>Products coming soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {featured.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {bestsellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase tracking-wide text-secondary-foreground text-center mb-2">
            Bestsellers
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            What our customers love most
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestsellers.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <section
        id="about"
        className="bg-secondary-foreground text-secondary py-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-accent mb-4">
              About Us
            </h2>
            <p className="text-secondary/80 mb-4 leading-relaxed">
              Raju Lassi & Mithai Shop has been serving Jagdishpur, Sultanpur
              with fresh, authentic Indian sweets and creamy lassi for over 20
              years. We use the finest ingredients — real milk, pure ghee, and
              natural flavours.
            </p>
            <p className="text-secondary/80 leading-relaxed">
              Every item is made fresh daily. Order online for home delivery or
              visit us at our shop!
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden h-64">
            <iframe
              title="Shop Location"
              src="https://maps.google.com/maps?q=Jagdishpur+Sultanpur+Uttar+Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <FloatingButtons />
    </main>
  );
}
