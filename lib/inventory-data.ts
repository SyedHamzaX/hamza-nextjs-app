import { prisma } from "@/lib/db";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants";
import {
  Category,
  CategoryWithCount,
  ProductWithCategory,
} from "@/types/inventory";

function toCategory(row: {
  id: string;
  name: string;
  createdAt: Date;
}): Category {
  return {
    id: row.id,
    name: row.name,
    createdAt: row.createdAt.toISOString(),
  };
}

function toProductWithCategory(row: {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  quantity: number;
  createdAt: Date;
  category: { id: string; name: string };
}): ProductWithCategory {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    categoryId: row.categoryId,
    price: row.price,
    quantity: row.quantity,
    createdAt: row.createdAt.toISOString(),
    category: row.category,
  };
}

export async function getDashboardData(): Promise<{
  totalProducts: number;
  totalCategories: number;
  totalStockQuantity: number;
  lowStockCount: number;
  lowStockProducts: ProductWithCategory[];
  recentProducts: ProductWithCategory[];
}> {
  const [
    totalProducts,
    totalCategories,
    stockAggregate,
    lowStockCount,
    lowStockRows,
    recentRows,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.product.aggregate({
      _sum: { quantity: true },
    }),
    prisma.product.count({
      where: { quantity: { lte: LOW_STOCK_THRESHOLD } },
    }),
    prisma.product.findMany({
      where: { quantity: { lte: LOW_STOCK_THRESHOLD } },
      include: { category: { select: { id: true, name: true } } },
      orderBy: [{ quantity: "asc" }, { name: "asc" }],
      take: 5,
    }),
    prisma.product.findMany({
      include: { category: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return {
    totalProducts,
    totalCategories,
    totalStockQuantity: stockAggregate._sum.quantity ?? 0,
    lowStockCount,
    lowStockProducts: lowStockRows.map(toProductWithCategory),
    recentProducts: recentRows.map(toProductWithCategory),
  };
}

export async function getProducts(): Promise<ProductWithCategory[]> {
  const products = await prisma.product.findMany({
    include: { category: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return products.map(toProductWithCategory);
}

export async function getCategories(): Promise<Category[]> {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  return categories.map(toCategory);
}

export async function getCategoriesWithCounts(): Promise<
  CategoryWithCount[]
> {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  return categories.map((category) => ({
    ...toCategory(category),
    productCount: category._count.products,
  }));
}
