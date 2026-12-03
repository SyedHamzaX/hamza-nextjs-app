"use client";

import { Product } from "@/types/inventory";
import { LOW_STOCK_THRESHOLD } from "@/data/sampleData";
import { Trash2, Package, AlertTriangle } from "lucide-react";

interface ProductsTableProps {
  products: Product[];
  getCategoryName: (categoryId: string) => string;
  onDelete: (id: string) => void;
}

export function ProductsTable({
  products,
  getCategoryName,
  onDelete,
}: ProductsTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#121722] p-12 text-center">
        <Package className="mx-auto h-10 w-10 text-slate-600 mb-3" />
        <p className="text-sm font-semibold text-slate-200">
          No matching products found
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Try a different search term or add a new product using the button above.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#121722] shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 bg-[#0d1119] text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-6 py-3.5 font-semibold">Product Name</th>
              <th className="px-6 py-3.5 font-semibold">Category</th>
              <th className="px-6 py-3.5 font-semibold">Price</th>
              <th className="px-6 py-3.5 font-semibold">Quantity</th>
              <th className="px-6 py-3.5 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {products.map((product) => {
              const isLowStock = product.quantity <= LOW_STOCK_THRESHOLD;

              return (
                <tr
                  key={product.id}
                  className="hover:bg-slate-800/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">
                      {product.name}
                    </div>
                    {product.description && (
                      <div className="mt-0.5 text-xs text-slate-400 line-clamp-1 max-w-md">
                        {product.description}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300">
                      {getCategoryName(product.categoryId)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono font-semibold text-white">
                    Rs. {product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium text-slate-200">
                        {product.quantity}
                      </span>
                      {isLowStock && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-400">
                          <AlertTriangle className="h-3 w-3" />
                          {product.quantity === 0 ? "Out" : "Low"}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-3 py-1.5 text-xs font-medium text-rose-400 hover:border-rose-500/40 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
