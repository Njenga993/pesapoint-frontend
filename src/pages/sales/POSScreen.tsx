import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { salesApi } from '../../api/sales';
import api from '../../api/clients';
import type { Product } from '../../api/types';
import type { Order } from '../../api/types';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import styles from './POSScreen.module.css';

// A simple cart item type
interface CartItem extends Product {
  quantity: number;
}

const POSScreen: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const queryClient = useQueryClient();

  // Fetch products for the POS grid
  const { data: products, isLoading } = useQuery({
    queryKey: ['pos-products'],
    queryFn: () => api.get<Product[]>('/products/products/pos/').then(res => res.data),
  });

  // Mutation to create the order
  const createOrderMutation = useMutation({
    mutationFn: salesApi.createOrder,
    onSuccess: (response) => {
      setCurrentOrder(response.data); // FIX: Access the data from the response
      setIsPaymentModalOpen(true);
    },
  });

  // Mutation to add a payment
  const addPaymentMutation = useMutation({
    mutationFn: ({ orderId, method, amount }: { orderId: number; method: string; amount: string }) =>
      salesApi.addPayment(orderId, { method: method as 'cash' | 'mpesa' | 'card', amount }), // FIX: Proper type assertion
    onSuccess: () => {
      handleReset();
    },
  });

  const handleAddToCart = (product: Product) => {
    setCart(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const orderPayload = {
      items: cart.map(({ id, quantity }) => ({ product_id: id, quantity })),
    };
    createOrderMutation.mutate(orderPayload);
  };

  const handlePayment = (method: string, amount: string) => {
    if (!currentOrder) return;
    addPaymentMutation.mutate({ orderId: currentOrder.id, method, amount });
  };

  const handleReset = () => {
    setCart([]);
    setCurrentOrder(null);
    setIsPaymentModalOpen(false);
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0).toFixed(2);
  };

  if (isLoading) return <div>Loading POS...</div>;

  return (
    <div className={styles.posScreen}>
      {/* Product Grid */}
      <div className={styles.productGrid}>
        <h2>Products</h2>
        <div className={styles.grid}>
          {products?.map(product => (
            <div key={product.id} className={styles.productCard} onClick={() => handleAddToCart(product)}>
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <p>Stock: {product.stock_quantity}</p> {/* FIX: 'stock' was added from the POS endpoint */}
            </div>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <div className={styles.cartSection}>
        <h2>Current Sale</h2>
        <div className={styles.cartItems}>
          {cart.length === 0 ? <p>Cart is empty.</p> : (
            cart.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <span>{item.name} (x{item.quantity})</span>
                <span>${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))
          )}
        </div>
        <div className={styles.cartTotal}>
          <h3>Total: ${calculateTotal()}</h3>
        </div>
        <Button onClick={handleCheckout} disabled={cart.length === 0} className={styles.checkoutButton}>
          Checkout
        </Button>
      </div>

      {/* Payment Modal */}
      {isPaymentModalOpen && currentOrder && (
        <PaymentModal
          order={currentOrder}
          onPayment={handlePayment}
          onClose={handleReset}
          isProcessing={addPaymentMutation.isPending} // FIX: isPending instead of isLoading
        />
      )}
    </div>
  );
};

// A simple placeholder for the Payment Modal
const PaymentModal: React.FC<{ order: Order; onPayment: (method: string, amount: string) => void; onClose: () => void; isProcessing: boolean }> = ({ order, onPayment, onClose, isProcessing }) => {
  const [method, setMethod] = useState<'cash' | 'mpesa' | 'card'>('cash'); // FIX: Properly typed state
  const total = order.total_amount;

  const handleConfirm = () => {
    onPayment(method, total);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title="Process Payment">
      <div className="space-y-4">
        <p>Total Amount Due: <strong>${total}</strong></p>
        <div>
          <label>Payment Method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value as 'cash' | 'mpesa' | 'card')} className="w-full border p-2 rounded">
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="mpesa">M-Pesa</option>
          </select>
        </div>
        <div className="flex justify-end space-x-3">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={isProcessing}>
            {isProcessing ? 'Processing...' : 'Confirm Payment'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default POSScreen;