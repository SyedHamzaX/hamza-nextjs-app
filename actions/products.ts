"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getProducts(search?: string) {
  const where = search
    ? {
        OR: [
          { name: { contains: search } },
          { description: { contains: search } },
        ],
      }
    : {};

  return prisma.product.findMany({
    where,
    include: { category: true },
    orderBy: { updatedAt: "desc" },
  });
}

export async function getProductById(id: number) {
  return prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });
}

export async function createProduct(data: {
  name: string;
  description?: string;
  price: number;
  quantity: number;
  categoryId: number;
}) {
  await prisma.product.create({ data });
  revalidatePath("/products");
  revalidatePath("/dashboard");
}

export async function updateProduct(
  id: number,
  data: {
    name: string;
    description?: string;
    price: number;
    quantity: number;
    categoryId: number;
  }
) {
  await prisma.product.update({ where: { id }, data });
  revalidatePath("/products");
  revalidatePath("/dashboard");
}

export async function deleteProduct(id: number) {
  await prisma.product.delete({ where: { id } });
  revalidatePath("/products");
  revalidatePath("/dashboard");
}
