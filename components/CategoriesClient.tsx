"use client";

import { useMemo, useState } from "react";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/app/actions/inventory";
import { CategoryFormValues, CategoryWithCount } from "@/types/inventory";
import { CategoryForm } from "@/components/CategoryForm";
import { CategoryList } from "@/components/CategoryList";

interface CategoriesClientProps {
  categories: CategoryWithCount[];
}

export function CategoriesClient({ categories }: CategoriesClientProps) {
  const [editingCategory, setEditingCategory] =
    useState<CategoryWithCount | null>(null);

  const existingNames = useMemo(
    () => categories.map((category) => category.name),
    [categories]
  );

  async function handleSave(values: CategoryFormValues) {
    const result = editingCategory
      ? await updateCategoryAction(editingCategory.id, values.name)
      : await createCategoryAction(values.name);

    if (result.ok) setEditingCategory(null);
    return result;
  }

  function handleEdit(category: CategoryWithCount) {
    setEditingCategory(category);
  }

  async function handleDelete(id: string) {
    if (editingCategory?.id === id) setEditingCategory(null);
    return deleteCategoryAction(id);
  }

  return (
    <>
      <div className="mb-8 border-b border-slate-200 pb-6">
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Categories
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Add, rename, and remove categories saved in the database.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <CategoryForm
            key={editingCategory?.id ?? "new"}
            editingCategory={editingCategory}
            existingNames={existingNames}
            onSave={handleSave}
            onCancelEdit={() => setEditingCategory(null)}
          />
        </div>

        <div className="lg:col-span-8">
          <CategoryList
            categories={categories}
            editingId={editingCategory?.id ?? null}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </>
  );
}
