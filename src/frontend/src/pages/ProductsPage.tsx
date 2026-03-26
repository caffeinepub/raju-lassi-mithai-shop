import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Search } from "lucide-react";
import { useState } from "react";
import { FloatingButtons } from "../components/FloatingButtons";
import { ProductCard } from "../components/ProductCard";
import { useAllProducts } from "../hooks/useQueries";

const CATEGORIES = ["All", "Lassi", "Mithai", "Snacks"];

export function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const { data: products = [], isLoading } = useAllProducts();

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display font-bold text-3xl text-secondary-foreground mb-2">
        Our Menu
      </h1>
      <p className="text-muted-foreground mb-8">
        Fresh sweets, lassi, and snacks — made daily
      </p>
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <Tabs
          value={activeCategory}
          onValueChange={setActiveCategory}
          className="flex-1"
        >
          <TabsList className="bg-secondary">
            {CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-ocid={`products.${cat.toLowerCase()}.tab`}
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 w-full sm:w-64"
            data-ocid="products.search_input"
          />
        </div>
      </div>
      {isLoading ? (
        <div
          className="flex justify-center py-20"
          data-ocid="products.loading_state"
        >
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-20 text-muted-foreground"
          data-ocid="products.empty_state"
        >
          <div className="text-5xl mb-3">🔍</div>
          <p>No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
      <FloatingButtons />
    </main>
  );
}
