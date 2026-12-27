import {
  MAX_DESCRIPTION_LENGTH,
  MAX_NAME_LENGTH,
  MAX_PRICE,
  MAX_QUANTITY,
  MIN_NAME_LENGTH,
} from "@/lib/constants";
import { ProductFormValues } from "@/types/inventory";

export interface ProductFieldErrors {
  name?: string;
  description?: string;
  categoryId?: string;
  price?: string;
  quantity?: string;
}

export interface ProductValidationResult {
  values: ProductFormValues | null;
  errors: ProductFieldErrors;
}

export function validateProductInput(input: {
  name: string;
  description: string;
  categoryId: string;
  price: string;
  quantity: string;
}): ProductValidationResult {
  const errors: ProductFieldErrors = {};

  const name = input.name.trim();
  const description = input.description.trim();
  const categoryId = input.categoryId.trim();
  const rawPrice = input.price.trim();
  const rawQuantity = input.quantity.trim();

  if (name.length < MIN_NAME_LENGTH) {
    errors.name = `Use at least ${MIN_NAME_LENGTH} characters.`;
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `Keep the name under ${MAX_NAME_LENGTH} characters.`;
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length > MAX_DESCRIPTION_LENGTH) {
    errors.description = `Keep the description under ${MAX_DESCRIPTION_LENGTH} characters.`;
  }

  if (!categoryId) {
    errors.categoryId = "Choose a category.";
  }

  const parsedPrice = Number(rawPrice);
  if (!rawPrice) {
    errors.price = "Price is required.";
  } else if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    errors.price = "Enter a price above 0.";
  } else if (parsedPrice > MAX_PRICE) {
    errors.price = "Enter a realistic price.";
  }

  const parsedQuantity = Number(rawQuantity);
  if (!rawQuantity) {
    errors.quantity = "Quantity is required.";
  } else if (
    !Number.isFinite(parsedQuantity) ||
    !Number.isInteger(parsedQuantity) ||
    parsedQuantity < 0
  ) {
    errors.quantity = "Enter a whole number of 0 or more.";
  } else if (parsedQuantity > MAX_QUANTITY) {
    errors.quantity = "Enter a realistic quantity.";
  }

  if (Object.keys(errors).length > 0) {
    return { values: null, errors };
  }

  return {
    values: {
      name,
      description,
      categoryId,
      price: Math.round(parsedPrice * 100) / 100,
      quantity: parsedQuantity,
    },
    errors,
  };
}

export function validateProductValues(values: ProductFormValues): string | null {
  const { errors } = validateProductInput({
    name: values?.name ?? "",
    description: values?.description ?? "",
    categoryId: values?.categoryId ?? "",
    price: Number.isFinite(values?.price) ? String(values.price) : "",
    quantity: Number.isFinite(values?.quantity) ? String(values.quantity) : "",
  });

  const firstError = Object.values(errors)[0];
  return firstError ?? null;
}

export function validateCategoryName(name: string): string | null {
  const trimmed = name?.trim() ?? "";

  if (trimmed.length < MIN_NAME_LENGTH) {
    return `Category name must be at least ${MIN_NAME_LENGTH} characters.`;
  }
  if (trimmed.length > MAX_NAME_LENGTH) {
    return `Category name must be under ${MAX_NAME_LENGTH} characters.`;
  }

  return null;
}
