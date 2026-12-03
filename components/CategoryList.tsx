"use client";

import { Category } from "@/types/inventory";
import { Edit2, Trash2, Tags, Package } from "lucide-react";

interface CategoryListProps {
  categories: Category[];
  productCounts: Record<string, number>;
  editingId?: string | null;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

export function CategoryList({
  categories,
  productCounts,
  editingId,
  onEdit,
  onDelete,
}: CategoryListProps) {
  if (categories.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#121722] p-12 text-center">
        <Tags className="mx-auto h-10 w-10 text-slate-600 mb-3" />
        <p className="text-sm font-semibold text-slate-200">
          No categories available
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Use the form to add your first product category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {categories.map((category) => {
        const count = productCounts[category.id] ?? 0;
        const isEditing = editingId === category.id;

        return (
          <div
            key={category.id}
            className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
              isEditing
                ? "border-blue-500/60 bg-blue-950/15"
                : "border-slate-800 bg-[#121722] hover:border-slate-700"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    <Tags className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {category.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Package className="h-3 w-3" />
                      {count} {count === 1 ? "product" : "products"}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {category.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-800/80 pt-3.5">
              <button
                type="button"
                onClick={() => onEdit(category)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5 text-blue-400" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => onDelete(category)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-rose-400 hover:border-rose-500/40 hover:bg-rose-500/10 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
