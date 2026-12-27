"use client";

import { useDeferredValue, useMemo, useState } from "react";
import {
  ActionResult,
  Category,
  ProductFormValues,
  ProductWithCategory,
} from "@/types/inventory";
import {
  createProductAction,
  deleteProductAction,
  updateProductAction,
} from "@/app/actions/inventory";
import { SearchBar } from "@/components/SearchBar";
import { ProductsTable } from "@/components/ProductsTable";
import { ProductForm } from "@/components/ProductForm";
import { Toast, ToastMessage } from "@/components/Toast";
import { Plus } from "lucide-react";

interface ProductsClientProps {
  products: ProductWithCategory[];
  categories: Category[];
}

export function ProductsClient({
  products,
  categories,
}: ProductsClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const deferredQuery = useDeferredValue(searchQuery);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] =
    useState<ProductWithCategory | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  function showToast(type: ToastMessage["type"], text: string) {
    setToast({ id: Date.now(), type, text });
  }

  const filteredProducts = useMemo(() => {
    const query = deferredQuery.trim().toLowerCase();

    return products.filter((product) => {
      if (selectedCategory !== "all" && product.categoryId !== selectedCategory) {
        return false;
      }
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.name.toLowerCase().includes(query)
      );
    });
  }, [products, deferredQuery, selectedCategory]);

  function openAddForm() {
    setEditingProduct(null);
    setFormOpen(true);
  }

  function openEditForm(product: ProductWithCategory) {
    setEditingProduct(product);
    setFormOpen(true);
  }

  async function handleCreateProduct(
    values: ProductFormValues
  ): Promise<ActionResult> {
    const result = await createProductAction(values);
    if (result.ok) {
      showToast("success", `"${values.name.trim()}" added to inventory.`);
    }
    return result;
  }

  async function handleUpdateProduct(
    values: ProductFormValues
  ): Promise<ActionResult> {
    if (!editingProduct) return { ok: false, error: "No product selected." };
    const result = await updateProductAction(editingProduct.id, values);
    if (result.ok) {
      showToast("success", `"${values.name.trim()}" updated successfully.`);
    }
    return result;
  }

  async function handleDeleteProduct(id: string): Promise<ActionResult> {
    const targetName = products.find((item) => item.id === id)?.name;
    const result = await deleteProductAction(id);
    if (result.ok) {
      showToast(
        "success",
        targetName ? `"${targetName}" deleted.` : "Product deleted."
      );
    } else {
      showToast("error", result.error ?? "Could not delete the product.");
    }
    return result;
  }

  const hasFilters = Boolean(searchQuery.trim()) || selectedCategory !== "all";

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-white">
            Products
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search stock, add new items, edit details, and remove old entries.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          <Plus className="h-4 w-4" />
          Add product
        </button>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 md:flex-row md:items-center dark:border-slate-800 dark:bg-[#111827]">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by product, description, or category..."
        />
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          aria-label="Filter by category"
          className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500 md:w-48 dark:border-slate-700 dark:bg-[#0b0f17] dark:text-white dark:focus:border-slate-400"
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <div className="flex shrink-0 items-center gap-3 px-1 text-sm text-slate-500 dark:text-slate-400">
          <span>
            Showing {filteredProducts.length} of {products.length}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="text-xs font-medium text-slate-700 underline hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <ProductsTable
        products={filteredProducts}
        onEdit={openEditForm}
        onDelete={handleDeleteProduct}
      />

      {formOpen && (
        <ProductForm
          key={editingProduct?.id ?? "new"}
          categories={categories}
          product={editingProduct}
          submitAction={
            editingProduct ? handleUpdateProduct : handleCreateProduct
          }
          onClose={() => setFormOpen(false)}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
