"use client";

import React, { createContext, useContext, useState } from "react";
import {
  Category,
  CategoryFormValues,
  Product,
  ProductFormValues,
} from "@/types/inventory";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "@/data/sampleData";

interface InventoryContextValue {
  products: Product[];
  categories: Category[];
  addProduct: (values: ProductFormValues) => void;
  deleteProduct: (id: string) => void;
  addCategory: (values: CategoryFormValues) => void;
  updateCategory: (id: string, values: CategoryFormValues) => void;
  deleteCategory: (id: string) => void;
  getCategoryName: (categoryId: string) => string;
}

const InventoryContext = createContext<InventoryContextValue | undefined>(
  undefined
);

export function InventoryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);

  const addProduct = (values: ProductFormValues) => {
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      ...values,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const addCategory = (values: CategoryFormValues) => {
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      ...values,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setCategories((prev) => [...prev, newCategory]);
  };

  const updateCategory = (id: string, values: CategoryFormValues) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, ...values } : cat))
    );
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    setProducts((prev) => prev.filter((prod) => prod.categoryId !== id));
  };

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((cat) => cat.id === categoryId)?.name ?? "Uncategorized"
    );
  };

  return (
    <InventoryContext.Provider
      value={{
        products,
        categories,
        addProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        getCategoryName,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory must be used within an InventoryProvider");
  }
  return context;
}
