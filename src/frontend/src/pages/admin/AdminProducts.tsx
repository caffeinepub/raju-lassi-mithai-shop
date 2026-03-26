import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../../backend";
import { ExternalBlob } from "../../backend";
import {
  useAddProduct,
  useAllCategories,
  useAllProducts,
  useDeleteProduct,
  useUpdateProduct,
} from "../../hooks/useQueries";
import { formatPrice } from "../../utils/format";

const emptyForm = (): Omit<Product, "image"> => ({
  id: "",
  name: "",
  pricePaisa: 0n,
  description: "",
  available: true,
  category: "Lassi",
});

export function AdminProducts() {
  const { data: products = [], isLoading } = useAllProducts();
  const { data: categories = [] } = useAllCategories();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();
  const deleteProduct = useDeleteProduct();
  const [open, setOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm());
  const [priceStr, setPriceStr] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const openAdd = () => {
    setEditTarget(null);
    setForm(emptyForm());
    setPriceStr("");
    setImageFile(null);
    setOpen(true);
  };
  const openEdit = (p: Product) => {
    setEditTarget(p);
    setForm({
      id: p.id,
      name: p.name,
      pricePaisa: p.pricePaisa,
      description: p.description,
      available: p.available,
      category: p.category,
    });
    setPriceStr((Number(p.pricePaisa) / 100).toString());
    setImageFile(null);
    setOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !priceStr) {
      toast.error("Name and price are required");
      return;
    }
    const pricePaisa = BigInt(Math.round(Number.parseFloat(priceStr) * 100));
    setSaving(true);
    try {
      let image: ExternalBlob | undefined = editTarget?.image;
      if (imageFile) {
        const bytes = new Uint8Array(await imageFile.arrayBuffer());
        image = ExternalBlob.fromBytes(bytes);
      }
      const product: Product = { ...form, pricePaisa, image };
      if (editTarget) {
        await updateProduct.mutateAsync(product);
        toast.success("Product updated");
      } else {
        await addProduct.mutateAsync({ ...product, id: crypto.randomUUID() });
        toast.success("Product added");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    try {
      await deleteProduct.mutateAsync(id);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const catNames =
    categories.length > 0
      ? categories.map((c) => c.name)
      : ["Lassi", "Mithai", "Snacks"];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Products
          </h1>
          <p className="text-muted-foreground">{products.length} products</p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
          data-ocid="admin.products.open_modal_button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>
      <div className="bg-card rounded-xl shadow-card border border-border">
        {isLoading ? (
          <div
            className="flex justify-center py-16"
            data-ocid="admin.products.loading_state"
          >
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin.products.empty_state"
          >
            No products yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Name", "Category", "Price", "Available", "Actions"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-5 py-3 text-muted-foreground font-medium"
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <tr
                    key={p.id}
                    className="border-b border-border last:border-0 hover:bg-muted/30"
                    data-ocid={`admin.product.item.${i + 1}`}
                  >
                    <td className="px-5 py-3 font-medium">{p.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {p.category}
                    </td>
                    <td className="px-5 py-3 font-semibold text-primary">
                      {formatPrice(p.pricePaisa)}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${p.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                      >
                        {p.available ? "Available" : "Unavailable"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEdit(p)}
                          data-ocid={`admin.product.edit_button.${i + 1}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(p.id)}
                          data-ocid={`admin.product.delete_button.${i + 1}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg" data-ocid="admin.products.dialog">
          <DialogHeader>
            <DialogTitle>
              {editTarget ? "Edit Product" : "Add Product"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Name *</Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Sweet Lassi"
                data-ocid="admin.products.input"
              />
            </div>
            <div>
              <Label>Price (₹) *</Label>
              <Input
                type="number"
                value={priceStr}
                onChange={(e) => setPriceStr(e.target.value)}
                placeholder="50"
                data-ocid="admin.products.input"
              />
            </div>
            <div>
              <Label>Category *</Label>
              <Select
                value={form.category}
                onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
              >
                <SelectTrigger data-ocid="admin.products.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {catNames.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={3}
                data-ocid="admin.products.textarea"
              />
            </div>
            <div>
              <Label>Product Image</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                className="cursor-pointer"
                data-ocid="admin.products.upload_button"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.available}
                onCheckedChange={(v) =>
                  setForm((f) => ({ ...f, available: v }))
                }
                data-ocid="admin.products.switch"
              />
              <Label>Available</Label>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="admin.products.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={saving}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="admin.products.submit_button"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              {editTarget ? "Save Changes" : "Add Product"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
