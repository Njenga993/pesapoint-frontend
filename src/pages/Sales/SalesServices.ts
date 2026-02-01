// src/services/salesService.ts
import api from "../../api/clients";

export interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
}

export interface CreateOrderData {
  items: OrderItem[];
  payment_method: string;
  total_amount: number;
  paid_amount: number;
  customer_id?: number;
  notes?: string;
}

export interface Order {
  id: number;
  status: string;
  payment_status: string;
  total_amount: number;
  paid_amount: number;
  balance: number;
  created_at: string;
  items: OrderItem[];
}

export const createOrder = async (orderData: CreateOrderData): Promise<Order> => {
  const response = await api.post("/sales/orders/", orderData);
  return response.data;
};

export const fetchOrders = async (params?: {
  page?: number;
  status?: string;
  date_from?: string;
  date_to?: string;
}): Promise<{ results: Order[]; count: number; next: string | null; previous: string | null }> => {
  const response = await api.get("/sales/orders/", { params });
  return response.data;
};

export const fetchOrder = async (id: number): Promise<Order> => {
  const response = await api.get(`/sales/orders/${id}/`);
  return response.data;
};

export const updateOrderStatus = async (id: number, status: string): Promise<Order> => {
  const response = await api.patch(`/sales/orders/${id}/`, { status });
  return response.data;
};

export const refundOrder = async (id: number, reason: string): Promise<Order> => {
  const response = await api.post(`/sales/orders/${id}/refund/`, { reason });
  return response.data;
};