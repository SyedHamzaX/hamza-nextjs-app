"use client";

import Link from "next/link";
import { useInventory } from "@/context/InventoryContext";
import { LOW_STOCK_THRESHOLD } from "@/data/sampleData";
import { SummaryCard } from "@/components/SummaryCard";
import {
  Package,
  Tags,
  AlertTriangle,
  ArrowRight,
  Plus,
} from "lucide-react";

export default function DashboardPage() {
  const { products, categories, getCategoryName } = useInventory();

  const totalProducts = products.length;
  const totalCategories = categories.length;
  const lowStockProducts = products.filter(
    (p) => p.quantity <= LOW_STOCK_THRESHOLD
  );
  const recentProducts = products.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Dashboard
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Overview of your inventory status, categories, and recent product updates.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Manage Products
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Products"
          value={totalProducts}
          subtitle="Active items in catalog"
          icon={Package}
          tone="blue"
        />
        <SummaryCard
          title="Total Categories"
          value={totalCategories}
          subtitle="Product classifications"
          icon={Tags}
          tone="emerald"
        />
        <SummaryCard
          title="Low Stock Products"
          value={lowStockProducts.length}
          subtitle={`Items with ${LOW_STOCK_THRESHOLD} or fewer units`}
          icon={AlertTriangle}
          tone={lowStockProducts.length > 0 ? "amber" : "emerald"}
        />
      </div>

      {/* Recent Products Section */}
      <section className="rounded-xl border border-slate-800/90 bg-[#121722] overflow-hidden shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-white">Recent Products</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Latest items tracked in your inventory state.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentProducts.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400">
            No products available yet. Head to the Products page to add one.
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {recentProducts.map((product) => {
              const isLow = product.quantity <= LOW_STOCK_THRESHOLD;
              return (
                <div
                  key={product.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 hover:bg-slate-800/30 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-white truncate">
                        {product.name}
                      </span>
                      <span className="rounded border border-slate-700 bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                        {getCategoryName(product.categoryId)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400 truncate">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="block text-[11px] text-slate-500">Price</span>
                      <span className="font-mono text-sm font-semibold text-white">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="text-left sm:text-right min-w-[70px]">
                      <span className="block text-[11px] text-slate-500">Stock</span>
                      <span
                        className={`font-mono text-sm font-semibold ${
                          isLow ? "text-amber-400" : "text-emerald-400"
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
