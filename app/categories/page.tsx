import { CategoriesClient } from "@/components/CategoriesClient";
import { getCategoriesWithCounts } from "@/lib/inventory-data";
import { Tags } from "lucide-react";

export default async function CategoriesPage() {
  const categories = await getCategoriesWithCounts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-2 border-b border-slate-200 pb-6">
        <Tags className="h-4 w-4 text-slate-600" />
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          Catalog organization
        </span>
      </div>
      <CategoriesClient categories={categories} />
    </div>
  );
}
