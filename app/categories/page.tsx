"use client";

import { useMemo, useState } from "react";
import { useInventory } from "@/context/InventoryContext";
import { Category, CategoryFormValues } from "@/types/inventory";
import { CategoryForm } from "@/components/CategoryForm";
import { CategoryList } from "@/components/CategoryList";
import { Tags } from "lucide-react";

export default function CategoriesPage() {
  const {
    categories,
    products,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useInventory();

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const productCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const product of products) {
      counts[product.categoryId] = (counts[product.categoryId] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const existingNames = useMemo(
    () => categories.map((cat) => cat.name),
    [categories]
  );

  function handleSaveCategory(values: CategoryFormValues) {
    if (editingCategory) {
      updateCategory(editingCategory.id, values);
      setEditingCategory(null);
    } else {
      addCategory(values);
    }
  }

  function handleDeleteCategory(category: Category) {
    if (editingCategory?.id === category.id) {
      setEditingCategory(null);
    }
    deleteCategory(category.id);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6 mb-8">
        <div className="flex items-center gap-2 text-blue-400 mb-1">
          <Tags className="h-4 w-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Catalog Organization
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Categories
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-400">
          Create, edit, or delete product categories stored in application state.
        </p>
      </div>

      {/* Responsive Split Layout: Form + List */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4">
          <CategoryForm
            key={editingCategory?.id ?? "new"}
            editingCategory={editingCategory}
            existingNames={existingNames}
            onSave={handleSaveCategory}
            onCancelEdit={() => setEditingCategory(null)}
          />
        </div>

        <div className="lg:col-span-8">
          <CategoryList
            categories={categories}
            productCounts={productCounts}
            editingId={editingCategory?.id ?? null}
            onEdit={(category) => setEditingCategory(category)}
            onDelete={handleDeleteCategory}
          />
        </div>
      </div>
    </div>
  );
}
