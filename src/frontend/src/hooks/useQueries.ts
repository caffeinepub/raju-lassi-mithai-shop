import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DeliveryType, OrderStatus, PaymentMethod } from "../backend";
import type { OrderItem, Product } from "../backend";
import { useActor } from "./useActor";

export { DeliveryType, PaymentMethod, OrderStatus };

export function useAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllCategories() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllOrders() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOrder(orderId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["order", orderId?.toString()],
    queryFn: async () => {
      if (!actor || orderId === null) return null;
      return actor.getOrder(orderId);
    },
    enabled: !!actor && !isFetching && orderId !== null,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateOrder() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      customerName: string;
      phone: string;
      address: string;
      deliveryType: DeliveryType;
      paymentMethod: PaymentMethod;
      items: OrderItem[];
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createOrder(
        params.customerName,
        params.phone,
        params.address,
        params.deliveryType,
        params.paymentMethod,
        params.items,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      orderId,
      status,
    }: { orderId: bigint; status: OrderStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOrderStatus(orderId, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error("Not connected");
      return actor.addProduct(product);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateProduct(product);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useAddCategory() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
    }: { name: string; description: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addCategory(name, description);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useUpdateCategory() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
    }: { name: string; description: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateCategory(name, description);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useDeleteCategory() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteCategory(name);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useSeedData() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.seedCategories();
      const products: Product[] = [
        {
          id: crypto.randomUUID(),
          name: "Sweet Lassi",
          pricePaisa: 5000n,
          description:
            "Classic creamy sweet lassi made with fresh curd and sugar",
          available: true,
          category: "Lassi",
        },
        {
          id: crypto.randomUUID(),
          name: "Mango Lassi",
          pricePaisa: 7000n,
          description: "Thick mango lassi with real Alphonso mango pulp",
          available: true,
          category: "Lassi",
        },
        {
          id: crypto.randomUUID(),
          name: "Dry Fruit Lassi",
          pricePaisa: 9000n,
          description: "Rich lassi topped with pistachios, almonds and cashews",
          available: true,
          category: "Lassi",
        },
        {
          id: crypto.randomUUID(),
          name: "Rose Lassi",
          pricePaisa: 6000n,
          description: "Refreshing rose-flavored lassi with gulkand",
          available: true,
          category: "Lassi",
        },
        {
          id: crypto.randomUUID(),
          name: "Gulab Jamun",
          pricePaisa: 4000n,
          description: "Soft khoya balls soaked in rose sugar syrup (box of 6)",
          available: true,
          category: "Mithai",
        },
        {
          id: crypto.randomUUID(),
          name: "Rasgulla",
          pricePaisa: 10000n,
          description:
            "Spongy cottage cheese balls in light sugar syrup (box of 6)",
          available: true,
          category: "Mithai",
        },
        {
          id: crypto.randomUUID(),
          name: "Kaju Katli",
          pricePaisa: 50000n,
          description: "Premium cashew fudge with silver leaf (250g)",
          available: true,
          category: "Mithai",
        },
        {
          id: crypto.randomUUID(),
          name: "Barfi",
          pricePaisa: 20000n,
          description: "Traditional milk barfi in assorted flavors (250g)",
          available: true,
          category: "Mithai",
        },
        {
          id: crypto.randomUUID(),
          name: "Ladoo",
          pricePaisa: 18000n,
          description: "Besan or motichoor ladoo, freshly made (250g)",
          available: true,
          category: "Mithai",
        },
        {
          id: crypto.randomUUID(),
          name: "Jalebi",
          pricePaisa: 8000n,
          description: "Crispy spirals soaked in saffron sugar syrup (250g)",
          available: true,
          category: "Mithai",
        },
        {
          id: crypto.randomUUID(),
          name: "Samosa",
          pricePaisa: 1500n,
          description: "Crispy potato-filled samosa, served hot (per piece)",
          available: true,
          category: "Snacks",
        },
        {
          id: crypto.randomUUID(),
          name: "Kachori",
          pricePaisa: 2000n,
          description: "Flaky dal-stuffed kachori (per piece)",
          available: true,
          category: "Snacks",
        },
        {
          id: crypto.randomUUID(),
          name: "Namkeen",
          pricePaisa: 6000n,
          description: "Mixed Diwali namkeen blend (100g)",
          available: true,
          category: "Snacks",
        },
        {
          id: crypto.randomUUID(),
          name: "Mathri",
          pricePaisa: 8000n,
          description: "Flaky fried crackers with ajwain (250g)",
          available: true,
          category: "Snacks",
        },
      ];
      await Promise.all(products.map((p) => actor.addProduct(p)));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}
