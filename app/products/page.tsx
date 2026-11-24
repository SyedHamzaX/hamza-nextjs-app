import { getProducts } from "@/actions/products";
import { getCategories } from "@/actions/categories";
import { ProductsClient } from "@/components/ProductsClient";
import { Package } from "lucide-react";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Package className="h-5 w-5 text-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Inventory Catalog
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Products Management
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Add new products, edit pricing and stock quantities, search inventory, or remove discontinued items.
          </p>
        </div>
      </div>

      {/* Interactive Products Table & CRUD */}
      <ProductsClient initialProducts={products} categories={categories} />
    </div>
  );
}
