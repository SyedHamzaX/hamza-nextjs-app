import { getDashboardStats } from "@/actions/dashboard";
import {
  Package,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Layers,
  Boxes,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const totalTracked = stats.totalProducts;
  const inStockPercent =
    totalTracked > 0 ? Math.round((stats.inStockCount / totalTracked) * 100) : 0;
  const lowStockPercent =
    totalTracked > 0 ? Math.round((stats.lowStockCount / totalTracked) * 100) : 0;
  const outOfStockPercent =
    totalTracked > 0
      ? Math.round((stats.outOfStockCount / totalTracked) * 100)
      : 0;

  const urgentItems = [...stats.outOfStockItems, ...stats.lowStockItems];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6 mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            Syed Hamza Hasan
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-white mt-1">
            Inventory Dashboard &amp; Stock Monitoring
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Real-time telemetry on inventory valuations, unit levels, and stock health alerts.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            <Package className="h-4 w-4" />
            Manage Inventory
          </Link>
        </div>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {/* Total Value */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Valuation
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-white">
              ₨ {stats.totalValue.toLocaleString()}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Across {stats.totalUnits.toLocaleString()} total units
            </p>
          </div>
        </div>

        {/* Total Products */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Tracked SKUs
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-400">
              <Boxes className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-white">
              {stats.totalProducts} Products
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Organized in {stats.totalCategories} categories
            </p>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Low Stock Warnings
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-amber-400">
              {stats.lowStockCount} Items
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Quantity &le; 5 units remaining
            </p>
          </div>
        </div>

        {/* Out of Stock Alert */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Out of Stock
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-950/60 border border-red-500/30 text-red-400">
              <XCircle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-black text-red-400">
              {stats.outOfStockCount} Items
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Immediate restocking required
            </p>
          </div>
        </div>
      </div>

      {/* Stock Health Visual Distribution */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 mb-8 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <h2 className="text-sm font-semibold text-white">
              Inventory Health Ratio
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            {stats.inStockCount} healthy / {stats.totalProducts} total
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-3 w-full rounded-full bg-slate-800 overflow-hidden flex">
          <div
            style={{ width: `${inStockPercent}%` }}
            className="bg-emerald-500 transition-all"
            title={`Healthy Stock: ${inStockPercent}%`}
          />
          <div
            style={{ width: `${lowStockPercent}%` }}
            className="bg-amber-500 transition-all"
            title={`Low Stock: ${lowStockPercent}%`}
          />
          <div
            style={{ width: `${outOfStockPercent}%` }}
            className="bg-red-500 transition-all"
            title={`Out of Stock: ${outOfStockPercent}%`}
          />
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-5 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-slate-300">
              Adequate Stock: <strong>{stats.inStockCount}</strong> ({inStockPercent}%)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="text-slate-300">
              Low Stock Alert: <strong>{stats.lowStockCount}</strong> ({lowStockPercent}%)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
            <span className="text-slate-300">
              Out of Stock: <strong>{stats.outOfStockCount}</strong> ({outOfStockPercent}%)
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Urgent Stock Attention Table */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-sm">
          <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              Stock Action Required
            </h2>
            <Link
              href="/products"
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
            >
              View in Products &rarr;
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-950/60 text-slate-400 uppercase text-[11px] border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3 font-semibold">Product</th>
                  <th className="px-6 py-3 font-semibold">Category</th>
                  <th className="px-6 py-3 font-semibold">Unit Price</th>
                  <th className="px-6 py-3 font-semibold">Qty</th>
                  <th className="px-6 py-3 font-semibold">Alert Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {urgentItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                      <ShieldCheck className="mx-auto h-8 w-8 text-emerald-400 mb-2" />
                      All inventory levels are healthy! No low stock alerts.
                    </td>
                  </tr>
                ) : (
                  urgentItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/40">
                      <td className="px-6 py-3 font-medium text-white">
                        {item.name}
                      </td>
                      <td className="px-6 py-3 text-slate-400">
                        {item.category.name}
                      </td>
                      <td className="px-6 py-3 font-mono text-slate-300">
                        ₨ {item.price.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 font-bold text-white font-mono">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-3">
                        {item.quantity === 0 ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-red-400 bg-red-950/60 border border-red-500/30 px-2 py-0.5 rounded-full">
                            Out of Stock
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded-full">
                            Low ({item.quantity} left)
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Category Breakdown Sidebar */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Layers className="h-4 w-4 text-indigo-400" />
              Category Breakdown
            </h2>
            <Link
              href="/categories"
              className="text-xs text-indigo-400 hover:text-indigo-300"
            >
              Manage &rarr;
            </Link>
          </div>

          <div className="space-y-4">
            {stats.categoryBreakdown.map((cat) => (
              <div
                key={cat.id}
                className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/80"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    {cat.name}
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-400">
                    {cat.productCount} SKUs
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{cat.totalQuantity} total units</span>
                  <span className="font-mono text-slate-300">
                    ₨ {cat.totalValue.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
