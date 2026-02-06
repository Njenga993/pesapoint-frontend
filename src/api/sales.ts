import api from './clients';
import type { Order } from './types';

export interface OrderItemForCreation {
  product_id: number;
  quantity: number;
}

export interface CreateOrderPayload {
  items: OrderItemForCreation[];
}

export interface AddPaymentPayload {
  method: 'cash' | 'mpesa' | 'card';
  amount: string;
}

export const salesApi = {
  // Creates an order with items
  createOrder: (data: CreateOrderPayload) =>
    api.post<Order>('/sales/orders/create-pos-order/', data),

  // Adds a payment to an order, completing it
  addPayment: (orderId: number, data: AddPaymentPayload) =>
    api.post<Order>(`/sales/orders/${orderId}/add-payment/`, data),
};