"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import {
  validateCategoryName,
  validateProductValues,
} from "@/lib/validation";
import { ActionResult, Category, ProductFormValues } from "@/types/inventory";

function revalidateInventory() {
  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath("/categories");
}

function getPrismaErrorCode(caught: unknown): string | null {
  if (caught instanceof Prisma.PrismaClientKnownRequestError) {
    return caught.code;
  }
  return null;
}

async function hasCategoryWithName(
  name: string,
  excludeId?: string
): Promise<boolean> {
  const rows = await prisma.$queryRaw<Array<{ id: string }>>`
    SELECT "id" FROM "Category"
    WHERE LOWER("name") = LOWER(${name})
    LIMIT 1
  `;

  if (rows.length === 0) return false;
  if (excludeId && rows[0].id === excludeId) return false;
  return true;
}

export async function createProductAction(
  values: ProductFormValues
): Promise<ActionResult> {
  const error = validateProductValues(values);
  if (error) return { ok: false, error };

  try {
    await prisma.product.create({
      data: {
        name: values.name.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId.trim(),
        price: Math.round(values.price * 100) / 100,
        quantity: values.quantity,
      },
    });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (getPrismaErrorCode(caught) === "P2003") {
      return {
        ok: false,
        error: "That category no longer exists. Refresh and try again.",
      };
    }
    console.error("Failed to create product:", caught);
    return { ok: false, error: "Could not save the product. Please try again." };
  }
}

export async function updateProductAction(
  id: string,
  values: ProductFormValues
): Promise<ActionResult> {
  const productId = id?.trim() ?? "";
  if (!productId) return { ok: false, error: "Missing product id." };

  const error = validateProductValues(values);
  if (error) return { ok: false, error };

  try {
    await prisma.product.update({
      where: { id: productId },
      data: {
        name: values.name.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId.trim(),
        price: Math.round(values.price * 100) / 100,
        quantity: values.quantity,
      },
    });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    const code = getPrismaErrorCode(caught);
    if (code === "P2025") {
      return {
        ok: false,
        error: "That product no longer exists. Refresh and try again.",
      };
    }
    if (code === "P2003") {
      return {
        ok: false,
        error: "That category no longer exists. Refresh and try again.",
      };
    }
    console.error("Failed to update product:", caught);
    return {
      ok: false,
      error: "Could not update the product. Please try again.",
    };
  }
}

export async function deleteProductAction(id: string): Promise<ActionResult> {
  const productId = id?.trim() ?? "";
  if (!productId) return { ok: false, error: "Missing product id." };

  try {
    await prisma.product.delete({ where: { id: productId } });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (getPrismaErrorCode(caught) === "P2025") {
      revalidateInventory();
      return { ok: true };
    }
    console.error("Failed to delete product:", caught);
    return {
      ok: false,
      error: "Could not delete the product. Please try again.",
    };
  }
}

export async function createCategoryAction(
  name: string
): Promise<ActionResult<Category>> {
  const error = validateCategoryName(name);
  if (error) return { ok: false, error };

  const trimmed = name.trim();

  try {
    if (await hasCategoryWithName(trimmed)) {
      return { ok: false, error: "A category with that name already exists." };
    }

    const category = await prisma.category.create({ data: { name: trimmed } });
    revalidateInventory();
    return {
      ok: true,
      item: {
        id: category.id,
        name: category.name,
        createdAt: category.createdAt.toISOString(),
      },
    };
  } catch (caught) {
    if (getPrismaErrorCode(caught) === "P2002") {
      return { ok: false, error: "A category with that name already exists." };
    }
    console.error("Failed to create category:", caught);
    return { ok: false, error: "Could not add the category. Please try again." };
  }
}

export async function updateCategoryAction(
  id: string,
  name: string
): Promise<ActionResult> {
  const categoryId = id?.trim() ?? "";
  if (!categoryId) return { ok: false, error: "Missing category id." };

  const error = validateCategoryName(name);
  if (error) return { ok: false, error };

  const trimmed = name.trim();

  try {
    if (await hasCategoryWithName(trimmed, categoryId)) {
      return { ok: false, error: "A category with that name already exists." };
    }

    await prisma.category.update({
      where: { id: categoryId },
      data: { name: trimmed },
    });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    const code = getPrismaErrorCode(caught);
    if (code === "P2002") {
      return {
        ok: false,
        error: "A category with that name already exists.",
      };
    }
    if (code === "P2025") {
      return {
        ok: false,
        error: "That category no longer exists. Refresh and try again.",
      };
    }
    console.error("Failed to update category:", caught);
    return {
      ok: false,
      error: "Could not update the category. Please try again.",
    };
  }
}

export async function deleteCategoryAction(
  id: string
): Promise<ActionResult> {
  const categoryId = id?.trim() ?? "";
  if (!categoryId) return { ok: false, error: "Missing category id." };

  try {
    await prisma.category.delete({ where: { id: categoryId } });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (getPrismaErrorCode(caught) === "P2025") {
      revalidateInventory();
      return { ok: true };
    }
    console.error("Failed to delete category:", caught);
    return {
      ok: false,
      error: "Could not delete the category. Please try again.",
    };
  }
}
