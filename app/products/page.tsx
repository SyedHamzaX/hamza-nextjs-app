import { ProductsClient } from "@/components/ProductsClient";
import { getCategories, getProducts } from "@/lib/inventory-data";
import { Package } from "lucide-react";

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-2 border-b border-slate-200 pb-6">
        <Package className="h-4 w-4 text-slate-600" />
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Inventory catalog
        </span>
      </div>
      <ProductsClient products={products} categories={categories} />
    </div>
  );
}
