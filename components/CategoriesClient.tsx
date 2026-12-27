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
import { Toast, ToastMessage } from "@/components/Toast";

interface CategoriesClientProps {
  categories: CategoryWithCount[];
}

export function CategoriesClient({ categories }: CategoriesClientProps) {
  const [editingCategory, setEditingCategory] =
    useState<CategoryWithCount | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  function showToast(type: ToastMessage["type"], text: string) {
    setToast({ id: Date.now(), type, text });
  }

  const existingNames = useMemo(
    () => categories.map((category) => category.name),
    [categories]
  );

  async function handleSave(values: CategoryFormValues) {
    const isEditing = Boolean(editingCategory);
    const result = editingCategory
      ? await updateCategoryAction(editingCategory.id, values.name)
      : await createCategoryAction(values.name);

    if (result.ok) {
      setEditingCategory(null);
      showToast(
        "success",
        isEditing
          ? `Category renamed to "${values.name}".`
          : `Category "${values.name}" added.`
      );
    }
    return result;
  }

  function handleEdit(category: CategoryWithCount) {
    setEditingCategory(category);
  }

  async function handleDelete(id: string) {
    const targetName = categories.find((item) => item.id === id)?.name;
    const result = await deleteCategoryAction(id);
    if (result.ok) {
      if (editingCategory?.id === id) setEditingCategory(null);
      showToast(
        "success",
        targetName ? `Category "${targetName}" deleted.` : "Category deleted."
      );
    } else {
      showToast("error", result.error ?? "Could not delete the category.");
    }
    return result;
  }

  return (
    <>
      <div className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-white">
          Categories
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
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

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
