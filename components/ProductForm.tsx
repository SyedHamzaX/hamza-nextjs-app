"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import { Category, Product, ProductFormValues } from "@/types/inventory";
import { ProductFieldErrors, validateProductInput } from "@/lib/validation";
import { Loader2, X } from "lucide-react";

interface ProductFormProps {
  categories: Category[];
  product?: Product | null;
  submitAction: (values: ProductFormValues) => Promise<{
    ok: boolean;
    error?: string;
  }>;
  onClose: () => void;
}

export function ProductForm({
  categories,
  product,
  submitAction,
  onClose,
}: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "");
  const [price, setPrice] = useState(product?.price.toString() ?? "");
  const [quantity, setQuantity] = useState(product?.quantity.toString() ?? "");
  const [fieldErrors, setFieldErrors] = useState<ProductFieldErrors>({});

  async function handleSubmit(
    _previous: string,
    formData: FormData
  ): Promise<string> {
    const { values, errors } = validateProductInput({
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      categoryId: String(formData.get("categoryId") ?? ""),
      price: String(formData.get("price") ?? ""),
      quantity: String(formData.get("quantity") ?? ""),
    });

    setFieldErrors(errors);
    if (!values) {
      return "Check the highlighted fields.";
    }

    const result = await submitAction(values);
    if (!result.ok) {
      return result.error ?? "Could not save the product.";
    }

    onClose();
    return "";
  }

  const [serverError, formAction, pending] = useActionState(handleSubmit, "");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !pending) {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, pending]);

  const isEditing = Boolean(product);
  const titleId = isEditing ? "edit-product-title" : "add-product-title";

  function clearField(field: keyof ProductFieldErrors) {
    if (fieldErrors[field]) {
      setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  }

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500 dark:bg-[#0b0f17] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-slate-400 ${
      hasError ? "border-red-500 dark:border-red-500" : "border-slate-300 dark:border-slate-700"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 dark:bg-black/70"
      onClick={(event) => {
        if (event.target === event.currentTarget && !pending) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-lg rounded-lg border border-slate-300 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-[#111827]"
      >
        <div className="mb-5 flex items-start justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-slate-900 dark:text-white">
              {isEditing ? "Edit product" : "Add product"}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {isEditing
                ? "Update the details below."
                : "Fill in the details below."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            aria-label="Close dialog"
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form action={formAction} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="product-name"
              className="mb-1 block text-sm text-slate-700 dark:text-slate-300"
            >
              Product name
            </label>
            <input
              id="product-name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearField("name");
              }}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={
                fieldErrors.name ? "product-name-error" : undefined
              }
              placeholder="e.g. Dell UltraSharp 27 Monitor"
              className={fieldClass(Boolean(fieldErrors.name))}
            />
            {fieldErrors.name && (
              <p id="product-name-error" className="mt-1 text-xs text-red-600">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="product-description"
              className="mb-1 block text-sm text-slate-700 dark:text-slate-300"
            >
              Description
            </label>
            <textarea
              id="product-description"
              name="description"
              rows={2}
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                clearField("description");
              }}
              aria-invalid={Boolean(fieldErrors.description)}
              aria-describedby={
                fieldErrors.description
                  ? "product-description-error"
                  : undefined
              }
              placeholder="Short specifications or notes"
              className={`${fieldClass(Boolean(fieldErrors.description))} resize-none`}
            />
            {fieldErrors.description && (
              <p
                id="product-description-error"
                className="mt-1 text-xs text-red-600"
              >
                {fieldErrors.description}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="product-category"
              className="mb-1 block text-sm text-slate-700 dark:text-slate-300"
            >
              Category
            </label>
            <select
              id="product-category"
              name="categoryId"
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value);
                clearField("categoryId");
              }}
              aria-invalid={Boolean(fieldErrors.categoryId)}
              aria-describedby={
                fieldErrors.categoryId ? "product-category-error" : undefined
              }
              className={fieldClass(Boolean(fieldErrors.categoryId))}
              disabled={categories.length === 0}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {categories.length === 0 ? (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                <Link
                  href="/categories"
                  className="font-medium text-slate-800 underline hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
                >
                  Add a category
                </Link>{" "}
                first before creating a product.
              </p>
            ) : (
              fieldErrors.categoryId && (
                <p
                  id="product-category-error"
                  className="mt-1 text-xs text-red-600"
                >
                  {fieldErrors.categoryId}
                </p>
              )
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="product-price"
                className="mb-1 block text-sm text-slate-700 dark:text-slate-300"
              >
                Price (Rs.)
              </label>
              <input
                id="product-price"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(event) => {
                  setPrice(event.target.value);
                  clearField("price");
                }}
                aria-invalid={Boolean(fieldErrors.price)}
                aria-describedby={
                  fieldErrors.price ? "product-price-error" : undefined
                }
                placeholder="15000"
                className={fieldClass(Boolean(fieldErrors.price))}
              />
              {fieldErrors.price && (
                <p
                  id="product-price-error"
                  className="mt-1 text-xs text-red-600"
                >
                  {fieldErrors.price}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="product-quantity"
                className="mb-1 block text-sm text-slate-700 dark:text-slate-300"
              >
                Quantity
              </label>
              <input
                id="product-quantity"
                name="quantity"
                type="number"
                step="1"
                min="0"
                value={quantity}
                onChange={(event) => {
                  setQuantity(event.target.value);
                  clearField("quantity");
                }}
                aria-invalid={Boolean(fieldErrors.quantity)}
                aria-describedby={
                  fieldErrors.quantity ? "product-quantity-error" : undefined
                }
                placeholder="12"
                className={fieldClass(Boolean(fieldErrors.quantity))}
              />
              {fieldErrors.quantity && (
                <p
                  id="product-quantity-error"
                  className="mt-1 text-xs text-red-600"
                >
                  {fieldErrors.quantity}
                </p>
              )}
            </div>
          </div>

          {serverError && (
            <p
              role="alert"
              className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
            >
              {serverError}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={pending}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending || categories.length === 0}
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {pending
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Save product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
