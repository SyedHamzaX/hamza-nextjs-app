"use client";

import { useState, useTransition } from "react";
import { createProduct, updateProduct } from "@/actions/products";
import { X } from "lucide-react";

interface Category {
  id: number;
  name: string;
}

interface ProductData {
  id?: number;
  name: string;
  description: string | null;
  price: number;
  quantity: number;
  categoryId: number;
}

interface ProductFormProps {
  categories: Category[];
  product?: ProductData | null;
  onClose: () => void;
}

export function ProductForm({ categories, product, onClose }: ProductFormProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const isEditing = !!product?.id;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);

    const name = (form.get("name") as string).trim();
    const description = (form.get("description") as string).trim() || undefined;
    const price = parseFloat(form.get("price") as string);
    const quantity = parseInt(form.get("quantity") as string, 10);
    const categoryId = parseInt(form.get("categoryId") as string, 10);

    if (!name) return setError("Product name is required.");
    if (isNaN(price) || price < 0) return setError("Enter a valid price.");
    if (isNaN(quantity) || quantity < 0)
      return setError("Enter a valid quantity.");
    if (!categoryId) return setError("Select a category.");

    startTransition(async () => {
      try {
        if (isEditing && product?.id) {
          await updateProduct(product.id, {
            name,
            description,
            price,
            quantity,
            categoryId,
          });
        } else {
          await createProduct({
            name,
            description,
            price,
            quantity,
            categoryId,
          });
        }
        onClose();
      } catch {
        setError("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-[#0f1120] p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">
            {isEditing ? "Edit Product" : "Add Product"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-2 text-xs text-red-400">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Name
            </label>
            <input
              name="name"
              defaultValue={product?.name ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              placeholder="Product name"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Description
            </label>
            <textarea
              name="description"
              defaultValue={product?.description ?? ""}
              rows={2}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none"
              placeholder="Optional description"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Price (₨)
              </label>
              <input
                name="price"
                type="number"
                step="0.01"
                min="0"
                defaultValue={product?.price ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Quantity
              </label>
              <input
                name="quantity"
                type="number"
                min="0"
                defaultValue={product?.quantity ?? ""}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Category
            </label>
            <select
              name="categoryId"
              defaultValue={product?.categoryId ?? ""}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50 transition-colors"
            >
              {isPending
                ? "Saving..."
                : isEditing
                ? "Update Product"
                : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
