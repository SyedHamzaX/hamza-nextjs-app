import Link from "next/link";
import {
  getCategoriesWithCounts,
  getProducts,
  LOW_STOCK_THRESHOLD,
} from "@/lib/inventory-data";
import { SummaryCard } from "@/components/SummaryCard";
import {
  AlertTriangle,
  ArrowRight,
  Package,
  Plus,
  Tags,
} from "lucide-react";

export default async function DashboardPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategoriesWithCounts(),
  ]);

  const lowStockCount = products.filter(
    (product) => product.quantity <= LOW_STOCK_THRESHOLD
  ).length;
  const recentProducts = products.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Overview of products, categories, and stock from the database.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus className="h-4 w-4" />
          Manage products
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total products"
          value={products.length}
          subtitle="Saved in the database"
          icon={Package}
        />
        <SummaryCard
          title="Categories"
          value={categories.length}
          subtitle="Product classifications"
          icon={Tags}
        />
        <SummaryCard
          title="Low stock"
          value={lowStockCount}
          subtitle={`${LOW_STOCK_THRESHOLD} or fewer units`}
          icon={AlertTriangle}
          tone={lowStockCount > 0 ? "amber" : "emerald"}
        />
      </div>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">Recent products</h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Latest items added to inventory.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentProducts.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            No products yet. Add one from the Products page.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentProducts.map((product) => {
              const isLow = product.quantity <= LOW_STOCK_THRESHOLD;

              return (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-slate-50"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate font-medium text-slate-900">
                        {product.name}
                      </span>
                      <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600">
                        {product.category.name}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-slate-500">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-5">
                    <div className="text-left sm:text-right">
                      <span className="block text-xs text-slate-500">Price</span>
                      <span className="text-sm font-medium text-slate-900">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="min-w-[70px] text-left sm:text-right">
                      <span className="block text-xs text-slate-500">Stock</span>
                      <span
                        className={`text-sm font-medium ${
                          isLow ? "text-amber-700" : "text-emerald-700"
                        }`}
                      >
                        {product.quantity} units
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
