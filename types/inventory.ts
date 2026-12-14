export interface Category {
  id: string;
  name: string;
  createdAt: string;
}

export interface CategoryWithCount extends Category {
  productCount: number;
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

export interface ProductWithCategory extends Product {
  category: {
    id: string;
    name: string;
  };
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
}

export interface ActionResult<T = undefined> {
  ok: boolean;
  error?: string;
  item?: T;
}
