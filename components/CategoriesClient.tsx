"use client";

import { useState, useTransition } from "react";
import { Plus, Edit2, Trash2, Layers, Package, ArrowRight } from "lucide-react";
import { CategoryForm } from "@/components/CategoryForm";
import { deleteCategory } from "@/actions/categories";
import Link from "next/link";

interface Category {
  id: number;
  name: string;
  description: string | null;
  _count: {
    products: number;
  };
}

interface CategoriesClientProps {
  initialCategories: Category[];
}

export function CategoriesClient({ initialCategories }: CategoriesClientProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete(id: number, name: string, count: number) {
    if (count > 0) {
      if (!confirm(`Warning: This category contains ${count} products. Deleting it will also remove or unassign associated products. Proceed?`)) {
        return;
      }
    } else {
      if (!confirm(`Are you sure you want to delete category "${name}"?`)) return;
    }

    setDeletingId(id);
    startTransition(async () => {
      await deleteCategory(id);
      setDeletingId(null);
    });
  }

  function handleOpenAdd() {
    setEditingCategory(null);
    setIsFormOpen(true);
  }

  function handleOpenEdit(category: Category) {
    setEditingCategory(category);
    setIsFormOpen(true);
  }

  return (
    <div>
      {/* Top action */}
      <div className="flex items-center justify-between bg-slate-900/60 p-4 rounded-2xl border border-slate-800 mb-6">
        <div>
          <span className="text-sm font-semibold text-white">Categories Directory</span>
          <p className="text-xs text-slate-400 mt-0.5">
            Organize products into classification departments for clean reporting.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {initialCategories.map((category) => (
          <div
            key={category.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm transition-all hover:border-slate-700 hover:shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400 group-hover:scale-105 transition-transform">
                  <Layers className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(category)}
                    title="Edit Category"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(category.id, category.name, category._count.products)}
                    disabled={isPending && deletingId === category.id}
                    title="Delete Category"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                {category.name}
              </h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed min-h-[36px]">
                {category.description || "No description provided."}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
                <Package className="h-3.5 w-3.5 text-slate-400" />
                {category._count.products} products
              </span>

              <Link
                href={`/products`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                View Items <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Category Modal */}
      {isFormOpen && (
        <CategoryForm
          category={editingCategory}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
}
