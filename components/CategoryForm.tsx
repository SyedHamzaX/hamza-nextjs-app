"use client";

import { useState } from "react";
import { Category, CategoryFormValues } from "@/types/inventory";
import { Plus, Save, X } from "lucide-react";

interface CategoryFormProps {
  editingCategory: Category | null;
  existingNames: string[];
  onSave: (values: CategoryFormValues) => void;
  onCancelEdit: () => void;
}

export function CategoryForm({
  editingCategory,
  existingNames,
  onSave,
  onCancelEdit,
}: CategoryFormProps) {
  const [name, setName] = useState(editingCategory?.name ?? "");
  const [description, setDescription] = useState(
    editingCategory?.description ?? ""
  );
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setError("Category name is required.");
      return;
    }

    if (trimmedName.length < 2) {
      setError("Category name must be at least 2 characters.");
      return;
    }

    const isDuplicate = existingNames.some(
      (existing) =>
        existing.toLowerCase() === trimmedName.toLowerCase() &&
        existing.toLowerCase() !== editingCategory?.name.toLowerCase()
    );

    if (isDuplicate) {
      setError("A category with this name already exists.");
      return;
    }

    onSave({
      name: trimmedName,
      description: trimmedDescription || "General product category.",
    });

    if (!editingCategory) {
      setName("");
      setDescription("");
    }
    setError("");
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#121722] p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div>
          <h2 className="text-base font-bold text-white">
            {editingCategory ? "Edit Category" : "Add New Category"}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {editingCategory
              ? `Updating "${editingCategory.name}"`
              : "Create a category to organize your inventory items."}
          </p>
        </div>
        {editingCategory && (
          <button
            type="button"
            onClick={onCancelEdit}
            aria-label="Cancel editing"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-400">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="category-name"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Category Name <span className="text-rose-400">*</span>
          </label>
          <input
            id="category-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
            placeholder="e.g., Smart Gadgets"
            className="w-full rounded-lg border border-slate-700 bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="category-description"
            className="block text-xs font-medium text-slate-300 mb-1.5"
          >
            Description
          </label>
          <textarea
            id="category-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what belongs in this category..."
            className="w-full rounded-lg border border-slate-700 bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            {editingCategory ? (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Add Category
              </>
            )}
          </button>

          {editingCategory && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
