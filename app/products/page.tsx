"use client";

import { useState, useMemo } from "react";
import { useInventory } from "@/context/InventoryContext";
import { SearchBar } from "@/components/SearchBar";
import { ProductsTable } from "@/components/ProductsTable";
import { ProductForm } from "@/components/ProductForm";
import { Plus, Package } from "lucide-react";

export default function ProductsPage() {
  const { products, categories, addProduct, deleteProduct, getCategoryName } =
    useInventory();

  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) => {
      const categoryName = getCategoryName(product.categoryId).toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        categoryName.includes(query)
      );
    });
  }, [products, searchQuery, getCategoryName]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6 mb-6">
        <div>
          <div className="flex items-center gap-2 text-blue-400 mb-1">
            <Package className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Inventory Catalog
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Products
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Search products, inspect stock quantities, add new items, or remove old entries.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#121722] p-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search by product name, description, or category..."
        />
        <span className="text-xs text-slate-400 shrink-0 px-1">
          Showing <strong className="text-white">{filteredProducts.length}</strong>{" "}
          of <strong className="text-white">{products.length}</strong> products
        </span>
      </div>

      {/* Products Table */}
      <ProductsTable
        products={filteredProducts}
        getCategoryName={getCategoryName}
        onDelete={deleteProduct}
      />

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <ProductForm
          categories={categories}
          onAddProduct={addProduct}
          onClose={() => setIsAddModalOpen(false)}
        />
      )}
    </div>
  );
}
