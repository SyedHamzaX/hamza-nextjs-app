"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { ActionResult, Category, ProductFormValues } from "@/types/inventory";

function revalidateInventory() {
  revalidatePath("/");
  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath("/categories");
}

function validateProduct(values: ProductFormValues): string | null {
  const name = values.name?.trim() ?? "";
  const description = values.description?.trim() ?? "";
  const categoryId = values.categoryId?.trim() ?? "";

  if (name.length < 2) return "Product name must be at least 2 characters.";
  if (!description) return "Description is required.";
  if (!categoryId) return "Choose a category.";
  if (!Number.isFinite(values.price) || values.price <= 0) {
    return "Price must be greater than 0.";
  }
  if (!Number.isInteger(values.quantity) || values.quantity < 0) {
    return "Quantity must be a whole number of 0 or more.";
  }

  return null;
}

function validateCategoryName(name: string): string | null {
  const trimmed = name?.trim() ?? "";
  if (trimmed.length < 2) {
    return "Category name must be at least 2 characters.";
  }
  return null;
}

export async function createProductAction(
  values: ProductFormValues
): Promise<ActionResult> {
  const error = validateProduct(values);
  if (error) return { ok: false, error };

  try {
    await prisma.product.create({
      data: {
        name: values.name.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId,
        price: values.price,
        quantity: values.quantity,
      },
    });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (
      caught instanceof Prisma.PrismaClientKnownRequestError &&
      caught.code === "P2003"
    ) {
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
  if (!id) return { ok: false, error: "Missing product id." };

  const error = validateProduct(values);
  if (error) return { ok: false, error };

  try {
    await prisma.product.update({
      where: { id },
      data: {
        name: values.name.trim(),
        description: values.description.trim(),
        categoryId: values.categoryId,
        price: values.price,
        quantity: values.quantity,
      },
    });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (
      caught instanceof Prisma.PrismaClientKnownRequestError &&
      caught.code === "P2025"
    ) {
      return {
        ok: false,
        error: "That product no longer exists. Refresh and try again.",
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
  if (!id) return { ok: false, error: "Missing product id." };

  try {
    await prisma.product.delete({ where: { id } });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (
      caught instanceof Prisma.PrismaClientKnownRequestError &&
      caught.code === "P2025"
    ) {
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
    if (
      caught instanceof Prisma.PrismaClientKnownRequestError &&
      caught.code === "P2002"
    ) {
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
  if (!id) return { ok: false, error: "Missing category id." };

  const error = validateCategoryName(name);
  if (error) return { ok: false, error };

  try {
    await prisma.category.update({
      where: { id },
      data: { name: name.trim() },
    });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (caught instanceof Prisma.PrismaClientKnownRequestError) {
      if (caught.code === "P2002") {
        return {
          ok: false,
          error: "A category with that name already exists.",
        };
      }
      if (caught.code === "P2025") {
        return {
          ok: false,
          error: "That category no longer exists. Refresh and try again.",
        };
      }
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
  if (!id) return { ok: false, error: "Missing category id." };

  try {
    await prisma.category.delete({ where: { id } });
    revalidateInventory();
    return { ok: true };
  } catch (caught) {
    if (
      caught instanceof Prisma.PrismaClientKnownRequestError &&
      caught.code === "P2025"
    ) {
      return { ok: true };
    }
    console.error("Failed to delete category:", caught);
    return {
      ok: false,
      error: "Could not delete the category. Please try again.",
    };
  }
}
