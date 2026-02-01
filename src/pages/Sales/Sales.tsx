// src/pages/Sales/Sales.tsx
import { useState, useEffect } from "react";
import ProductCatalog from "./ProductCatalog";
import ShoppingCart from "./ShoppingCart";
import ReceiptModal from "./ReceiptModal";
import styles from "./Sales.module.css";
import { fetchProducts } from "../Dashboard/dashboardService";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category_name?: string;
  sku?: string;
}

interface CartItem extends Product {
  quantity: number;
  subtotal: number;
}

interface Receipt {
  id: number;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  payment_method: string;
  created_at: string;
}

export default function Sales() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentReceipt, setCurrentReceipt] = useState<Receipt | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const productsData = await fetchProducts();
      setProducts(productsData);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1, subtotal: product.price }];
      }
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity, subtotal: quantity * item.price }
          : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = subtotal * 0.16; // 16% tax
    const total = subtotal + tax;
    
    return { subtotal, tax, total };
  };

  const processPayment = async (paymentMethod: string) => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Get required tokens and IDs
    const token = localStorage.getItem('access_token');
    const businessId = localStorage.getItem('active_business_id');

    if (!token) {
      alert("Please log in again to continue.");
      return;
    }

    if (!businessId) {
      alert("Business context not found. Please select a business.");
      return;
    }

    setProcessing(true);
    try {
      const { subtotal, tax, total } = calculateTotals();
      
      // Create order in backend
      const orderData = {
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        payment_method: paymentMethod,
        total_amount: total,
        paid_amount: total
      };

      const response = await fetch('/api/v1/sales/orders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'X-Business-ID': businessId
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const order = await response.json();
        
        // Create receipt
        const receipt: Receipt = {
          id: order.id,
          items: [...cart],
          subtotal,
          tax,
          total,
          payment_method: paymentMethod,
          created_at: order.created_at || new Date().toISOString()
        };

        setCurrentReceipt(receipt);
        setShowReceipt(true);
        clearCart();
      } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || errorData.detail || 'Failed to process payment');
      }
    } catch (error: any) {
      console.error('Payment processing error:', error);
      alert(error.message || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className={styles.loading}>Loading products...</div>;
  }

  return (
    <div className={styles.salesContainer}>
      <div className={styles.header}>
        <h1>Sales</h1>
        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.content}>
        <ProductCatalog
          products={filteredProducts}
          onAddToCart={addToCart}
        />
        
        <ShoppingCart
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveFromCart={removeFromCart}
          onProcessPayment={processPayment}
          totals={calculateTotals()}
          processing={processing}
        />
      </div>

      {showReceipt && currentReceipt && (
        <ReceiptModal
          receipt={currentReceipt}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
}