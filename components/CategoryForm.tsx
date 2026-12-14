"use client";

import { useState } from "react";
import { Category, CategoryFormValues } from "@/types/inventory";
import { Plus, Save, X } from "lucide-react";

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
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError("Category name must be at least 2 characters.");
      return;
    }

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
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="mb-5 flex items-start justify-between border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {editingCategory ? "Edit category" : "Add category"}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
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
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && (
        <p className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="category-name" className="mb-1 block text-sm text-slate-700">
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
            placeholder="e.g. Peripherals"
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60"
        >
          {editingCategory ? (
            <>
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save changes"}
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              {saving ? "Saving..." : "Add category"}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
