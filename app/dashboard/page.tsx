import Link from "next/link";
import { getDashboardData } from "@/lib/inventory-data";
import { formatPrice, LOW_STOCK_THRESHOLD } from "@/lib/constants";
import { SummaryCard } from "@/components/SummaryCard";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  Package,
  Plus,
  Tags,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const {
    totalProducts,
    totalCategories,
    totalStockQuantity,
    lowStockCount,
    lowStockProducts,
    recentProducts,
  } = await getDashboardData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Live inventory statistics calculated from the database.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          <Plus className="h-4 w-4" />
          Manage products
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total products"
          value={totalProducts}
          subtitle="Distinct items in catalog"
          icon={Package}
        />
        <SummaryCard
          title="Total categories"
          value={totalCategories}
          subtitle="Product classifications"
          icon={Tags}
        />
        <SummaryCard
          title="Total stock quantity"
          value={totalStockQuantity.toLocaleString("en-PK")}
          subtitle="Units across all products"
          icon={Boxes}
          tone="emerald"
        />
        <SummaryCard
          title="Low stock products"
          value={lowStockCount}
          subtitle={`${LOW_STOCK_THRESHOLD} or fewer units`}
          icon={AlertTriangle}
          tone={lowStockCount > 0 ? "amber" : "emerald"}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white xl:col-span-2 dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Recent products
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                Latest items added to inventory.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentProducts.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No products yet. Add one from the Products page.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentProducts.map((product) => {
                const isLow = product.quantity <= LOW_STOCK_THRESHOLD;

                return (
                  <div
                    key={product.id}
                    className="flex flex-col gap-3 px-6 py-4 hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-slate-800/50"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-medium text-slate-900 dark:text-white">
                          {product.name}
                        </span>
                        <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {product.category.name}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-5">
                      <div className="text-left sm:text-right">
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          Price
                        </span>
                        <span className="text-sm font-medium text-slate-900 dark:text-white">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                      <div className="min-w-[70px] text-left sm:text-right">
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          Stock
                        </span>
                        <span
                          className={`text-sm font-medium ${
                            isLow
                              ? "text-amber-700 dark:text-amber-400"
                              : "text-emerald-700 dark:text-emerald-400"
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

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]">
          <div className="border-b border-slate-200 px-6 py-4 dark:border-slate-800">
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Low stock alerts
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Items at or below {LOW_STOCK_THRESHOLD} units.
            </p>
          </div>

          {lowStockProducts.length === 0 ? (
            <p className="p-8 text-center text-sm text-emerald-700 dark:text-emerald-400">
              All products are well stocked.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {product.category.name}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      product.quantity === 0
                        ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
                        : "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
                    }`}
                  >
                    {product.quantity === 0
                      ? "Out of stock"
                      : `${product.quantity} left`}
                  </span>
                </div>
              ))}
            </div>
          )}

          {lowStockCount > 0 && (
            <div className="border-t border-slate-100 px-6 py-3 dark:border-slate-800">
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              >
                Restock in Products <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
