// src/pages/Sales/ShoppingCart.tsx
import { useState } from "react";
import { FiPlus, FiMinus, FiTrash2, FiCreditCard, FiDollarSign, FiSmartphone } from "react-icons/fi";
import styles from "./ShoppingCart.module.css";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
  stock: number;
}

interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}

interface ShoppingCartProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveFromCart: (productId: number) => void;
  onProcessPayment: (paymentMethod: string) => void;
  totals: Totals;
  processing?: boolean;
}

export default function ShoppingCart({
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onProcessPayment,
  totals,
  processing = false
}: ShoppingCartProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("cash");

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    onProcessPayment(selectedPaymentMethod);
  };

  return (
    <div className={styles.cartContainer}>
      <div className={styles.cartHeader}>
        <h2>Shopping Cart</h2>
        <span className={styles.itemCount}>{cart.length} items</span>
      </div>

      <div className={styles.cartItems}>
        {cart.length === 0 ? (
          <div className={styles.emptyCart}>
            <div className={styles.emptyIcon}>🛒</div>
            <p>Your cart is empty</p>
            <p>Add products to get started</p>
          </div>
        ) : (
          cart.map(item => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.itemInfo}>
                <h4 className={styles.itemName}>{item.name}</h4>
                <p className={styles.itemPrice}>KES {item.price.toLocaleString()}</p>
              </div>
              
              <div className={styles.quantityControls}>
                <button
                  className={styles.quantityButton}
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1 || processing}
                >
                  <FiMinus />
                </button>
                <span className={styles.quantity}>{item.quantity}</span>
                <button
                  className={styles.quantityButton}
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  disabled={item.quantity >= item.stock || processing}
                >
                  <FiPlus />
                </button>
              </div>
              
              <div className={styles.itemSubtotal}>
                KES {item.subtotal.toLocaleString()}
              </div>
              
              <button
                className={styles.removeButton}
                onClick={() => onRemoveFromCart(item.id)}
                disabled={processing}
              >
                <FiTrash2 />
              </button>
            </div>
          ))
        )}
      </div>

      {cart.length > 0 && (
        <>
          <div className={styles.cartSummary}>
            <div className={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>KES {totals.subtotal.toLocaleString()}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Tax (16%):</span>
              <span>KES {totals.tax.toLocaleString()}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.totalRow}`}>
              <span>Total:</span>
              <span>KES {totals.total.toLocaleString()}</span>
            </div>
          </div>

          <div className={styles.paymentSection}>
            <h3>Payment Method</h3>
            <div className={styles.paymentMethods}>
              <button
                className={`${styles.paymentMethod} ${selectedPaymentMethod === 'cash' ? styles.selected : ''}`}
                onClick={() => setSelectedPaymentMethod('cash')}
                disabled={processing}
              >
                <FiDollarSign />
                <span>Cash</span>
              </button>
              <button
                className={`${styles.paymentMethod} ${selectedPaymentMethod === 'card' ? styles.selected : ''}`}
                onClick={() => setSelectedPaymentMethod('card')}
                disabled={processing}
              >
                <FiCreditCard />
                <span>Card</span>
              </button>
              <button
                className={`${styles.paymentMethod} ${selectedPaymentMethod === 'mobile' ? styles.selected : ''}`}
                onClick={() => setSelectedPaymentMethod('mobile')}
                disabled={processing}
              >
                <FiSmartphone />
                <span>Mobile</span>
              </button>
            </div>
            
            <button 
              className={styles.checkoutButton} 
              onClick={handlePayment}
              disabled={processing || cart.length === 0}
            >
              {processing ? 'Processing...' : `Process Payment - KES ${totals.total.toLocaleString()}`}
            </button>
          </div>
        </>
      )}
    </div>
  );
}