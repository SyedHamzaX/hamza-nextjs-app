"use client";

import { useState } from "react";
import { Category, ProductFormValues } from "@/types/inventory";
import { X } from "lucide-react";

interface ProductFormProps {
  categories: Category[];
  onAddProduct: (values: ProductFormValues) => void;
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  description?: string;
  categoryId?: string;
  price?: string;
  quantity?: string;
}

export function ProductForm({
  categories,
  onAddProduct,
  onClose,
}: ProductFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(): ProductFormValues | null {
    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const parsedPrice = Number(price);
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      nextErrors.name = "Product name is required.";
    } else if (trimmedName.length < 2) {
      nextErrors.name = "Product name must be at least 2 characters.";
    }

    if (!trimmedDescription) {
      nextErrors.description = "Description is required.";
    }

    if (!categoryId) {
      nextErrors.categoryId = "Please select a category.";
    }

    if (price.trim() === "" || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      nextErrors.price = "Enter a valid price greater than 0.";
    }

    if (
      quantity.trim() === "" ||
      Number.isNaN(parsedQuantity) ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 0
    ) {
      nextErrors.quantity = "Enter a valid whole quantity (0 or greater).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return null;

    return {
      name: trimmedName,
      description: trimmedDescription,
      categoryId,
      price: parsedPrice,
      quantity: parsedQuantity,
    };
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validated = validate();
    if (!validated) return;
    onAddProduct(validated);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-product-title"
        className="w-full max-w-lg rounded-xl border border-slate-800 bg-[#121722] p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
          <div>
            <h2 id="add-product-title" className="text-lg font-bold text-white">
              Add New Product
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Fill in the details below to add an item to your inventory.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Product Name */}
          <div>
            <label
              htmlFor="product-name"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Product Name <span className="text-rose-400">*</span>
            </label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g., Dell UltraSharp 27 Monitor"
              className={`w-full rounded-lg border bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                errors.name
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                  : "border-slate-700 focus:border-blue-500 focus:ring-blue-500"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="product-description"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Description <span className="text-rose-400">*</span>
            </label>
            <textarea
              id="product-description"
              rows={2}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description)
                  setErrors((prev) => ({ ...prev, description: undefined }));
              }}
              placeholder="Brief specifications or product notes..."
              className={`w-full rounded-lg border bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 resize-none ${
                errors.description
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                  : "border-slate-700 focus:border-blue-500 focus:ring-blue-500"
              }`}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-rose-400">{errors.description}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="product-category"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              Category <span className="text-rose-400">*</span>
            </label>
            <select
              id="product-category"
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value);
                if (errors.categoryId)
                  setErrors((prev) => ({ ...prev, categoryId: undefined }));
              }}
              className={`w-full rounded-lg border bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 ${
                errors.categoryId
                  ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                  : "border-slate-700 focus:border-blue-500 focus:ring-blue-500"
              }`}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.categoryId && (
              <p className="mt-1 text-xs text-rose-400">{errors.categoryId}</p>
            )}
          </div>

          {/* Price & Quantity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="product-price"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Price (Rs.) <span className="text-rose-400">*</span>
              </label>
              <input
                id="product-price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (errors.price)
                    setErrors((prev) => ({ ...prev, price: undefined }));
                }}
                placeholder="e.g., 15000"
                className={`w-full rounded-lg border bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                  errors.price
                    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                    : "border-slate-700 focus:border-blue-500 focus:ring-blue-500"
                }`}
              />
              {errors.price && (
                <p className="mt-1 text-xs text-rose-400">{errors.price}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="product-quantity"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Quantity <span className="text-rose-400">*</span>
              </label>
              <input
                id="product-quantity"
                type="number"
                step="1"
                min="0"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  if (errors.quantity)
                    setErrors((prev) => ({ ...prev, quantity: undefined }));
                }}
                placeholder="e.g., 12"
                className={`w-full rounded-lg border bg-[#0b0e14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                  errors.quantity
                    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                    : "border-slate-700 focus:border-blue-500 focus:ring-blue-500"
                }`}
              />
              {errors.quantity && (
                <p className="mt-1 text-xs text-rose-400">{errors.quantity}</p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4 mt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
