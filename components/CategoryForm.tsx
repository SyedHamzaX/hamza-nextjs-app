"use client";

import { useState } from "react";
import { Category, CategoryFormValues } from "@/types/inventory";
import { validateCategoryName } from "@/lib/validation";
import { Loader2, Plus, Save, X } from "lucide-react";

interface CategoryFormProps {
  editingCategory: Category | null;
  existingNames: string[];
  onSave: (values: CategoryFormValues) => Promise<{
    ok: boolean;
    error?: string;
  }>;
  onCancelEdit: () => void;
}

export function CategoryForm({
  editingCategory,
  existingNames,
  onSave,
  onCancelEdit,
}: CategoryFormProps) {
  const [name, setName] = useState(editingCategory?.name ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validateCategoryName(name);
    if (validationError) {
      setError(validationError);
      return;
    }

    const trimmedName = name.trim();
    const duplicate = existingNames.some(
      (existing) =>
        existing.toLowerCase() === trimmedName.toLowerCase() &&
        existing.toLowerCase() !== editingCategory?.name.toLowerCase()
    );
    if (duplicate) {
      setError("A category with this name already exists.");
      return;
    }

    setSaving(true);
    setError("");
    const result = await onSave({ name: trimmedName });
    setSaving(false);

    if (!result.ok) {
      setError(result.error ?? "Could not save the category.");
      return;
    }

    if (!editingCategory) setName("");
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
      <div className="mb-5 flex items-start justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {editingCategory ? "Edit category" : "Add category"}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {editingCategory
              ? `Updating "${editingCategory.name}"`
              : "Group products by type or purpose."}
          </p>
        </div>
        {editingCategory && (
          <button
            type="button"
            onClick={onCancelEdit}
            aria-label="Cancel editing"
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && (
        <p
          id="category-name-error"
          role="alert"
          className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="category-name"
            className="mb-1 block text-sm text-slate-700 dark:text-slate-300"
          >
            Category name
          </label>
          <input
            id="category-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "category-name-error" : undefined}
            placeholder="e.g. Peripherals"
            className={`w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500 dark:bg-[#0b0f17] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-400 ${
              error ? "border-red-500 dark:border-red-500" : "border-slate-300 dark:border-slate-700"
            }`}
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : editingCategory ? (
            <>
              <Save className="h-4 w-4" />
              Save changes
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add category
            </>
          )}
        </button>
      </form>
    </div>
  );
}
