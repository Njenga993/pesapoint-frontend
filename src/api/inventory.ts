import api from './clients';
import type { Inventory, StockAdjustmentPayload, BulkUpdatePayload, PaginatedResponse, InventoryTransaction } from './types';

export const inventoryApi = {
  // ... (existing functions are the same)
  getInventory: (params?: { page?: number; page_size?: number }) =>
    api.get<PaginatedResponse<Inventory>>('/products/inventory/', { params }),

  adjustStock: (id: number, data: StockAdjustmentPayload) =>
    api.post<any>(`/products/inventory/${id}/adjust-stock/`, data),

  bulkUpdateInventory: (data: BulkUpdatePayload[]) =>
    api.post<any>('/products/inventory/bulk_update/', data),

  // --- NEW FUNCTION TO FETCH TRANSACTIONS ---
  getTransactions: (params?: { page?: number; product_id?: number }) =>
    api.get<PaginatedResponse<InventoryTransaction>>('/products/inventory-transactions/', { params }),
};