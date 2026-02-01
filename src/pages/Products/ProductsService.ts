// src/services/productsService.ts
import api from "../../api/clients";

export interface Category {
  id: number;
  name: string;
  description?: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  sku?: string;
  price: number;
  category?: Category;
  category_id?: number;
  is_active: boolean;
  stock: number;
  created_at: string;
  updated_at: string;
}

export interface InventoryTransaction {
  id: number;
  product: Product;
  transaction_type: 'in' | 'out';
  quantity: number;
  reason: string;
  created_at: string;
}

export interface CreateProductData {
  name: string;
  description?: string;
  sku?: string;
  price: number;
  category_id?: number;
  is_active?: boolean;
}

export interface UpdateProductData extends Partial<CreateProductData> {
  id: number;
}

export interface CreateInventoryTransactionData {
  product_id: number;
  transaction_type: 'in' | 'out';
  quantity: number;
  reason: string;
}

// Categories API
export const fetchCategories = async (): Promise<Category[]> => {
  const response = await api.get("/products/categories/");
  return response.data.results || response.data;
};

export const createCategory = async (categoryData: { name: string; description?: string }): Promise<Category> => {
  const response = await api.post("/products/categories/", categoryData);
  return response.data;
};

export const updateCategory = async (id: number, categoryData: { name: string; description?: string }): Promise<Category> => {
  const response = await api.patch(`/products/categories/${id}/`, categoryData);
  return response.data;
};

export const deleteCategory = async (id: number): Promise<void> => {
  await api.delete(`/products/categories/${id}/`);
};

// Products API
export const fetchProducts = async (params?: {
  page?: number;
  category_id?: number;
  search?: string;
  is_active?: boolean;
}): Promise<{ results: Product[]; count: number; next: string | null; previous: string | null }> => {
  const response = await api.get("/products/products/", { params });
  return response.data;
};

export const fetchProduct = async (id: number): Promise<Product> => {
  const response = await api.get(`/products/products/${id}/`);
  return response.data;
};

export const createProduct = async (productData: CreateProductData): Promise<Product> => {
  const response = await api.post("/products/products/", productData);
  return response.data;
};

export const updateProduct = async (id: number, productData: UpdateProductData): Promise<Product> => {
  const response = await api.patch(`/products/products/${id}/`, productData);
  return response.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await api.delete(`/products/products/${id}/`);
};

// Inventory API
export const fetchInventoryTransactions = async (params?: {
  page?: number;
  product_id?: number;
  transaction_type?: 'in' | 'out';
}): Promise<{ results: InventoryTransaction[]; count: number; next: string | null; previous: string | null }> => {
  const response = await api.get("/products/inventory-transactions/", { params });
  return response.data;
};

export const createInventoryTransaction = async (transactionData: CreateInventoryTransactionData): Promise<InventoryTransaction> => {
  const response = await api.post("/products/inventory-transactions/", transactionData);
  return response.data;
};