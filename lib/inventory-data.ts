import { prisma } from "@/lib/db";
import {
  Category,
  CategoryWithCount,
  ProductWithCategory,
} from "@/types/inventory";

export const LOW_STOCK_THRESHOLD = 5;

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

export async function getProducts(): Promise<ProductWithCategory[]> {
  const products = await prisma.product.findMany({
    include: { category: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return products.map((product) => ({
    id: product.id,
    name: product.name,
    description: product.description,
    categoryId: product.categoryId,
    price: product.price,
    quantity: product.quantity,
    createdAt: product.createdAt.toISOString(),
    category: product.category,
  }));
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
