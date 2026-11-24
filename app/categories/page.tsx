import { getCategories } from "@/actions/categories";
import { CategoriesClient } from "@/components/CategoriesClient";
import { Layers } from "lucide-react";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="h-5 w-5 text-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
              Department Taxonomy
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Categories Management
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Create, update, and manage product categories to organize your store inventory.
          </p>
        </div>
      </div>

      <CategoriesClient initialCategories={categories} />
    </div>
  );
}
