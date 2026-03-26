import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddCategory,
  useAllCategories,
  useDeleteCategory,
  useUpdateCategory,
} from "../../hooks/useQueries";

export function AdminCategories() {
  const { data: categories = [], isLoading } = useAllCategories();
  const addCategory = useAddCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();
  const [open, setOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<{
    name: string;
    description: string;
  } | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const openAdd = () => {
    setEditTarget(null);
    setName("");
    setDescription("");
    setOpen(true);
  };
  const openEdit = (cat: { name: string; description: string }) => {
    setEditTarget(cat);
    setName(cat.name);
    setDescription(cat.description);
    setOpen(true);
  };

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error("Category name required");
      return;
    }
    try {
      if (editTarget) {
        await updateCategory.mutateAsync({ name, description });
        toast.success("Category updated");
      } else {
        await addCategory.mutateAsync({ name, description });
        toast.success("Category added");
      }
      setOpen(false);
    } catch {
      toast.error("Failed to save category");
    }
  };

  const handleDelete = async (catName: string) => {
    if (!confirm(`Delete category "${catName}"?`)) return;
    try {
      await deleteCategory.mutateAsync(catName);
      toast.success("Category deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Categories
          </h1>
          <p className="text-muted-foreground">
            {categories.length} categories
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
          data-ocid="admin.categories.open_modal_button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>
      <div className="bg-card rounded-xl shadow-card border border-border">
        {isLoading ? (
          <div
            className="flex justify-center py-16"
            data-ocid="admin.categories.loading_state"
          >
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : categories.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin.categories.empty_state"
          >
            No categories yet. Use &quot;Seed Sample Data&quot; from the
            dashboard.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Name", "Description", "Actions"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-5 py-3 text-muted-foreground font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {categories.map((cat, i) => (
                  <tr
                    key={cat.name}
                    className="border-b border-border last:border-0 hover:bg-muted/30"
                    data-ocid={`admin.category.item.${i + 1}`}
                  >
                    <td className="px-5 py-3 font-medium">{cat.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {cat.description || "—"}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openEdit(cat)}
                          data-ocid={`admin.category.edit_button.${i + 1}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(cat.name)}
                          data-ocid={`admin.category.delete_button.${i + 1}`}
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
        <DialogContent data-ocid="admin.categories.dialog">
          <DialogHeader>
            <DialogTitle>
              {editTarget ? "Edit Category" : "Add Category"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Name *</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Lassi"
                data-ocid="admin.categories.input"
              />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Fresh creamy lassi drinks"
                rows={2}
                data-ocid="admin.categories.textarea"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="admin.categories.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              data-ocid="admin.categories.submit_button"
            >
              {editTarget ? "Save" : "Add"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
