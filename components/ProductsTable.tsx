"use client";

import { useState, useTransition } from "react";
import { ProductWithCategory } from "@/types/inventory";
import { formatPrice, LOW_STOCK_THRESHOLD } from "@/lib/constants";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { AlertTriangle, Loader2, Package, Pencil, Trash2 } from "lucide-react";

interface ProductsTableProps {
  products: ProductWithCategory[];
  onEdit: (product: ProductWithCategory) => void;
  onDelete: (id: string) => Promise<{ ok: boolean; error?: string }>;
}

export function ProductsTable({ products, onEdit, onDelete }: ProductsTableProps) {
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] =
    useState<ProductWithCategory | null>(null);
  const [error, setError] = useState("");

  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#111827]">
        <Package className="mx-auto mb-3 h-9 w-9 text-slate-400 dark:text-slate-500" />
        <p className="font-medium text-slate-800 dark:text-slate-100">
          No matching products found
        </p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Try another search term or add a product above.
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
        setError(result.error ?? "Could not delete the product.");
      }
    });
  }

  return (
    <>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]">
        {error && (
          <p
            role="alert"
            className="border-b border-red-200 bg-red-50 px-6 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
          >
            {error}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Quantity</th>
                <th className="px-6 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map((product) => {
                const isLowStock = product.quantity <= LOW_STOCK_THRESHOLD;
                const isDeletingRow = pending && deletingId === product.id;

                return (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {product.name}
                      </div>
                      <div className="mt-0.5 max-w-md truncate text-xs text-slate-500 dark:text-slate-400">
                        {product.description}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-slate-600 dark:text-slate-300">
                      {product.category.name}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-900 dark:text-white">
                      {formatPrice(product.price)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-700 dark:text-slate-200">
                          {product.quantity}
                        </span>
                        {isLowStock && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                            <AlertTriangle className="h-3 w-3" />
                            {product.quantity === 0 ? "Out" : "Low"}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(product)}
                          disabled={isDeletingRow}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmTarget(product)}
                          disabled={isDeletingRow}
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1.5 text-xs text-red-700 hover:bg-red-50 disabled:opacity-60 dark:border-red-900/70 dark:text-red-300 dark:hover:bg-red-950/50"
                        >
                          {isDeletingRow ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                          {isDeletingRow ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {confirmTarget && (
        <ConfirmDialog
          title="Delete product?"
          description={`"${confirmTarget.name}" will be permanently removed from the database. This action cannot be undone.`}
          pending={pending && deletingId === confirmTarget.id}
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmTarget(null)}
        />
      )}
    </>
  );
}
