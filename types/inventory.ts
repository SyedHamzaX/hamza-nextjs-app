export interface Category {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  quantity: number;
  createdAt: string;
}

export interface ProductFormValues {
  name: string;
  description: string;
  categoryId: string;
  price: number;
  quantity: number;
}

export interface CategoryFormValues {
  name: string;
  description: string;
}
