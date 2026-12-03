import Link from "next/link";
import { LayoutDashboard, Package, Tags, ArrowRight, Layers } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#121722] p-8 sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
          <Layers className="h-3.5 w-3.5" />
          Syed Hamza Hasan
        </span>

        <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Inventory Management System
        </h1>
        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-400">
          Manage your store catalog, organize product categories, search
          inventory in real time, and monitor low-stock alerts through a clean,
          responsive Next.js and Tailwind CSS interface.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
          >
            <LayoutDashboard className="h-4 w-4" />
            Open Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <Package className="h-4 w-4" />
            View Products
          </Link>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Link
          href="/dashboard"
          className="group rounded-xl border border-slate-800/90 bg-[#121722] p-6 transition-colors hover:border-blue-500/50"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400 mb-4">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-white">Dashboard</h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Summary metrics for total products, categories, low-stock alerts,
            and recently added items.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-400 group-hover:gap-2 transition-all">
            Go to Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/products"
          className="group rounded-xl border border-slate-800/90 bg-[#121722] p-6 transition-colors hover:border-emerald-500/50"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 mb-4">
            <Package className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-white">Products</h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Search the inventory table, add new products with validation, or
            remove discontinued stock.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 group-hover:gap-2 transition-all">
            Manage Products <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/categories"
          className="group rounded-xl border border-slate-800/90 bg-[#121722] p-6 transition-colors hover:border-amber-500/50"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-400 mb-4">
            <Tags className="h-5 w-5" />
          </div>
          <h2 className="text-base font-bold text-white">Categories</h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Browse product categories and create, edit, or delete categories in
            real time.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-400 group-hover:gap-2 transition-all">
            Manage Categories <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
