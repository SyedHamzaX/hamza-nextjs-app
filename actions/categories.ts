"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getCategories() {
  return prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
}

export async function getCategoryById(id: number) {
  return prisma.category.findUnique({
    where: { id },
    include: { _count: { select: { products: true } } },
  });
}

export async function createCategory(data: {
  name: string;
  description?: string;
}) {
  await prisma.category.create({ data });
  revalidatePath("/categories");
  revalidatePath("/products");
  revalidatePath("/dashboard");
}

export async function updateCategory(
  id: number,
  data: { name: string; description?: string }
) {
  await prisma.category.update({ where: { id }, data });
  revalidatePath("/categories");
  revalidatePath("/products");
  revalidatePath("/dashboard");
}

export async function deleteCategory(id: number) {
  await prisma.category.delete({ where: { id } });
  revalidatePath("/categories");
  revalidatePath("/products");
  revalidatePath("/dashboard");
}
