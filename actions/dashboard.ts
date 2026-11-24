"use server";

import { prisma } from "@/lib/db";

export async function getDashboardStats() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: { category: true },
      orderBy: { quantity: "asc" },
    }),
    prisma.category.findMany({
      include: {
        products: {
          select: { quantity: true, price: true },
        },
      },
    }),
  ]);

  const totalProducts = products.length;
  const totalCategories = categories.length;
  const totalUnits = products.reduce((acc, p) => acc + p.quantity, 0);
  const totalValue = products.reduce((acc, p) => acc + p.price * p.quantity, 0);

  const outOfStock = products.filter((p) => p.quantity === 0);
  const lowStock = products.filter((p) => p.quantity > 0 && p.quantity <= 5);
  const inStock = products.filter((p) => p.quantity > 5);

  const categoryBreakdown = categories.map((cat) => ({
    id: cat.id,
    name: cat.name,
    productCount: cat.products.length,
    totalQuantity: cat.products.reduce((acc, p) => acc + p.quantity, 0),
    totalValue: cat.products.reduce((acc, p) => acc + p.price * p.quantity, 0),
  }));

  return {
    totalProducts,
    totalCategories,
    totalUnits,
    totalValue,
    outOfStockCount: outOfStock.length,
    lowStockCount: lowStock.length,
    inStockCount: inStock.length,
    outOfStockItems: outOfStock,
    lowStockItems: lowStock,
    categoryBreakdown,
  };
}
