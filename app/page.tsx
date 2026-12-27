import Link from "next/link";
import {
  ArrowRight,
  LayoutDashboard,
  Package,
  Tags,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-slate-200 bg-white p-8 sm:p-12 dark:border-slate-800 dark:bg-[#111827]">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Syed Hamza Hasan
        </p>

        <h1 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-5xl dark:text-white">
          Inventory Management System
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Manage products and categories in PostgreSQL through Prisma. Add, edit,
          and delete inventory records with persistent cloud storage.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            <LayoutDashboard className="h-4 w-4" />
            Open dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Package className="h-4 w-4" />
            View products
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Link
          href="/dashboard"
          className="rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-400 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-600"
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Dashboard</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Product, category, and low-stock counts from the database.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            Go to dashboard <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/products"
          className="rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-400 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-600"
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Package className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Products</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Search saved products, add new stock, edit details, or delete items.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            Manage products <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/categories"
          className="rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-400 dark:border-slate-800 dark:bg-[#111827] dark:hover:border-slate-600"
        >
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <Tags className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-slate-900 dark:text-white">Categories</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Organize products with category records stored in PostgreSQL.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-slate-700 dark:text-slate-200">
            Manage categories <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
