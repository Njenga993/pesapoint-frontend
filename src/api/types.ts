// --- Authentication & User ---
export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  is_active: boolean;
  date_joined: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
}

// --- Business ---
export interface Business {
  id: number;
  name: string;
  is_active: boolean;
  created_at: string;
}

// --- Products ---
export interface Product {
  id: number;
  name: string;
  sku: string;
  price: string;
  category: number | null;
  category_name: string;
  is_active: boolean;
  created_at: string;
  stock_quantity: number;
}

export interface ProductForCreate {
  name: string;
  sku: string;
  price: string;
  category: number | null;
  is_active: boolean;
}

// --- Categories ---
export interface Category {
  id: number;
  name: string;
  is_active: boolean;
    created_at: string;

}

export interface CategoryForCreate {
  name: string;
  is_active: boolean;
}

// --- Inventory ---
export interface Inventory {
  id: number;
  product: number;
  product_name: string;
  product_sku: string;
  product_price: string;
  product_category: string;
  quantity: number;
  updated_at: string;
}
export interface InventoryTransaction{
    id: number;
    inventory: number;
    product_name: string;
    product_sku: string;
    change_type: 'adjustment' | 'sale' | 'return' | 'transfer';
    quantity_changed: number;
    previous_quantity: number;
    new_quantity: number;
    note: string;
    created_at: string;
}

export interface StockAdjustmentPayload {
  new_quantity: number;
  note: string;
}

export interface BulkUpdatePayload {
  product_id: number;
  quantity: number;
}

// --- Sales (Orders & Payments) ---
export interface Order {
  id: number;
  status: 'draft' | 'completed' | 'cancelled';
  payment_status: 'unpaid' | 'partial' | 'paid';
  total_amount: string;
  paid_amount: string;
  balance: string;
  created_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  product: number;
  product_name: string;
  quantity: number;
  price: string;
}

export interface Payment {
  id: number;
  order: number;
  direction: 'in' | 'out';
  method: 'cash' | 'mpesa' | 'card';
  amount: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

// --- Common API Responses ---
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}