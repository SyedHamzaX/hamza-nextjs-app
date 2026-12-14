"use client";

import { useMemo, useState } from "react";
import { Category, ProductWithCategory, ProductFormValues } from "@/types/inventory";
import {
  createProductAction,
  deleteProductAction,
  updateProductAction,
} from "@/app/actions/inventory";
import { SearchBar } from "@/components/SearchBar";
import { ProductsTable } from "@/components/ProductsTable";
import { ProductForm } from "@/components/ProductForm";
import { Plus } from "lucide-react";

interface ProductsPageProps {
  products: ProductWithCategory[];
  categories: Category[];
}

export function ProductsClient({
  products,
  categories,
}: ProductsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] =
    useState<ProductWithCategory | null>(null);

  const categoryNames = useMemo(() => {
    const names: Record<string, string> = {};
    for (const category of categories) names[category.id] = category.name;
    return names;
  }, [categories]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) => {
      const categoryName = (categoryNames[product.categoryId] ?? "").toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        categoryName.includes(query)
      );
    });
  }, [products, searchQuery, categoryNames]);

  function openAddForm() {
    setEditingProduct(null);
    setFormOpen(true);
  }

  function openEditForm(product: ProductWithCategory) {
    setEditingProduct(product);
    setFormOpen(true);
  }

  async function updateProduct(values: ProductFormValues) {
    if (!editingProduct) return { ok: false, error: "No product selected." };
    return updateProductAction(editingProduct.id, values);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Products
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Search stock, add new items, edit details, and remove old entries.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus className="h-4 w-4" />
          Add product
        </button>
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by product, description, or category..."
        />
        <span className="shrink-0 px-1 text-sm text-slate-500">
          Showing {filteredProducts.length} of {products.length} products
        </span>
      </div>

      <ProductsTable
        products={filteredProducts}
        onEdit={openEditForm}
        onDelete={deleteProductAction}
      />

      {formOpen && (
        <ProductForm
          categories={categories}
          product={editingProduct}
          submitAction={editingProduct ? updateProduct : createProductAction}
          onClose={() => setFormOpen(false)}
        />
      )}
    </div>
  );
}
