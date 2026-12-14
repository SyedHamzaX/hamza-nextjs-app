"use client";

import { useActionState, useState } from "react";
import { Category, Product, ProductFormValues } from "@/types/inventory";
import { X } from "lucide-react";

interface ProductFormProps {
  categories: Category[];
  product?: Product | null;
  submitAction: (values: ProductFormValues) => Promise<{
    ok: boolean;
    error?: string;
  }>;
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  description?: string;
  categoryId?: string;
  price?: string;
  quantity?: string;
}

function initialErrors(): FieldErrors {
  return {};
}

export function ProductForm({
  categories,
  product,
  submitAction,
  onClose,
}: ProductFormProps) {
  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [categoryId, setCategoryId] = useState(
    product?.categoryId ?? categories[0]?.id ?? ""
  );
  const [price, setPrice] = useState(product?.price.toString() ?? "");
  const [quantity, setQuantity] = useState(product?.quantity.toString() ?? "");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>(initialErrors);

  async function handleSubmit(
    _previous: string,
    formData: FormData
  ): Promise<string> {
    const values: ProductFormValues = {
      name: String(formData.get("name") ?? ""),
      description: String(formData.get("description") ?? ""),
      categoryId: String(formData.get("categoryId") ?? ""),
      price: Number(formData.get("price")),
      quantity: Number(formData.get("quantity")),
    };

    const nextErrors: FieldErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Use at least 2 characters.";
    }
    if (!values.description.trim()) {
      nextErrors.description = "Description is required.";
    }
    if (!values.categoryId) {
      nextErrors.categoryId = "Choose a category.";
    }
    if (!Number.isFinite(values.price) || values.price <= 0) {
      nextErrors.price = "Enter a price above 0.";
    }
    if (!Number.isInteger(values.quantity) || values.quantity < 0) {
      nextErrors.quantity = "Enter a whole number of 0 or more.";
    }

    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return "Check the highlighted fields.";
    }

    const result = await submitAction(values);
    if (!result.ok) {
      return result.error ?? "Could not save the product.";
    }

    onClose();
    return "";
  }

  const [serverError, formAction, pending] = useActionState(
    handleSubmit,
    ""
  );

  const isEditing = Boolean(product);
  const titleId = isEditing ? "edit-product-title" : "add-product-title";

  function clearField(field: keyof FieldErrors) {
    if (fieldErrors[field]) {
      setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  }

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500 ${
      hasError ? "border-red-500" : "border-slate-300"
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="w-full max-w-lg rounded-lg border border-slate-300 bg-white p-6 shadow-xl"
      >
        <div className="mb-5 flex items-start justify-between border-b border-slate-200 pb-4">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-slate-900">
              {isEditing ? "Edit product" : "Add product"}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {isEditing
                ? "Update the details below."
                : "Fill in the details below."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form action={formAction} noValidate className="space-y-4">
          <div>
            <label htmlFor="product-name" className="mb-1 block text-sm text-slate-700">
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
              placeholder="e.g. Dell UltraSharp 27 Monitor"
              className={fieldClass(Boolean(fieldErrors.name))}
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="product-description" className="mb-1 block text-sm text-slate-700">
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
              placeholder="Short specifications or notes"
              className={`${fieldClass(Boolean(fieldErrors.description))} resize-none`}
            />
            {fieldErrors.description && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.description}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="product-category" className="mb-1 block text-sm text-slate-700">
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
              <p className="mt-1 text-xs text-slate-500">
                Add a category on the Categories page first.
              </p>
            ) : (
              fieldErrors.categoryId && (
                <p className="mt-1 text-xs text-red-600">
                  {fieldErrors.categoryId}
                </p>
              )
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="product-price" className="mb-1 block text-sm text-slate-700">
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
                placeholder="15000"
                className={fieldClass(Boolean(fieldErrors.price))}
              />
              {fieldErrors.price && (
                <p className="mt-1 text-xs text-red-600">{fieldErrors.price}</p>
              )}
            </div>

            <div>
              <label htmlFor="product-quantity" className="mb-1 block text-sm text-slate-700">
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
                placeholder="12"
                className={fieldClass(Boolean(fieldErrors.quantity))}
              />
              {fieldErrors.quantity && (
                <p className="mt-1 text-xs text-red-600">
                  {fieldErrors.quantity}
                </p>
              )}
            </div>
          </div>

          {serverError && (
            <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {serverError}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-60"
            >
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
