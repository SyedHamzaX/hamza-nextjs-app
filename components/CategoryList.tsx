"use client";

import { useState, useTransition } from "react";
import { CategoryWithCount } from "@/types/inventory";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Edit2, Loader2, Package, Tags, Trash2 } from "lucide-react";

interface CategoryListProps {
  categories: CategoryWithCount[];
  editingId: string | null;
  onEdit: (category: CategoryWithCount) => void;
  onDelete: (id: string) => Promise<{ ok: boolean; error?: string }>;
}

export function CategoryList({
  categories,
  editingId,
  onEdit,
  onDelete,
}: CategoryListProps) {
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] =
    useState<CategoryWithCount | null>(null);
  const [error, setError] = useState("");

  if (categories.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#111827]">
        <Tags className="mx-auto mb-3 h-9 w-9 text-slate-400 dark:text-slate-500" />
        <p className="font-medium text-slate-800 dark:text-slate-100">
          No categories yet
        </p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Use the form to add your first category.
        </p>
      </div>
    );
  }

  function handleConfirmDelete() {
    if (!confirmTarget) return;
    const targetId = confirmTarget.id;

    setError("");
    setDeletingId(targetId);
    startTransition(async () => {
      const result = await onDelete(targetId);
      setDeletingId(null);
      setConfirmTarget(null);
      if (!result.ok) {
        setError(result.error ?? "Could not delete the category.");
      }
    });
  }

  const cascadeWarning =
    confirmTarget && confirmTarget.productCount > 0
      ? ` Deleting it will also permanently delete ${confirmTarget.productCount} ${
          confirmTarget.productCount === 1 ? "product" : "products"
        } assigned to it.`
      : " This action cannot be undone.";

  return (
    <>
      <div className="space-y-4">
        {error && (
          <p
            role="alert"
            className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
          >
            {error}
          </p>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {categories.map((category) => {
            const isEditing = editingId === category.id;
            const isDeletingRow = pending && deletingId === category.id;

            return (
              <div
                key={category.id}
                className={`rounded-lg border bg-white p-5 dark:bg-[#111827] ${
                  isEditing
                    ? "border-slate-500 dark:border-slate-400"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <Tags className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-slate-900 dark:text-white">
                      {category.name}
                    </h3>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Package className="h-3 w-3" />
                      {category.productCount}{" "}
                      {category.productCount === 1 ? "product" : "products"}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onEdit(category)}
                    disabled={isDeletingRow}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmTarget(category)}
                    disabled={isDeletingRow}
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2.5 py-1.5 text-xs text-red-700 hover:bg-red-50 disabled:opacity-60 dark:border-red-900/70 dark:text-red-300 dark:hover:bg-red-950/50"
                  >
                    {isDeletingRow ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                    {isDeletingRow ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {confirmTarget && (
        <ConfirmDialog
          title={`Delete "${confirmTarget.name}"?`}
          description={`This category will be removed from the database.${cascadeWarning}`}
          pending={pending && deletingId === confirmTarget.id}
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmTarget(null)}
        />
      )}
    </>
  );
}
