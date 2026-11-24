import Link from "next/link";
import { Package, BarChart3, Layers, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
          Syed Hamza Hasan
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Inventory Management System
        </h1>
        <p className="mt-4 text-base text-slate-400 leading-relaxed">
          A full-stack application to add, view, update, delete, and search
          products, manage categories, and monitor stock levels. Built with
          Next.js, TypeScript, Tailwind CSS, Prisma&nbsp;ORM, and SQLite.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            <BarChart3 className="h-4 w-4" />
            Open Dashboard
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <Package className="h-4 w-4" />
            Manage Products
          </Link>
        </div>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-3">
        <Link
          href="/dashboard"
          className="group rounded-xl border border-slate-800 bg-slate-900/50 p-6 hover:border-indigo-500/50 transition-colors"
        >
          <BarChart3 className="h-8 w-8 text-indigo-400 mb-4" />
          <h2 className="text-lg font-semibold text-white">Dashboard</h2>
          <p className="mt-1 text-sm text-slate-400">
            Monitor stock levels, view inventory value, and track low-stock
            alerts at a glance.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-indigo-400 group-hover:gap-2 transition-all">
            Open <ArrowRight className="h-3 w-3" />
          </span>
        </Link>

        <Link
          href="/products"
          className="group rounded-xl border border-slate-800 bg-slate-900/50 p-6 hover:border-emerald-500/50 transition-colors"
        >
          <Package className="h-8 w-8 text-emerald-400 mb-4" />
          <h2 className="text-lg font-semibold text-white">Products</h2>
          <p className="mt-1 text-sm text-slate-400">
            Add, edit, delete, and search products. Full CRUD operations with
            real-time updates.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-emerald-400 group-hover:gap-2 transition-all">
            Open <ArrowRight className="h-3 w-3" />
          </span>
        </Link>

        <Link
          href="/categories"
          className="group rounded-xl border border-slate-800 bg-slate-900/50 p-6 hover:border-amber-500/50 transition-colors"
        >
          <Layers className="h-8 w-8 text-amber-400 mb-4" />
          <h2 className="text-lg font-semibold text-white">Categories</h2>
          <p className="mt-1 text-sm text-slate-400">
            Create and manage product categories. Organise inventory into
            logical groups.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-amber-400 group-hover:gap-2 transition-all">
            Open <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>

      <div className="mt-16 rounded-xl border border-slate-800 bg-slate-900/30 p-6">
        <h3 className="text-sm font-semibold text-white">Technology Stack</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "Next.js (App Router)",
            "TypeScript",
            "Tailwind CSS",
            "Prisma ORM",
            "SQLite",
            "Server Actions",
            "React Server Components",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-300 border border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
