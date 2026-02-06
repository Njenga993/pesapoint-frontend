import api from './clients';
import type {
  Product,
  ProductForCreate,
  Category,
  CategoryForCreate,
  PaginatedResponse,
} from './types';

// --- PRODUCTS API ---
export const productsApi = {
  getProducts: (params?: { page?: number; search?: string; category?: number }) =>
    api.get<PaginatedResponse<Product>>('/products/products/', { params }),

  getProduct: (id: number) => api.get<Product>(`/products/products/${id}/`),

  createProduct: (data: ProductForCreate) => api.post<Product>('/products/products/', data),

  updateProduct: (id: number, data: Partial<ProductForCreate>) =>
    api.patch<Product>(`/products/products/${id}/`, data),

  deleteProduct: (id: number) => api.delete(`/products/products/${id}/`), // This will be a soft delete
};

// --- CATEGORIES API ---
export const categoriesApi = {
  getCategories: () => api.get<PaginatedResponse<Category>>('/products/categories/'),

  createCategory: (data: CategoryForCreate) => api.post<Category>('/products/categories/', data),

  updateCategory: (id: number, data: Partial<CategoryForCreate>) =>
    api.patch<Category>(`/products/categories/${id}/`, data),

  deleteCategory: (id: number) => api.delete(`/products/categories/${id}/`),
};